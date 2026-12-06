import React from 'react';
import { useGameStore } from './store/useGameStore';
import { GameEngine } from './engine/GameEngine';
import { VEHICLES, TRACKS } from './data/gameData';
import { Navbar } from './components/ui/Navbar';
import { AchievementPopup } from './components/ui/AchievementPopup';
import { TouchControls } from './components/mobile/TouchControls';
import { LoadingScreen } from './components/screens/LoadingScreen';
import { MainMenu } from './components/screens/MainMenu';
import { GarageScreen } from './components/screens/GarageScreen';
import { MapSelectScreen } from './components/screens/MapSelectScreen';
import { GameHUD } from './components/screens/GameHUD';
import { PauseMenu } from './components/screens/PauseMenu';
import { GameOverScreen } from './components/screens/GameOverScreen';
import { LeaderboardScreen } from './components/screens/LeaderboardScreen';
import { AchievementsScreen } from './components/screens/AchievementsScreen';
import { DailyChallengeScreen } from './components/screens/DailyChallengeScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { CareerScreen } from './components/screens/CareerScreen';

export default function App() {
  const {
    currentScreen,
    setScreen,
    setGameMode,
    gameMode,
    selectedVehicleId,
    selectedTrackId,
    resetRunTelemetry,
    updateLiveTelemetry,
    addRunCoins,
    finishRun,
    progress,
  } = useGameStore();

  const gameContainerRef = React.useRef<HTMLDivElement>(null);
  const gameEngineRef = React.useRef<GameEngine | null>(null);
  const [isPaused, setIsPaused] = React.useState(false);
  const [timeRemaining, setTimeRemaining] = React.useState(60);
  const [runCounter, setRunCounter] = React.useState(0);
  const [isCompactTouch, setIsCompactTouch] = React.useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  React.useEffect(() => {
    const onResize = () => setIsCompactTouch(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Initialize and mount GameEngine when entering 'PLAYING' screen
  React.useEffect(() => {
    if (currentScreen === 'PLAYING' && gameContainerRef.current) {
      resetRunTelemetry();

      const vehConfig = VEHICLES.find((v) => v.id === selectedVehicleId) || VEHICLES[0];
      const trackConfig = TRACKS.find((t) => t.id === selectedTrackId) || TRACKS[0];

      const engine = new GameEngine(vehConfig, trackConfig);
      gameEngineRef.current = engine;

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      engine.applySettings(
        {
          particlesEnabled: progress.settings.particlesEnabled,
          screenShakeEnabled: progress.settings.screenShakeEnabled,
          bloomEnabled: progress.settings.bloomEnabled,
          reducedMotion,
        },
        {
          master: progress.settings.masterVolume,
          sfx: progress.settings.sfxVolume,
          music: progress.settings.musicVolume,
        }
      );

      const seed = gameMode === 'DAILY_CHALLENGE' ? new Date().toISOString().split('T')[0] : Date.now();
      engine.init(gameContainerRef.current, gameMode, seed);
      setTimeRemaining(engine.getTimeRemaining());

      engine.setCallbacks({
        onScoreUpdate: (score, multiplier, speedKmh, nitro, distance) => {
          updateLiveTelemetry(score, multiplier, speedKmh, nitro, distance);
          if (gameMode === 'TIME_TRIAL') {
            setTimeRemaining(engine.getTimeRemaining());
          }
        },
        onCoinCollected: () => {
          addRunCoins(1);
        },
        onGameOver: (finalScore, coinsEarned, maxCombo, distance) => {
          finishRun(finalScore, coinsEarned, maxCombo, distance);
        },
      });

      engine.start();
      setIsPaused(false);
    }

    return () => {
      if (gameEngineRef.current) {
        gameEngineRef.current.destroy();
        gameEngineRef.current = null;
      }
    };
  }, [currentScreen, runCounter, selectedVehicleId, selectedTrackId, gameMode, resetRunTelemetry, updateLiveTelemetry, addRunCoins, finishRun]);

  // Keep engine settings synced when returning from settings/pause
  React.useEffect(() => {
    if (gameEngineRef.current) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gameEngineRef.current.applySettings(
        {
          particlesEnabled: progress.settings.particlesEnabled,
          screenShakeEnabled: progress.settings.screenShakeEnabled,
          bloomEnabled: progress.settings.bloomEnabled,
          reducedMotion,
        },
        {
          master: progress.settings.masterVolume,
          sfx: progress.settings.sfxVolume,
          music: progress.settings.musicVolume,
        }
      );
    }
  }, [progress.settings]);

  const handlePause = React.useCallback(() => {
    if (gameEngineRef.current) {
      gameEngineRef.current.pause();
      setIsPaused(true);
    }
  }, []);

  const handleResume = React.useCallback(() => {
    if (gameEngineRef.current) {
      gameEngineRef.current.resume();
      setIsPaused(false);
    }
  }, []);

  const handleRestart = React.useCallback(() => {
    if (gameEngineRef.current) {
      gameEngineRef.current.destroy();
      gameEngineRef.current = null;
    }
    setIsPaused(false);
    setRunCounter((c) => c + 1);
    setScreen('PLAYING');
  }, [setScreen]);

  // Global keyboard shortcuts: Space / Esc / P for Pause-Resume, Enter for Start / Restart
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;

      if (currentScreen === 'PLAYING') {
        if (e.code === 'Space' || e.code === 'Escape' || e.code === 'KeyP') {
          e.preventDefault();
          if (isPaused) {
            handleResume();
          } else {
            handlePause();
          }
        } else if (e.code === 'Enter' && isPaused) {
          e.preventDefault();
          handleResume();
        }
      } else if (e.code === 'Enter') {
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'BUTTON' || activeTag === 'INPUT') return;

        if (currentScreen === 'MENU') {
          e.preventDefault();
          setGameMode('ENDLESS');
          setScreen('PLAYING');
        } else if (currentScreen === 'MAP_SELECT') {
          e.preventDefault();
          setScreen('PLAYING');
        } else if (currentScreen === 'GAME_OVER') {
          e.preventDefault();
          handleRestart();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentScreen, isPaused, handlePause, handleResume, handleRestart, setGameMode, setScreen]);

  const showTouchControls = progress.settings.touchControlsEnabled || isCompactTouch;

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white relative overflow-hidden select-none">
      <Navbar />
      <AchievementPopup />

      {currentScreen === 'LOADING' && <LoadingScreen />}
      {currentScreen === 'MENU' && <MainMenu />}
      {currentScreen === 'GARAGE' && <GarageScreen />}
      {currentScreen === 'MAP_SELECT' && <MapSelectScreen />}

      {currentScreen === 'PLAYING' && (
        <div className="w-full h-full relative touch-none overflow-hidden">
          <div ref={gameContainerRef} className="w-full h-full" />
          <GameHUD onPause={handlePause} timeRemaining={timeRemaining} />

          {showTouchControls && !isPaused && <TouchControls />}

          {isPaused && (
            <PauseMenu onResume={handleResume} onRestart={handleRestart} />
          )}
        </div>
      )}

      {currentScreen === 'GAME_OVER' && (
        <GameOverScreen onPlayAgain={handleRestart} />
      )}

      {currentScreen === 'LEADERBOARD' && <LeaderboardScreen />}
      {currentScreen === 'ACHIEVEMENTS' && <AchievementsScreen />}
      {currentScreen === 'DAILY_CHALLENGE' && <DailyChallengeScreen />}
      {currentScreen === 'CAREER' && <CareerScreen />}
      {currentScreen === 'SETTINGS' && <SettingsScreen />}
    </div>
  );
}
