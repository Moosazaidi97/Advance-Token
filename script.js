let provider;
let signer;

// Connect Wallet
async function connectWallet() {
  if (typeof window.ethereum === "undefined") {
    alert("MetaMask not installed!");
    return;
  }

  try {
    provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    signer = provider.getSigner();

    const address = await signer.getAddress();
    document.getElementById("walletAddress").innerText = "Address: " + address;

    // Get Balance
    const balance = await provider.getBalance(address);
    const ethBalance = ethers.utils.formatEther(balance);
    document.getElementById("balance").innerText = "Balance: " + ethBalance + " ETH";

    // Network
    const network = await provider.getNetwork();
    document.getElementById("network").innerText = "Network: " + network.name;

  } catch (error) {
    console.error(error);
  }
}

// Calculator
function calculateReturns() {
  let investment = document.getElementById("investment").value;

  let tax = investment * 0.10;
  let rewards = investment * 0.05;
  let final = investment - tax + rewards;

  document.getElementById("result").innerHTML =
    "Tax: " + tax + "<br>" +
    "Rewards: " + rewards + "<br>" +
    "Final: " + final;
}