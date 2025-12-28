const {Web3} = require('web3');
const Tx = require('ethereumjs-tx').Transaction;

// Note: ethereumjs-tx requires configuration for the chain ID (mainnet, ropsten, etc.)
// As of recent versions, it needs the common object passed in.
// You may need to run 'npm install @ethereumjs/tx @ethereumjs/common' for newer Node environments.
// Example of loading from environment variables
require('dotenv').config(); // assuming you use the dotenv package
const privateKey = process.env.PRIVATE_KEY;

if (!privateKey) {
    throw new Error("Private key not found in environment variables");
}

// Ensure 0x prefix is added if missing
const formattedKey = privateKey.startsWith('0x') ? privateKey : `0x${privateKey}`;

const rpcUrl = 'https://sepolia.infura.io/v3/3cfa4dd8115e42ccb04bac92db8de0fd'; // Use a testnet for safety first

const contractAddress = '0x8C84dc4c71F959F84104156E2c8c293daAB18d39'; // Address of the deployed smart contract
const recepientAddress = '0x3F804c7231c8ce22Ed8D0E60805A05A4B6E13Eb0'
// Minimal ABI for the function you want to call.
// The ABI defines the function name, input types, and output types.
const contractAbi = [
  {
  "inputs":[],
  "name":"withdrawICOFunds",
  "outputs":[],
  "stateMutability":"payable",
  "type":"function"
  }
];

// --- Web3 Setup ---
const web3 = new Web3(new Web3.providers.HttpProvider(rpcUrl));
const account = web3.eth.accounts.privateKeyToAccount(formattedKey);
web3.eth.accounts.wallet.add(account);

const contract = new web3.eth.Contract(contractAbi, contractAddress);

async function sendContractTransaction() {

  // 1. Encode the function call data (the payload for the transaction)
  const functionData = contract.methods.withdrawICOFunds().encodeABI(); // Call 'setNumber' with parameter 

  // 2. Get necessary transaction parameters
  const fromAddress = '0xc7538c278e06318d93846c2d0acd15bacdbe70c7'; // The public address corresponding to your private key
    const nonce = await web3.eth.getTransactionCount(fromAddress, 'pending');
    const gasLimit = await contract.methods.withdrawICOFunds().estimateGas({from: contractAddress,to: recepientAddress});
  const gasPrice = await web3.eth.getGasPrice();

  const txObject = {
    nonce: web3.utils.toHex(nonce),
    from: contractAddress,
    to: fromAddress,
    //value: amountInEther,
    data: functionData, // This is the encoded function call
    gasPrice: web3.utils.toHex(gasPrice),
    gasLimit: web3.utils.toHex(gasLimit),
  };

  console.log("Transaction object created:", txObject);

  // 3. Sign the transaction locally
  // We use web3's built-in signing which is much cleaner than the older ethereumjs-tx method
  const signedTx = await web3.eth.accounts.signTransaction(txObject, formattedKey);
  console.log("Transaction signed:", signedTx.rawTransaction);
  
  // You could use the signedTx.rawTransaction hex string here to plug into the `curl` example in Method 1

  // 4. Send the signed transaction to the network
  try {
    const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
    console.log("Transaction successful! Receipt:", receipt);
    console.log("Transaction hash:", receipt.transactionHash);
  } catch (error) {
    console.error("Transaction failed:", error);
  }
}

sendContractTransaction();


