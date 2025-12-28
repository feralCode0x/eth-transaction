const {Web3} = require('web3');
const Tx = require('@ethereumjs/tx').Transaction;
require('dotenv').config(); // assuming you use the dotenv package
const privateKey = process.env.PRIVATE_KEY;

if (!privateKey) {
    throw new Error("Private key not found in environment variables");
}

// Ensure 0x prefix is added if missing
const formattedKey = privateKey.startsWith('0x') ? privateKey : `0x${privateKey}`;

// --- Configuration ---
const rpcUrl = 'https://sepolia.infura.io/v3/3cfa4dd8115e42ccb04bac92db8de0fd'; 
// --- Web3 Setup ---
const web3 = new Web3(new Web3.providers.HttpProvider(rpcUrl));
const account = web3.eth.accounts.privateKeyToAccount(formattedKey);
web3.eth.accounts.wallet.add(account);

const contractABI = [
  {
  "inputs":[],
  "name":"withdrawICOFunds",
  "outputs":[],
  "stateMutability":"nonpayable",
  "type":"function"
  },
]; // Your contract's ABI
const contractAddress = '0x8C84dc4c71F959F84104156E2c8c293daAB18d39'; // Your deployed contract address
const fromAddress = '0x3F804c7231c8ce22Ed8D0E60805A05A4B6E13Eb0';
const recepientAddress = '0xc7538c278E06318d93846C2D0ACD15baCDbe70c7'; 
const contract = new web3.eth.Contract(contractABI, contractAddress);

async function executeWithdraw() {
  const dataABI = contract.methods.withdrawICOFunds().encodeABI();
  const gasPrice = await web3.eth.getGasPrice();
  const gasLimit = await contract.methods.withdrawICOFunds().estimateGas({from: contractAddress,value: 0});
  const nonce = await web3.eth.getTransactionCount(fromAddress, 'pending');

  console.log("nonce:", web3.utils.toHex(nonce));
  console.log("from:", contractAddress);
  console.log("to:", recepientAddress);
  console.log("data:", data);
    console.log("gasLimit:", web3.utils.toHex(gasLimit));
  console.log("gasPrice:", web3.utils.toHex(gasPrice));
  console.log("value:", 0);

         const txObject = {
    nonce: web3.utils.toHex(nonce),
    from: contractAddress,
    to: recepientAddress,
    value: 0,
    gasLimit: web3.utils.toHex(gasLimit),
    gasPrice: web3.utils.toHex(gasPrice),
    data: dataABI // This is the encoded function call
};
       console.log("Transaction object created:", txObject)
       const signedTx = web3.eth.accounts.signTransaction(txObject, formattedKey);
       console.log("Transaction signed:", signedTx.rawTransaction);
        // 2. Call the contract function using .send() for state changes
       contract.methods.withdrawICOFunds().send(txObject)
                    .on('hash', (hash) => {
                    console.log('Transaction Hash:', receipt.transactionHash);
                // Handle transaction broadcast
                        })
                  .on('confirmation', function(confirmationNumber, receipt){
   
                })
                  .on('receipt', (receipt) => {
                console.log('Transaction Receipt:', receipt);
                // Handle successful transaction confirmation
                })
                  .on('error', function(error, receipt) { // If the transaction was rejected by the network with a receipt, the second parameter will be the receipt.

});
try {
              const receipt = web3.eth.sendSignedTransaction(signedTx.rawTransaction);
                console.log("Transaction successful! Receipt:", receipt);
                console.log("Transaction hash:", receipt.transactionHash);
                } catch (error) {
                console.error("Transaction failed:", error);
                }
            }
executeWithdraw();