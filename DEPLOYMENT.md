# Deployment Guide for Debate Simulator Base MiniApp

## Prerequisites

1. **Deploy DebateStaking Contract**
   - Deploy `DebateStaking.sol` to Base Sepolia testnet
   - Get the contract address
   - Update `REACT_APP_CONTRACT_ADDRESS` in your environment

2. **Get Infura API Key**
   - Sign up at [Infura](https://infura.io)
   - Create a new project
   - Get your API key
   - Update `REACT_APP_INFURA_KEY` in your environment

## Environment Setup

Create a `.env` file in the root directory:

```env
REACT_APP_INFURA_KEY=your_infura_key_here
REACT_APP_CONTRACT_ADDRESS=0x_your_deployed_contract_address
```

## Contract Deployment

1. **Install Hardhat/Foundry**
   ```bash
   npm install -g hardhat
   # or
   curl -L https://foundry.paradigm.xyz | bash
   ```

2. **Deploy to Base Sepolia**
   ```bash
   # Using Hardhat
   npx hardhat run scripts/deploy.js --network baseSepolia
   
   # Using Foundry
   forge create DebateStaking --rpc-url https://sepolia.base.org --private-key $PRIVATE_KEY
   ```

3. **Verify Contract**
   ```bash
   npx hardhat verify --network baseSepolia <CONTRACT_ADDRESS>
   ```

## Base Sepolia Configuration

- **Chain ID**: 84532
- **RPC URL**: https://sepolia.base.org
- **Explorer**: https://sepolia.basescan.org
- **Faucet**: https://bridge.base.org/deposit

## Testing the MiniApp

1. **Start Development Server**
   ```bash
   npm start
   ```

2. **Connect Wallet**
   - Use Coinbase Wallet or MetaMask
   - Switch to Base Sepolia network
   - Get test ETH from faucet

3. **Test Contract Functions**
   - Create room with stake
   - Join room with matching stake
   - Simulate AI judgment
   - Claim winnings

## Production Deployment

1. **Build for Production**
   ```bash
   npm run build
   ```

2. **Deploy to Hosting**
   - Vercel, Netlify, or IPFS
   - Update contract address for mainnet
   - Deploy contract to Base mainnet

3. **Base Mainnet Configuration**
   - **Chain ID**: 8453
   - **RPC URL**: https://mainnet.base.org
   - **Explorer**: https://basescan.org

## Security Considerations

- Never commit private keys
- Use environment variables for sensitive data
- Test thoroughly on testnet first
- Implement proper error handling
- Add transaction confirmation UI

## Troubleshooting

- **Wallet Connection Issues**: Check network configuration
- **Transaction Failures**: Verify gas limits and contract state
- **RPC Errors**: Check Infura key and rate limits
- **Contract Errors**: Verify contract deployment and ABI
