import * as StellarSdk from "@stellar/stellar-sdk";

const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;

/**
 * Anchors a proof hash to the Stellar blockchain via ManageData operation
 */
export async function anchorProof(publicKey, proofData, signTransaction) {
  try {
    const account = await server.loadAccount(publicKey);

    // Encode proof data as a manage data operation
    // Using a substring because Data keys and values have size limits
    const proofHash = proofData.contentHash.substring(0, 28); 
    const proofId = proofData.id || Date.now().toString();

    const transaction = new StellarSdk.TransactionBuilder(account, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        StellarSdk.Operation.manageData({
          name: `proof:${proofId.substring(0, 10)}`, // Max 64 bytes
          value: proofHash, // Max 64 bytes
        })
      )
      .addMemo(StellarSdk.Memo.text(`ProofPrint:${proofId.substring(0, 15)}`))
      .setTimeout(30)
      .build();

    const signedXDR = await signTransaction(transaction.toXDR(), {
      networkPassphrase: NETWORK_PASSPHRASE,
    });

    const signedTx = StellarSdk.TransactionBuilder.fromXDR(signedXDR, NETWORK_PASSPHRASE);
    const result = await server.submitTransaction(signedTx);
    return result;
  } catch (error) {
    console.error("Error anchoring to Stellar:", error);
    throw error;
  }
}
