import { useState, useEffect, useRef } from 'react';

export interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: number;
  isOwn: boolean;
}

export interface Player {
  address: string;
  name: string;
  side: 'PRO' | 'CON';
}

export interface DebateRoom {
  id: string;
  topic: string;
  playerA: Player;
  playerB?: Player;
  stakeAmount: string;
  totalPool: string;
  status: 'WAITING' | 'IN_DEBATE' | 'FINISHED';
  chatLog: ChatMessage[];
  timer: number;
  winner?: Player;
  judgmentText?: string;
}

export const useDebateState = () => {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'lobby' | 'debate' | 'results'>('home');
  const [roomId, setRoomId] = useState<string>('');
  const [topic, setTopic] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState<string>('0.01');
  
  // Mock wallet state
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [isConnected, setIsConnected] = useState<boolean>(false);
  
  // Mock room data
  const [currentRoom, setCurrentRoom] = useState<DebateRoom | null>(null);
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  const [timer, setTimer] = useState<number>(20); // 20 seconds
  const [winner, setWinner] = useState<Player | null>(null);
  const [judgmentText, setJudgmentText] = useState<string>('');
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Mock player data
  const playerA: Player = {
    address: walletAddress || '0x1234...5678',
    name: 'PLAYER A',
    side: 'PRO'
  };

  const playerB: Player = {
    address: '0x8765...4321',
    name: 'PLAYER B',
    side: 'CON'
  };

  // Mock wallet connection
  const connectWallet = async () => {
    try {
      // Simulate wallet connection
      const mockAddress = '0x1234567890123456789012345678901234567890';
      setWalletAddress(mockAddress);
      setIsConnected(true);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  // Mock room creation (will be replaced with contract interaction)
  const createRoom = async () => {
    if (!topic || !stakeAmount) return;
    
    const newRoomId = Math.random().toString(36).substring(7).toUpperCase();
    setRoomId(newRoomId);
    
    // Mock room creation
    const newRoom: DebateRoom = {
      id: newRoomId,
      topic,
      playerA: { ...playerA, address: walletAddress },
      stakeAmount,
      totalPool: stakeAmount,
      status: 'WAITING',
      chatLog: [],
      timer: 20
    };
    
    setCurrentRoom(newRoom);
    setCurrentScreen('lobby');
  };

  // Mock room joining (will be replaced with contract interaction)
  const joinRoom = async () => {
    if (!currentRoom) return;
    
    const updatedRoom = {
      ...currentRoom,
      playerB,
      totalPool: (parseFloat(currentRoom.stakeAmount) * 2).toString(),
      status: 'IN_DEBATE' as const
    };
    
    setCurrentRoom(updatedRoom);
    setCurrentScreen('lobby'); // Go to lobby first for countdown
  };

  // Mock timer
  const startTimer = () => {
    console.log('Starting timer...'); // Debug log
    
    // Clear any existing timer
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    
    // Reset timer to 20 seconds
    setTimer(20);
    
    // Start timer after a small delay to ensure proper initialization
    setTimeout(() => {
      timerIntervalRef.current = setInterval(() => {
        setTimer(prev => {
          const newValue = prev - 1;
          console.log(`Timer tick: ${prev} -> ${newValue}`); // Debug log
          if (newValue <= 0) {
            if (timerIntervalRef.current) {
              clearInterval(timerIntervalRef.current);
              timerIntervalRef.current = null;
            }
            // Trigger AI judgment
            triggerAIJudgment();
            return 0;
          }
          return newValue;
        });
      }, 1000);
    }, 100); // Small delay to ensure state is properly set
  };

  // Mock AI judgment
  const triggerAIJudgment = () => {
    // Simulate AI processing time
    setTimeout(() => {
      const mockWinner = Math.random() > 0.5 ? playerA : playerB;
      const mockJudgment = `AI JUDGMENT COMPLETE

ANALYSIS SUMMARY:
- Argument Quality: ${mockWinner.name} demonstrated superior logical reasoning
- Evidence Support: Strong empirical backing provided
- Coherence Score: 8.5/10
- Persuasiveness: High impact on debate resolution

WINNER: ${mockWinner.name} (${mockWinner.address})
REASONING: Superior argumentation with clear evidence and logical flow.

TRANSACTION HASH: 0xabcdef1234567890abcdef1234567890abcdef12`;

      setWinner(mockWinner);
      setJudgmentText(mockJudgment);
      setCurrentScreen('results');
    }, 2000);
  };

  // Mock message sending
  const sendMessage = (message: string) => {
    if (!message.trim()) return;
    
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: walletAddress ? 'YOU' : 'PLAYER A',
      message: message.trim(),
      timestamp: Date.now(),
      isOwn: true
    };
    
    setChatLog(prev => [...prev, newMessage]);
    
    // Mock opponent response after 2 seconds
    setTimeout(() => {
      const responses = [
        "That's a weak argument. Consider the evidence.",
        "You're missing the key point here.",
        "The data clearly shows otherwise.",
        "That's an oversimplification.",
        "Let me counter that with facts."
      ];
      
      const opponentMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: playerB.name,
        message: responses[Math.floor(Math.random() * responses.length)],
        timestamp: Date.now(),
        isOwn: false
      };
      
      setChatLog(prev => [...prev, opponentMessage]);
    }, 2000);
  };

  // Mock claim winnings (will be replaced with contract interaction)
  const claimWinnings = async () => {
    if (!winner || winner.address !== walletAddress) return;
    
    // Simulate transaction
    alert(`CLAIMED ${stakeAmount} ETH! Transaction successful.`);
  };

  // Format timer
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    const formatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    console.log(`Timer: ${seconds} seconds -> ${formatted}`); // Debug log
    return formatted;
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, []);

  // Reset timer to initial value
  const resetTimer = () => {
    setTimer(20);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  };

  return {
    currentScreen,
    walletAddress: walletAddress || '',
    roomId,
    topic,
    stakeAmount,
    playerA,
    playerB,
    chatLog,
    timer: formatTimer(timer),
    winner,
    judgmentText,
    isConnected,
    connectWallet,
    createRoom,
    joinRoom,
    sendMessage,
    claimWinnings,
    resetTimer,
    startTimer,
    setCurrentScreen,
    setRoomId,
    setTopic,
    setStakeAmount
  };
};