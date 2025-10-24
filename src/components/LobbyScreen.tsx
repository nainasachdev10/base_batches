import React, { useEffect, useState } from 'react';

interface Player {
  address: string;
  name: string;
  side: 'PRO' | 'CON';
}

interface LobbyScreenProps {
  roomId: string;
  topic: string;
  playerA: Player;
  playerB?: Player;
  stakeAmount: string;
  walletAddress: string;
  joinRoom: () => void;
  setCurrentScreen: (screen: 'home' | 'lobby' | 'debate' | 'results') => void;
  startTimer?: () => void;
}

const LobbyScreen: React.FC<LobbyScreenProps> = ({
  roomId,
  topic,
  playerA,
  playerB,
  stakeAmount,
  walletAddress,
  joinRoom,
  setCurrentScreen,
  startTimer
}) => {
  const [isPlayerA, setIsPlayerA] = useState(false);
  const [waitingForPlayer, setWaitingForPlayer] = useState(true);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // Check if current user is player A
    setIsPlayerA(playerA.address === walletAddress);
    
    // If player B exists, start the debate automatically
    if (playerB) {
      setWaitingForPlayer(false);
      
      // Start countdown
      const countdownInterval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(countdownInterval);
            setCurrentScreen('debate');
            if (startTimer) {
              startTimer();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(countdownInterval);
    }
  }, [playerA.address, playerB, walletAddress, setCurrentScreen, startTimer]);

  const handleStartDebate = () => {
    if (isPlayerA && playerB) {
      setCurrentScreen('debate');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-sky text-pixel-blue font-pixel p-6 relative">
      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="flex items-center justify-center mb-4">
          <span className="star mr-2">★</span>
          <h1 className="text-2xl font-bold pixel-glow">
            {topic}
          </h1>
          <span className="star ml-2">★</span>
        </div>
        <div className="text-sm text-pixel-blue opacity-80">
          ROOM ID: <span className="font-bold">{roomId}</span>
        </div>
      </div>

      {/* Players Section */}
      <div className="max-w-4xl mx-auto mb-8 relative z-10">
        <div className="flex justify-between items-center">
          {/* Player A */}
          <div className="flex-1 p-4 pixel-border bg-white mr-4 shadow-lg">
            <div className="text-center">
              <div className="player-avatar">
                <span className="text-white">A</span>
              </div>
              <h3 className="text-sm font-bold mb-2">{playerA.name}</h3>
              <div className="text-xs text-pixel-blue opacity-70 mb-2">
                {playerA.address.slice(0, 6)}...{playerA.address.slice(-4)}
              </div>
              <div className="text-sm font-bold text-pixel-blue">
                {playerA.side}
              </div>
              {isPlayerA && (
                <div className="mt-2 text-xs text-pixel-green">
                  (YOU)
                </div>
              )}
            </div>
          </div>

          {/* VS Indicator */}
          <div className="px-8">
            <div className="vs-text">
              VS
            </div>
          </div>

          {/* Player B */}
          <div className="flex-1 p-4 pixel-border bg-white ml-4 shadow-lg">
            <div className="text-center">
              {playerB ? (
                <>
                  <div className="player-avatar">
                    <span className="text-white">B</span>
                  </div>
                  <h3 className="text-sm font-bold mb-2">{playerB.name}</h3>
                  <div className="text-xs text-pixel-blue opacity-70 mb-2">
                    {playerB.address.slice(0, 6)}...{playerB.address.slice(-4)}
                  </div>
                  <div className="text-sm font-bold text-pixel-blue">
                    {playerB.side}
                  </div>
                  {!isPlayerA && (
                    <div className="mt-2 text-xs text-pixel-green">
                      (YOU)
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="player-avatar bg-gray-300">
                    <span className="text-gray-600">?</span>
                  </div>
                  <h3 className="text-sm font-bold mb-2 text-gray-500">
                    WAITING...
                  </h3>
                  <div className="text-xs text-gray-400 mb-2">
                    FOR OPPONENT
                  </div>
                  <div className="text-sm font-bold text-gray-500">
                    CON
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Section */}
      <div className="text-center relative z-10">
        {waitingForPlayer ? (
          <div className="window-frame max-w-md mx-auto">
            <div className="title-bar">
              <div className="window-controls">
                <div className="window-control"></div>
                <div className="window-control"></div>
                <div className="window-control"></div>
              </div>
              <span className="text-xs">DEBATE STATUS</span>
              <div className="window-control"></div>
            </div>
            <div className="p-4 bg-white">
              <h3 className="text-sm font-bold mb-4">
                {isPlayerA ? 'WAITING FOR OPPONENT' : 'JOIN DEBATE'}
              </h3>
              {!isPlayerA && !playerB && (
                <button
                  onClick={joinRoom}
                  className="pixel-button start w-full mb-2"
                >
                  JOIN ROOM (STAKE {stakeAmount} ETH)
                </button>
              )}
              
                  {/* Manual start button for testing timer */}
                  {startTimer && (
                    <button
                      onClick={() => {
                        joinRoom();
                      }}
                      className="pixel-button text-xs px-4 py-2 w-full"
                    >
                      START TIMER TEST (20s)
                    </button>
                  )}
              {isPlayerA && !playerB && (
                <div className="text-pixel-blue">
                  <p className="text-xs mb-2">Share this room ID with your opponent:</p>
                  <p className="font-bold text-lg">{roomId}</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="window-frame max-w-md mx-auto">
            <div className="title-bar">
              <div className="window-controls">
                <div className="window-control"></div>
                <div className="window-control"></div>
                <div className="window-control"></div>
              </div>
              <span className="text-xs">DEBATE READY!</span>
              <div className="window-control"></div>
            </div>
            <div className="p-4 bg-white">
                  <h3 className="text-sm font-bold mb-4 text-pixel-green">
                    DEBATE READY!
                  </h3>
                  <p className="mb-4 text-xs">Starting debate in {countdown} seconds...</p>
                  <div className="text-2xl font-bold pixel-glow">
                    {countdown}
                  </div>
            </div>
          </div>
        )}
      </div>

      {/* Pool Information */}
      <div className="mt-8 text-center relative z-10">
        <div className="window-frame max-w-md mx-auto">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">PRIZE POOL</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white">
            <div className="text-lg font-bold pixel-glow">
              {playerB ? (parseFloat(stakeAmount) * 2).toFixed(3) : stakeAmount} ETH
            </div>
            <div className="text-xs text-pixel-blue opacity-60 mt-2">
              Total Stake: {stakeAmount} ETH × 2 Players
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="mt-6 text-center relative z-10">
        <button
          onClick={() => setCurrentScreen('home')}
          className="pixel-button"
        >
          BACK TO HOME
        </button>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 flex gap-2">
        <span className="heart">♥</span>
        <span className="heart">♥</span>
        <span className="heart">♥</span>
      </div>
      <div className="absolute bottom-20 right-10 star">★</div>
    </div>
  );
};

export default LobbyScreen;