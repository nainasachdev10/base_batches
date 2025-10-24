import React from 'react';
import { OnchainKitProvider } from '@coinbase/onchainkit';
import { baseSepolia } from 'viem/chains';
import { useDebateState } from './hooks/useDebateState';
import HomeScreen from './components/HomeScreen';
import LobbyScreen from './components/LobbyScreen';
import DebateScreen from './components/DebateScreen';
import ResultsScreen from './components/ResultsScreen';

function App() {
  const {
    currentScreen,
    walletAddress,
    roomId,
    topic,
    stakeAmount,
    playerA,
    playerB,
    chatLog,
    timer,
    winner,
    judgmentText,
    isConnected,
    connectWallet,
    createRoom,
    joinRoom,
    sendMessage,
    claimWinnings,
    startTimer,
    setCurrentScreen,
    setRoomId,
    setTopic,
    setStakeAmount
  } = useDebateState();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen
            onConnectWallet={connectWallet}
            walletAddress={walletAddress}
            isConnected={isConnected}
            onCreateRoom={createRoom}
            onJoinRoom={joinRoom}
            setCurrentScreen={setCurrentScreen}
            setRoomId={setRoomId}
            topic={topic}
            setTopic={setTopic}
            stakeAmount={stakeAmount}
            setStakeAmount={setStakeAmount}
          />
        );
      case 'lobby':
        return (
          <LobbyScreen
            roomId={roomId}
            topic={topic}
            playerA={playerA}
            playerB={playerB}
            stakeAmount={stakeAmount}
            walletAddress={walletAddress}
            joinRoom={joinRoom}
            setCurrentScreen={setCurrentScreen}
            startTimer={startTimer}
          />
        );
      case 'debate':
        return (
          <DebateScreen
            topic={topic}
            playerA={playerA}
            playerB={playerB}
            chatLog={chatLog}
            timer={timer}
            walletAddress={walletAddress}
            sendMessage={sendMessage}
            setCurrentScreen={setCurrentScreen}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            topic={topic}
            winner={winner}
            judgmentText={judgmentText}
            stakeAmount={stakeAmount}
            walletAddress={walletAddress}
            claimWinnings={claimWinnings}
          />
        );
      default:
        return <HomeScreen
          onConnectWallet={connectWallet}
          walletAddress={walletAddress}
          isConnected={isConnected}
          onCreateRoom={createRoom}
          onJoinRoom={joinRoom}
          setCurrentScreen={setCurrentScreen}
          setRoomId={setRoomId}
          topic={topic}
          setTopic={setTopic}
          stakeAmount={stakeAmount}
          setStakeAmount={setStakeAmount}
        />;
    }
  };

  return (
    <OnchainKitProvider chain={baseSepolia}>
      <div className="min-h-screen bg-gradient-sky text-pixel-blue font-pixel relative">
        {/* Decorative clouds */}
        <div className="absolute top-10 left-10 cloud w-40 h-20"></div>
        <div className="absolute top-20 right-20 cloud w-32 h-16"></div>
        <div className="absolute top-32 left-1/3 cloud w-36 h-18"></div>
        
        {/* Decorative hearts */}
        <div className="absolute top-5 right-5 flex gap-2">
          <span className="heart">♥</span>
          <span className="heart">♥</span>
          <span className="heart">♥</span>
        </div>
        
        {/* Decorative stars */}
        <div className="absolute top-16 left-1/4 star">★</div>
        <div className="absolute top-24 right-1/3 star">★</div>
        
        {renderScreen()}
      </div>
    </OnchainKitProvider>
  );
}

export default App;