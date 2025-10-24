import React from 'react';

interface HomeScreenProps {
  onConnectWallet: () => void;
  walletAddress: string;
  isConnected: boolean;
  onCreateRoom: () => void;
  onJoinRoom: () => void;
  setCurrentScreen: (screen: 'home' | 'lobby' | 'debate' | 'results') => void;
  setRoomId: (id: string) => void;
  topic: string;
  setTopic: (topic: string) => void;
  stakeAmount: string;
  setStakeAmount: (amount: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  onConnectWallet,
  walletAddress,
  isConnected,
  onCreateRoom,
  onJoinRoom,
  setCurrentScreen,
  setRoomId,
  topic,
  setTopic,
  stakeAmount,
  setStakeAmount
}) => {
  const predefinedTopics = [
    {
      title: "AI WILL REPLACE HUMANS",
      description: "Debate the future of AI",
      level: "Hard Level"
    },
    {
      title: "CRYPTO IS THE FUTURE",
      description: "Discuss cryptocurrency",
      level: "Medium Level"
    },
    {
      title: "CLIMATE CHANGE IS REAL",
      description: "Environmental debate",
      level: "Easy Level"
    },
    {
      title: "SOCIAL MEDIA IS HARMFUL",
      description: "Tech impact discussion",
      level: "Medium Level"
    },
    {
      title: "REMOTE WORK IS BETTER",
      description: "Workplace evolution",
      level: "Easy Level"
    },
    {
      title: "SPACE EXPLORATION IS WORTH IT",
      description: "Cosmic investment debate",
      level: "Hard Level"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-sky text-pixel-blue font-pixel p-6 relative">
      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-4xl font-bold pixel-glow mb-4">
          DEBATE SIMULATOR
        </h1>
        <p className="text-lg opacity-80">
          AI-JUDGED ONCHAIN DEBATES ON BASE
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Wallet Connection */}
        <div className="window-frame mb-6">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">WALLET CONNECTION</span>
            <div className="window-control"></div>
          </div>
          <div className="p-4 bg-white">
            {!isConnected ? (
              <button
                onClick={onConnectWallet}
                className="pixel-button w-full"
              >
                CONNECT WALLET
              </button>
            ) : (
              <div className="text-center">
                <p className="text-sm font-bold text-pixel-green mb-2">
                  ✓ WALLET CONNECTED
                </p>
                <p className="text-xs text-pixel-blue">
                  {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Topic Selection */}
        <div className="window-frame mb-6">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">SELECT DEBATE TOPIC</span>
            <button className="text-xs hover:text-pixel-red">X</button>
          </div>
          <div className="p-4 bg-white">
            {/* Topic Grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {/* Free Talk Card */}
              <div 
                className={`topic-card ${topic === 'FREE TALK' ? 'selected' : ''}`}
                onClick={() => setTopic('FREE TALK')}
              >
                <div className="text-xs font-bold mb-2">FREE TALK</div>
                <div className="text-xs mb-2">Discuss anything!</div>
                <div className="text-xs mb-3 opacity-60">Easy Level</div>
                {topic === 'FREE TALK' && (
                  <div className="text-xs text-pixel-gold font-bold">✓ SELECTED</div>
                )}
              </div>

              {/* Custom Topic Card */}
              <div className={`topic-card ${topic && topic !== 'FREE TALK' && !predefinedTopics.some(t => t.title === topic) ? 'selected' : ''}`}>
                <div className="text-xs font-bold mb-2">SPECIFY TOPIC YOU WANT</div>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value.toUpperCase())}
                  placeholder="ENTER YOUR TOPIC..."
                  className="pixel-input w-full mb-2 text-xs"
                />
                {topic && topic !== 'FREE TALK' && !predefinedTopics.some(t => t.title === topic) && (
                  <div className="text-xs text-pixel-gold font-bold">✓ SELECTED</div>
                )}
              </div>

              {/* Predefined Topics */}
              {predefinedTopics.map((topicItem, index) => (
                <div 
                  key={index}
                  className={`topic-card ${topic === topicItem.title ? 'selected' : ''}`}
                  onClick={() => setTopic(topicItem.title)}
                >
                  <div className="text-xs font-bold mb-2">{topicItem.title}</div>
                  <div className="text-xs mb-2">{topicItem.description}</div>
                  <div className="text-xs mb-3 opacity-60">{topicItem.level}</div>
                  {topic === topicItem.title && (
                    <div className="text-xs text-pixel-gold font-bold">✓ SELECTED</div>
                  )}
                </div>
              ))}
            </div>

            {/* Stake Amount */}
            <div className="mb-6 p-3 pixel-border bg-white">
              <div className="text-xs font-bold mb-2">STAKE AMOUNT (ETH):</div>
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                step="0.01"
                min="0.01"
                className="pixel-input w-full text-xs"
                placeholder="0.01"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={onCreateRoom}
                disabled={!topic || !isConnected}
                className="pixel-button flex-1"
              >
                CREATE ROOM
              </button>
              <button
                onClick={() => {
                  const roomId = prompt('Enter Room ID:');
                  if (roomId) {
                    setRoomId(roomId);
                    onJoinRoom();
                  }
                }}
                disabled={!isConnected}
                className="pixel-button flex-1"
              >
                JOIN ROOM
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
