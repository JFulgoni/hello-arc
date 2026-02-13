// HelloArchitect Contract Configuration
export const CONTRACT_ADDRESS = "0xAEdD2E82EBaa623E07d6A4D92BEeCC30325178eB";

// ABI for the HelloArchitect contract
export const CONTRACT_ABI = [
  {
    "type": "constructor",
    "inputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "getGreeting",
    "inputs": [],
    "outputs": [
      {
        "name": "",
        "type": "string",
        "internalType": "string"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "setGreeting",
    "inputs": [
      {
        "name": "newGreeting",
        "type": "string",
        "internalType": "string"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "event",
    "name": "GreetingChanged",
    "inputs": [
      {
        "name": "newGreeting",
        "type": "string",
        "indexed": false,
        "internalType": "string"
      }
    ],
    "anonymous": false
  }
];

// Arc Testnet Chain Configuration
export const CHAIN_CONFIG = {
  chainId: "0x4CF352", // 5042002 in hex
  chainName: "Arc Testnet",
  rpcUrls: ["https://rpc.testnet.arc.network"],
  nativeCurrency: {
    name: "USDC",
    symbol: "USDC",
    decimals: 6
  },
  blockExplorerUrls: ["https://testnet.arcscan.app"]
};
