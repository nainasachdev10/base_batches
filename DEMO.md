# Demo Instructions for Debate Simulator

## How to Test the App

1. **Start the Development Server**
   ```bash
   npm start
   ```
   The app will open at http://localhost:3000

2. **Test the Complete Flow**

   **Step 1: Home Screen**
   - Click "CONNECT WALLET" (simulated)
   - Choose a debate topic or enter custom topic
   - Set stake amount (default: 0.01 ETH)
   - Click "CREATE ROOM"

   **Step 2: Lobby Screen**
   - See your room ID displayed
   - Wait for opponent (simulated)
   - Click "JOIN ROOM" to simulate opponent joining
   - Debate starts automatically after 3 seconds

   **Step 3: Debate Screen**
   - 10-minute countdown timer starts
   - Type messages and press Enter to send
   - Opponent responds automatically after 2 seconds
   - Timer counts down to zero

   **Step 4: Results Screen**
   - AI judgment appears after timer ends
   - Winner is declared randomly
   - Click "CLAIM WINNINGS" if you won
   - View transaction details and leaderboard

## Key Features Demonstrated

✅ **Base Pixelated Theme**: Authentic 8-bit game aesthetic with Base blue colors
✅ **Wallet Simulation**: Mock wallet connection with address display
✅ **Room Management**: Create/join rooms with unique IDs
✅ **Real-time Chat**: Simulated debate with opponent responses
✅ **Timer System**: 10-minute countdown with automatic transition
✅ **AI Judgment**: Detailed mock analysis and winner declaration
✅ **Prize Pool**: ETH staking simulation and claim functionality
✅ **Responsive Design**: Works on mobile and desktop

## Mock Data Features

- **Wallet Address**: `0x1234567890123456789012345678901234567890`
- **Room IDs**: Randomly generated 6-character codes
- **Opponent Responses**: 5 different response templates
- **AI Judgment**: Detailed analysis with reasoning
- **Transaction Hashes**: Mock blockchain transaction data

## Ready for Web3 Integration

The app is structured to easily integrate with:
- Onchain Kit for wallet connection
- Wagmi/Viem for contract interactions
- DebateStaking.sol smart contract
- Firestore for real-time chat
- Gemini API for AI judgment
- Serverless functions for judge wallet

## File Structure

```
src/
├── components/          # All UI screens
├── hooks/              # State management
├── App.tsx            # Main app component
├── index.tsx          # Entry point
└── index.css         # Terminal theme styles
```

The app is fully functional as a frontend demo and ready for Web3 integration!
