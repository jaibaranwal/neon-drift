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
    gameMode,
    selectedVehicleId,
    selectedTrackId,
    updateLiveTelemetry,
    addRunCoins,
    finishRun,
    progress,
  } = useGameStore();

  const gameContainerRef = React.useRef<HTMLDivElement>(null);
  const gameEngineRef = React.useRef<GameEngine | null>(null);
  const [isPaused, setIsPaused] = React.useState(false);
  const [timeRemaining, setTimeRemaining] = React.useState(60);

  // Initialize and mount GameEngine when entering 'PLAYING' screen
  React.useEffect(() => {
    if (currentScreen === 'PLAYING' && gameContainerRef.current) {
      const vehConfig = VEHICLES.find((v) => v.id === selectedVehicleId) || VEHICLES[0];
      const trackConfig = TRACKS.find((t) => t.id === selectedTrackId) || TRACKS[0];

      const engine = new GameEngine(vehConfig, trackConfig);
      gameEngineRef.current = engine;

      const seed = gameMode === 'DAILY_CHALLENGE' ? new Date().toISOString().split('T')[0] : Date.now();
      engine.init(gameContainerRef.current, gameMode, seed);

      engine.setCallbacks({
        onScoreUpdate: (score, multiplier, speedKmh, nitro) => {
          updateLiveTelemetry(score, multiplier, speedKmh, nitro);
          if (gameMode === 'TIME_TRIAL') {
            setTimeRemaining(engine.getTimeRemaining());
          }
        },
        onCoinCollected: () => {
          addRunCoins(1);
        },
        onGameOver: (finalScore, coinsEarned, maxCombo) => {
          finishRun(finalScore, coinsEarned, maxCombo);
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
  }, [currentScreen, selectedVehicleId, selectedTrackId, gameMode, updateLiveTelemetry, addRunCoins, finishRun]);

  const handlePause = () => {
    if (gameEngineRef.current) {
      gameEngineRef.current.pause();
      setIsPaused(true);
    }
  };

  const handleResume = () => {
    if (gameEngineRef.current) {
      gameEngineRef.current.resume();
      setIsPaused(false);
    }
  };

  const handleRestart = () => {
    if (gameEngineRef.current) {
      gameEngineRef.current.destroy();
      gameEngineRef.current = null;
    }
    setScreen('PLAYING');
  };

  return (
    <div className="w-screen h-screen bg-[#05050d] text-white relative overflow-hidden select-none">
      <Navbar />
      <AchievementPopup />

      {currentScreen === 'LOADING' && <LoadingScreen />}
      {currentScreen === 'MENU' && <MainMenu />}
      {currentScreen === 'GARAGE' && <GarageScreen />}
      {currentScreen === 'MAP_SELECT' && <MapSelectScreen />}

      {currentScreen === 'PLAYING' && (
        <div className="w-full h-full relative">
          <div ref={gameContainerRef} className="w-full h-full" />
          <GameHUD onPause={handlePause} timeRemaining={timeRemaining} />

          {/* Show Touch Controls if enabled */}
          {progress.settings.touchControlsEnabled && <TouchControls />}

          {/* Pause Menu Overlay */}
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
