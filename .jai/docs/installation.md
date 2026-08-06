# Installation Guide

JAI AI Development OS can be installed via `pip` for local development or pulled from TestPyPI for pre-release evaluation.

---

## Requirements

| Requirement | Version |
| :--- | :--- |
| Python | 3.9+ (3.12+ recommended) |
| Git | 2.30+ |
| pip | 22+ |

---

## Local Development Install (Recommended)

Clone the repository and install in editable mode:

```bash
git clone https://github.com/jaibaranwal/jai-ai-development-os.git
cd jai-ai-development-os
pip install -e .
```

Verify the install:

```bash
jai version
jai doctor
```

---

## Install with Optional Provider SDKs

Install with all four LLM provider SDKs (OpenAI, Anthropic, Gemini, Ollama):

```bash
pip install -e ".[all-providers]"
```

Or install individual providers:

```bash
pip install -e ".[openai]"
pip install -e ".[anthropic]"
pip install -e ".[gemini]"
pip install -e ".[ollama]"
```

---

## Install from TestPyPI (Pre-release)

> [!NOTE]
> TestPyPI releases are pre-release builds. Use local install for production work.

```bash
pip install --index-url https://test.pypi.org/simple/ \
  --extra-index-url https://pypi.org/simple/ \
  jai-ai-development-os
```

---

## Upgrade

To upgrade an editable install after pulling new commits:

```bash
git pull origin main
pip install -e .
```

---

## Environment Variables (Provider SDKs)

Configure API keys as environment variables. JAI never reads secrets from files.

| Variable | Provider |
| :--- | :--- |
| `OPENAI_API_KEY` | OpenAI (GPT-4o, o1, o3) |
| `ANTHROPIC_API_KEY` | Anthropic (Claude) |
| `GEMINI_API_KEY` | Google Gemini |
| `OLLAMA_BASE_URL` | Ollama (default: `http://localhost:11434`) |

Example:

```bash
export OPENAI_API_KEY="sk-..."
export GEMINI_API_KEY="AIza..."
jai doctor   # shows which providers are configured
```

---

## Verify Installation

Run the built-in validation script:

```bash
python scripts/check_release.py
```

This checks:

- All core modules import cleanly
- CLI entry point responds
- Version is consistent across `pyproject.toml` and runtime
- All required repository files are present

---

## Uninstall

```bash
pip uninstall jai-ai-development-os
```

---

## Troubleshooting

### `jai: command not found`

Ensure the Python scripts directory is on your `PATH`:

```bash
export PATH="$HOME/Library/Python/3.x/bin:$PATH"  # macOS
export PATH="$HOME/.local/bin:$PATH"                # Linux
```

### `tomli` import error on Python 3.9/3.10

The `tomli` backport is a required dependency for Python < 3.11 and is installed automatically:

```bash
pip install tomli
```

### Provider SDK not found

Install the relevant optional extra:

```bash
pip install "jai-ai-development-os[openai]"
```
