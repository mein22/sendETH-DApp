// Import ethers.js from a CDN (using ES modules build)
import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@5.7.2/dist/ethers.esm.min.js";

// Grab references to DOM elements
const connectWalletButton = document.getElementById("connectWallet");
const walletAddress = document.getElementById("walletAddress");
const balanceElement = document.getElementById("balance");
const recipientInput = document.getElementById("recipient");
const amountInput = document.getElementById("amount");
const sendButton = document.getElementById("send");
const statusElement = document.getElementById("status");

// Global provider (blockchain connection) and signer (user account)
let provider;
let signer;

// Connect wallet to the DApp
async function connectWallet() {
  if (window.ethereum) {
    // Check if MetaMask (or any Ethereum provider) is installed
    try {
      // Ask MetaMask to connect to user's wallet
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      // Initialize ethers provider and signer
      provider = new ethers.providers.Web3Provider(window.ethereum);
      signer = provider.getSigner();

      // Get first connected account address
      const address = accounts[0];
      walletAddress.textContent = `Wallet Address: ${address}`;

      // Fetch and display balance of this account
      const balance = await provider.getBalance(address);
      balanceElement.textContent = `Balance: ${ethers.utils.formatEther(
        balance
      )} ETH`;

      // Listen for account switch in MetaMask
      window.ethereum.on("accountsChanged", (accounts) => {
        walletAddress.textContent = `Wallet Address: ${accounts[0]}`;
        updateBalance(accounts[0]);
      });

      // Listen for network changes (Ethereum mainnet, testnets, etc.)
      window.ethereum.on("chainChanged", (chainId) => {
        console.log(`Network changed to: ${chainId}`);
        // Optional: force reload or update UI when chain changes
      });
    } catch (error) {
      console.error("Connection Error:", error);
      statusElement.textContent = "Connection failed. Please try again.";
    }
  } else {
    // MetaMask is not installed
    alert("MetaMask is not installed. Please install it to use this DApp.");
  }
}

// Update ETH balance of the connected account
async function updateBalance(address) {
  const balance = await provider.getBalance(address);
  balanceElement.textContent = `Balance: ${ethers.utils.formatEther(
    balance
  )} ETH`;
}

// Send ETH to a recipient
async function sendETH() {
  const recipient = recipientInput.value;
  const amount = amountInput.value;

  // Check if fields are filled
  if (!recipient || !amount) {
    statusElement.textContent =
      "Please enter both recipient address and amount.";
    return;
  }

  // Validate Ethereum address
  if (!ethers.utils.isAddress(recipient)) {
    statusElement.textContent = "Invalid Ethereum address.";
    return;
  }

  // Validate amount > 0
  if (parseFloat(amount) <= 0) {
    statusElement.textContent = "Amount must be greater than 0.";
    return;
  }

  try {
    const tx = await signer.sendTransaction({
      to: recipient,
      value: ethers.utils.parseEther(amount),
    });

    // Show hash right away
    statusElement.textContent = `Transaction sent: ${tx.hash}`;

    // Wait for confirmation
    const receipt = await tx.wait();
    statusElement.textContent = `Transaction confirmed in block ${receipt.blockNumber}`;
  } catch (error) {
    console.error("Transaction Error:", error);
    statusElement.textContent =
      "Transaction failed. Please check the details and try again.";
  }
}

// Add event listeners to buttons
connectWalletButton.addEventListener("click", connectWallet);
sendButton.addEventListener("click", sendETH);
