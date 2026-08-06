# Release Process

This document describes the versioning scheme, release checklist, and publication steps for JAI AI Development OS.

---

## Versioning

JAI follows [Semantic Versioning 2.0.0](https://semver.org/):

```text
MAJOR.MINOR.PATCH[-prerelease]
```

| Change type | Version bump |
| :--- | :--- |
| Breaking changes to CLI, runtime API, or agent contracts | MAJOR |
| New milestones, new CLI commands, new runtime modules | MINOR |
| Bug fixes, documentation updates, test additions | PATCH |
| Pre-release / alpha / beta | `v0.2.0-alpha.1` |

Version is declared **once** in [`pyproject.toml`](../pyproject.toml) under `[project] version`.

---

## Release Checklist

Work through this checklist before tagging a release:

### 1. Code quality

```bash
pytest tests/ -q                                              # all tests pass
npx -y markdownlint-cli2 --config .markdownlint.json "**/*.md"  # 0 lint issues
python scripts/check_release.py                               # all checks pass
```

### 2. CHANGELOG update

- Add a dated release entry under `## [Unreleased]` in [`CHANGELOG.md`](../CHANGELOG.md):

```markdown
## [0.2.0] — 2026-09-01
### Added
- ...
### Changed
- ...
### Fixed
- ...
```

- Move content from `## [Unreleased]` to the new dated section.

### 3. Version bump

Update version in `pyproject.toml`:

```toml
[project]
version = "0.2.0"
```

### 4. Build and validate

```bash
python scripts/build_release.py
```

This runs tests, builds the package, and validates with `twine check`.

### 5. Commit and tag

```bash
git add pyproject.toml CHANGELOG.md
git commit -m "chore(release): bump version to v0.2.0"
git tag -a v0.2.0 -m "Release v0.2.0"
git push origin main --tags
```

Pushing the tag triggers the [Release CI workflow](../.github/workflows/release.yml).

---

## CI/CD Pipelines

| Workflow | Trigger | Purpose |
| :--- | :--- | :--- |
| [`release.yml`](../.github/workflows/release.yml) | Push `v*` tag or manual | Test, lint, build, validate, upload artifact |
| [`publish-testpypi.yml`](../.github/workflows/publish-testpypi.yml) | Manual dispatch only | Publish to TestPyPI |
| [`validate-markdown.yml`](../.github/workflows/validate-markdown.yml) | Push / PR | Markdownlint on all `.md` files |
| [`validate-yaml.yml`](../.github/workflows/validate-yaml.yml) | Push / PR | YAML syntax validation |

> [!IMPORTANT]
> Publishing to PyPI is **never** automated. Artifacts must be downloaded from the Actions run and published manually via `twine upload dist/*`.

---

## Publishing

### To TestPyPI (staging)

Trigger the `publish-testpypi.yml` workflow manually from the GitHub Actions UI and type `yes` in the confirmation field.

Or from the command line after building:

```bash
twine upload --repository-url https://test.pypi.org/legacy/ dist/*
```

### To PyPI (production)

> [!CAUTION]
> Only publish to production PyPI for official releases. This cannot be undone.

```bash
twine upload dist/*
```

You will be prompted for credentials. Use an API token, not your password.

---

## Artifact Retention

Build artifacts (wheel + sdist) are uploaded as GitHub Actions artifacts with a 30-day retention policy. Download them from the workflow run page before publishing.
