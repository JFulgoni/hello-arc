# HelloArchitect DApp Frontend

A React application for interacting with the HelloArchitect smart contract on Arc Testnet.

## Features

- Connect MetaMask wallet
- Automatically adds Arc Testnet network to MetaMask
- Read current greeting from the smart contract
- Update greeting on the blockchain
- View transactions on ArcScan explorer

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MetaMask](https://metamask.io/) browser extension
- Testnet USDC from [Circle Faucet](https://faucet.circle.com/)

## Installation

```bash
npm install
```

## Running the App

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Network Configuration

The app is configured for **Arc Testnet**:
- Chain ID: 5042002
- RPC URL: https://rpc.testnet.arc.network
- Native Token: USDC (used for gas fees)
- Block Explorer: https://testnet.arcscan.app

## Usage

1. **Connect Wallet**: Click "Connect MetaMask" to connect your wallet
2. **Add Network**: The app will prompt you to add Arc Testnet to MetaMask
3. **Get Testnet USDC**: Visit [Circle Faucet](https://faucet.circle.com/) to get testnet USDC for gas fees
4. **Read Greeting**: View the current greeting stored in the contract
5. **Update Greeting**: Enter a new greeting and click "Update Greeting" to submit a transaction

## Contract Details

- **Contract Address**: `0x9fc6453a3f549a4E3CFf6F04D7e586115d7C6d51`
- **Network**: Arc Testnet
- **Explorer**: [View on ArcScan](https://testnet.arcscan.app/address/0x9fc6453a3f549a4E3CFf6F04D7e586115d7C6d51)

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **ethers.js v6** - Ethereum/Web3 library for blockchain interaction
- **MetaMask** - Web3 wallet integration

## About Arc

Arc is Circle's Layer-1 blockchain network that uses USDC as its native gas token, providing:
- Predictable dollar-based transaction fees
- Sub-second transaction finality
- Built specifically for stablecoin finance

Learn more at [arc.network](https://www.arc.network/)

hello!