import React, { useState, useRef, useEffect } from 'react';

interface Player {
  address: string;
  name: string;
  side: 'PRO' | 'CON';
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: number;
  isOwn: boolean;
}

interface DebateScreenProps {
  topic: string;
  playerA: Player;
  playerB: Player;
  chatLog: ChatMessage[];
  timer: string;
  walletAddress: string;
  sendMessage: (message: string) => void;
  setCurrentScreen: (screen: 'home' | 'lobby' | 'debate' | 'results') => void;
}

const DebateScreen: React.FC<DebateScreenProps> = ({
  topic,
  playerA,
  playerB,
  chatLog,
  timer,
  walletAddress,
  sendMessage,
  setCurrentScreen
}) => {
  const [messageInput, setMessageInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isPlayerA = playerA.address === walletAddress;
  const currentPlayer = isPlayerA ? playerA : playerB;
  const opponent = isPlayerA ? playerB : playerA;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  useEffect(() => {
    // Auto-focus input when component mounts
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || isSending) return;
    
    setIsSending(true);
    await sendMessage(messageInput);
    setMessageInput('');
    setIsSending(false);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-sky text-pixel-blue font-pixel flex flex-col relative">
      {/* Header Window */}
      <div className="window-frame m-4">
        <div className="title-bar">
          <div className="window-controls">
            <div className="window-control"></div>
            <div className="window-control"></div>
            <div className="window-control"></div>
          </div>
          <span className="text-xs">DEBATE IN PROGRESS</span>
          <div className="window-control"></div>
        </div>
        <div className="p-3 bg-white">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <h1 className="text-lg font-bold pixel-glow">
                {topic}
              </h1>
              <div className="text-xs text-pixel-blue opacity-70 mt-1">
                {currentPlayer.name} ({currentPlayer.side}) vs {opponent.name} ({opponent.side})
              </div>
            </div>
            
            {/* Timer */}
            <div className="text-right">
              <div className="text-xs text-pixel-blue opacity-70 mb-1">TIME REMAINING</div>
              <div className="text-2xl font-bold timer-glow">
                {timer}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 overflow-hidden flex flex-col">
        <div className="window-frame flex-1">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">CHAT</span>
            <div className="window-control"></div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 bg-white">
            {chatLog.length === 0 ? (
              <div className="text-center text-pixel-blue opacity-60 mt-8">
                <p className="text-sm">DEBATE STARTED!</p>
                <p className="text-xs mt-2">Begin your argument below...</p>
              </div>
            ) : (
              <div className="space-y-2">
                {chatLog.map((message) => (
                  <div
                    key={message.id}
                    className={`chat-bubble ${message.isOwn ? 'own' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-xs">
                        {message.sender}
                      </span>
                      <span className="text-xs text-pixel-blue opacity-60">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                    <div className="text-xs leading-relaxed">
                      {message.message}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="window-frame mt-4">
          <div className="title-bar">
            <div className="window-controls">
              <div className="window-control"></div>
              <div className="window-control"></div>
              <div className="window-control"></div>
            </div>
            <span className="text-xs">MESSAGE INPUT</span>
            <div className="window-control"></div>
          </div>
          <div className="p-3 bg-white">
            <div className="flex gap-2 mb-2">
              <input
                ref={inputRef}
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="ENTER YOUR MESSAGE..."
                className="pixel-input flex-1 text-xs"
                disabled={isSending}
              />
              <button
                onClick={handleSendMessage}
                disabled={!messageInput.trim() || isSending}
                className="pixel-button px-4 text-xs"
              >
                {isSending ? 'SENDING...' : 'SEND'}
              </button>
            </div>
            
            {/* Hold to Talk Button */}
            <div className="text-center">
              <button
                className="pixel-button px-3 py-1 text-xs opacity-50 cursor-not-allowed"
                disabled
              >
                HOLD TO TALK
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Player Info Footer */}
      <div className="window-frame m-4">
        <div className="title-bar">
          <div className="window-controls">
            <div className="window-control"></div>
            <div className="window-control"></div>
            <div className="window-control"></div>
          </div>
          <span className="text-xs">PLAYER INFO</span>
          <div className="window-control"></div>
        </div>
        <div className="p-3 bg-white">
          <div className="flex justify-between items-center text-xs">
            <div>
              <span className="font-bold">YOU:</span> {currentPlayer.name} ({currentPlayer.side})
            </div>
            <div>
              <span className="font-bold">OPPONENT:</span> {opponent.name} ({opponent.side})
            </div>
            <div>
              <span className="font-bold">ADDRESS:</span> {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Exit */}
      <div className="p-2 text-center">
        <button
          onClick={() => setCurrentScreen('home')}
          className="text-xs text-pixel-red hover:text-red-600 underline"
        >
          EMERGENCY EXIT
        </button>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 flex gap-2">
        <span className="heart">♥</span>
        <span className="heart">♥</span>
        <span className="heart">♥</span>
      </div>
      <div className="absolute top-32 left-10 star">★</div>
    </div>
  );
};

export default DebateScreen;