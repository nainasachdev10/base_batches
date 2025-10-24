import React from 'react';

interface Player {
  address: string;
  name: string;
  side: 'PRO' | 'CON';
}

interface ResultsScreenProps {
  topic: string;
  winner: Player | null;
  judgmentText: string;
  stakeAmount: string;
  walletAddress: string;
  claimWinnings: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  topic,
  winner,
  judgmentText,
  stakeAmount,
  walletAddress,
  claimWinnings
}) => {
  const isWinner = winner && winner.address === walletAddress;
  const totalPool = (parseFloat(stakeAmount) * 2).toFixed(3);

  return (
    <div className="min-h-screen bg-gradient-sky text-pixel-blue font-pixel p-6 relative">
      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <div className="flex items-center justify-center mb-4">
          <span className="star mr-2">★</span>
          <h1 className="text-2xl font-bold pixel-glow">
            DEBATE FINISHED!
          </h1>
          <span className="star ml-2">★</span>
        </div>
        <div className="text-sm text-pixel-blue opacity-80 mb-2">
          TOPIC: {topic}
        </div>
      </div>

      {/* Result Summary Window */}
      <div className="max-w-2xl mx-auto mb-8 relative z-10">
        <div className="window-frame">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">YOUR RESULT</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white">
            {/* AI Judgment */}
            <div className="p-3 pixel-border bg-white mb-4 text-left">
              <div className="text-xs leading-relaxed whitespace-pre-wrap">
                {judgmentText}
              </div>
            </div>
            
            {/* Winner Display */}
            <div className={`p-4 pixel-border-thick bg-white text-center ${
              isWinner ? 'border-pixel-gold' : ''
            }`}>
              <h2 className={`text-lg font-bold mb-2 ${
                isWinner ? 'victory-text' : 'text-pixel-blue'
              }`}>
                {isWinner ? '🎉 YOU WON! 🎉' : 'WINNER DECLARED'}
              </h2>
              <div className="text-sm font-bold mb-2">
                WINNER: {winner?.name}
              </div>
              <div className="text-xs text-pixel-blue opacity-70 mb-2">
                {winner?.address}
              </div>
              <div className="text-sm font-bold text-pixel-blue">
                SIDE: {winner?.side}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Debate History Window */}
      <div className="max-w-md mx-auto mb-8 relative z-10">
        <div className="window-frame">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">DEBATE HISTORY</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white text-center">
            <button className="pixel-button text-xs px-3 py-1">
              ► CLICK TO EXPAND
            </button>
          </div>
        </div>
      </div>

      {/* Save Result Window */}
      <div className="max-w-md mx-auto mb-8 relative z-10">
        <div className="window-frame">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">SAVE RESULT TO HISTORY</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold mb-1 block">YOUR NAME:</label>
                <input
                  type="text"
                  defaultValue="Sam"
                  className="pixel-input w-full text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold mb-1 block">YOUR WEBSITE (OPTIONAL):</label>
                <input
                  type="text"
                  defaultValue="https://example.com"
                  className="pixel-input w-full text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prize Pool Window */}
      <div className="max-w-md mx-auto mb-8 relative z-10">
        <div className="window-frame">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">PRIZE POOL</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white text-center">
            <div className="text-xl font-bold pixel-glow mb-2">
              {totalPool} ETH
            </div>
            <div className="text-xs text-pixel-blue opacity-60">
              Total Stake: {stakeAmount} ETH × 2 Players
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center mb-8 relative z-10">
        {isWinner ? (
          <div className="space-y-4">
            <button
              onClick={claimWinnings}
              className="pixel-button claim"
            >
              CLAIM WINNINGS ({totalPool} ETH)
            </button>
            <div className="text-xs text-pixel-blue opacity-60">
              Click to execute claimWinnings() transaction
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm font-bold text-pixel-red mb-4">
              BETTER LUCK NEXT TIME
            </div>
            <button
              onClick={() => window.location.reload()}
              className="pixel-button start"
            >
              START NEW DEBATE
            </button>
          </div>
        )}
      </div>

      {/* Transaction Details Window */}
      <div className="max-w-2xl mx-auto mb-8 relative z-10">
        <div className="window-frame">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">TRANSACTION DETAILS</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>declareWinner() Hash:</span>
                <span className="font-mono text-pixel-blue opacity-70">
                  0xabcdef1234567890abcdef1234567890abcdef12
                </span>
              </div>
              <div className="flex justify-between">
                <span>Network:</span>
                <span className="text-pixel-blue opacity-70">Base Sepolia</span>
              </div>
              <div className="flex justify-between">
                <span>Gas Used:</span>
                <span className="text-pixel-blue opacity-70">45,231</span>
              </div>
              <div className="flex justify-between">
                <span>Block Number:</span>
                <span className="text-pixel-blue opacity-70">12,345,678</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-pixel-blue opacity-60 relative z-10">
        <p>DEBATE SIMULATOR • BASE NETWORK • AI-POWERED JUDGMENT</p>
        <p className="mt-2">
          <button
            onClick={() => window.location.reload()}
            className="underline hover:text-pixel-blue"
          >
            START NEW DEBATE
          </button>
          {' • '}
          <button
            onClick={() => window.open('https://farcaster.xyz', '_blank')}
            className="underline hover:text-pixel-blue"
          >
            SHARE ON FARCASTER
          </button>
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-10 left-10 flex gap-2">
        <span className="heart">♥</span>
        <span className="heart">♥</span>
        <span className="heart">♥</span>
      </div>
      <div className="absolute bottom-20 right-10 star">★</div>
      <div className="absolute top-40 left-20 star">★</div>
    </div>
  );
};

export default ResultsScreen;