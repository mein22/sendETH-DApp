# SendETH DApp

SendETH is a decentralized application (DApp) that enables users to seamlessly interact with the Ethereum blockchain. Built with [ethers.js](https://docs.ethers.org/), SendETH allows users to connect their Ethereum wallet (such as MetaMask), view their account balance, and send ETH to other addresses directly from the browser.

## Features

- **Wallet Connection:** Connect your Ethereum wallet securely using MetaMask or other compatible providers.
- **Balance Display:** Instantly view your ETH balance after connecting your wallet.
- **Send ETH:** Transfer ETH to any valid Ethereum address with a simple and intuitive interface.
- **Transaction Status:** Get real-time feedback on transaction progress and confirmations.

## Technologies Used

- [Ethers.js](https://docs.ethers.org/) — Ethereum JavaScript library for blockchain interactions.
- [React.js](https://react.dev/) — Frontend framework for building the user interface.
- [MetaMask](https://metamask.io/) — Browser extension for Ethereum wallet management.

## Getting Started

### Prerequisites

- Node.js & npm installed
- MetaMask extension installed in your browser

### Installation

```bash
git clone https://github.com/yourusername/sendeth-dapp.git
cd sendeth-dapp
npm install
```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Connect Wallet:** Click the "Connect Wallet" button and authorize the DApp in MetaMask.
2. **View Balance:** Your ETH balance will be displayed.
3. **Send ETH:** Enter the recipient's address and the amount of ETH to send, then confirm the transaction in MetaMask.
4. **Transaction Status:** Monitor the transaction status until confirmation.

## Security

- All wallet interactions are handled client-side; private keys are never exposed.
- Always verify recipient addresses before sending ETH.

## Contributing

Contributions are welcome! Please open issues or submit pull requests for improvements or bug fixes.

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgements

- [Ethers.js Documentation](https://docs.ethers.org/)
- [MetaMask Documentation](https://docs.metamask.io/)

---

**Note:** This DApp is for educational purposes. Use at your own risk.
