# 🏎️ NEON DRIFT // Cyberpunk Arcade Drifter

> **Neon Drift** is a fast-paced cyberpunk arcade drifting browser game featuring realistic arcade drift physics, nitro boosts, unlockable futuristic vehicles, dynamic traffic & obstacles, Web Audio synthwave music, responsive UI, local persistent leaderboards, achievements, daily challenges, and PWA offline support.

---

## 🌟 Key Features

- **Arcade Drift Physics**: Realistic counter-steering, handbrake slip angles, and continuous drift combo multipliers.
- **5 Unlockable Futuristic Vehicles**: Distinct specifications (Speed, Acceleration, Handling, Drift Factor, Boost Power).
- **Multiple Cyberpunk Environments**: Neon City Highway, Cyber Grid Apex, Outrun Sunset Drive, and Dark Techno Tunnel.
- **3 Dynamic Game Modes**:
  - ♾️ **Endless Mode**: Race endlessly with increasing difficulty and traffic density.
  - ⏱️ **Time Trial**: Checkpoint racing against the clock.
  - 📅 **Daily Challenge**: Date-seeded procedural track with bonus coin rewards.
- **Web Audio API Synth**: Procedural engine sound pitch, tire screech, nitro whoosh, crash SFX, and retro Synthwave soundtrack.
- **Save System Abstraction (`ISaveSystem`)**: Pluggable storage architecture (`LocalStorageAdapter` built-in, cloud-ready).
- **Future Multiplayer Netcode Design**: Input frame serialization (`InputFrame`) and transform snapshots (`TransformSnapshot`) ready for WebSocket/WebRTC integration.
- **Progressive Web App (PWA)**: Installable app shell with offline service worker support.

---

## 🎮 Gameplay Controls

### ⌨️ Desktop (Keyboard)
| Key | Action |
| --- | --- |
| **W / Up Arrow** | Accelerate |
| **S / Down Arrow** | Brake / Reverse |
| **A / Left Arrow** | Steer Left |
| **D / Right Arrow** | Steer Right |
| **Spacebar** | Handbrake (Initiate Drift) |
| **Shift** | Nitro Boost |
| **Esc / P** | Pause Game |

### 📱 Mobile / Tablet (Touch Controls)
- **On-Screen Steering Buttons**: Steering control with automatic throttle.
- **DRIFT Button**: Activates handbrake slip angle.
- **NITRO Button**: Triggers hyper-thruster boost.

---

## 🏗️ Project Architecture

```
src/
├── components/
│   ├── mobile/         # Mobile touch control overlay
│   ├── screens/        # Loading, Menu, Garage, GameHUD, Pause, GameOver, Leaderboard, Badges, Settings
│   └── ui/             # Navbar, AchievementPopup
├── engine/
│   ├── audio/          # Web Audio API procedural sound engine & synthwave music generator
│   ├── input/          # Keyboard & Touch InputManager with InputFrame serialization
│   ├── physics/        # VehiclePhysics engine (friction, drift angle, nitro, scoring)
│   ├── render/         # Three.js 3D WebGL renderer, procedural vehicles, and particle systems
│   └── track/          # Procedural TrackSpawner & dynamic traffic vehicles
├── storage/            # ISaveSystem interface & LocalStorageAdapter
├── store/              # Zustand store for game state, garage, leaderboards, & achievements
├── types/              # TypeScript game state & netcode interfaces
└── utils/              # SeededRNG for reproducible daily challenge tracks
```

---

## 🚀 Installation & Local Development

### Prerequisites
- **Node.js** v18+ 
- **npm** v9+

### Setup
```bash
# Clone repository
git clone https://github.com/jaibaranwal/neon-drift.git
cd neon-drift

# Install dependencies
npm install

# Start local development server
npm run dev
```

### Running Tests & Type Checking
```bash
# Run unit test suite (Vitest)
npm test

# Run strict TypeScript type check
npx tsc --noEmit
```

---

## 🚢 Production Deployment

### Building for Production
```bash
npm run build
```
The optimized bundle will be compiled into the `dist/` directory.

### Deploying to Vercel
This repository includes a `vercel.json` configuration file. You can deploy instantly with:
```bash
npx vercel
```

### Deploying to GitHub Pages
```bash
# Build the project
npm run build

# Deploy dist folder to gh-pages branch
npx gh-pages -d dist
```

---

## 📄 License
MIT License. Created by Jai Baranwal.
