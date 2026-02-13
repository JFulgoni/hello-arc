## Arc Tutorial

### Environment File

Run the following to load environment variables into shell.

```shell
$ source .env
```

### Faucet

https://faucet.circle.com/

### Gas Tracker

https://testnet.arcscan.app/gas-tracker

### Deploy
```shell
$ forge create src/HelloArchitect.sol:HelloArchitect \
  --rpc-url $ARC_TESTNET_RPC_URL \
  --private-key $PRIVATE_KEY \
  --broadcast
```

## React DApp Frontend

A React application has been created in the `frontend/` directory to interact with the HelloArchitect smart contract.

### Quick Start

```shell
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

### Features

- Connect MetaMask wallet with automatic Arc Testnet network configuration
- Read current greeting from the smart contract
- Update greeting on the blockchain
- View transactions on ArcScan explorer

See [frontend/README.md](frontend/README.md) for detailed documentation.

## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**

Foundry consists of:

- **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
- **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
- **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
- **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Documentation

https://book.getfoundry.sh/

## Usage

### Build

```shell
$ forge build
```

### Test

```shell
$ forge test
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots

```shell
$ forge snapshot
```

### Anvil

```shell
$ anvil
```

### Deploy

```shell
$ forge script script/Counter.s.sol:CounterScript --rpc-url <your_rpc_url> --private-key <your_private_key>
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```
