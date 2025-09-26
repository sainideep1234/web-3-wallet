import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { useState } from "react";
import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";

const SolanaWalletComponent = ({ mnemomics }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [publicKeys, setPublicKeys] = useState([]);

  async function createSolanaWallet() {
    console.log(mnemomics);
    if (mnemomics) {
      const seed = await mnemonicToSeed(mnemomics);
      const path = `m/44'/501'/${currentIndex}'/0'`;

      const derivedSeed = derivePath(path, seed.toString("hex")).key;

      const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;

      const keypair = Keypair.fromSecretKey(secret);

      setCurrentIndex(currentIndex + 1);
      setPublicKeys([...publicKeys, keypair.publicKey]);
    }else throw new Error("there is no seed words")
  }
  return (
    <div>
      <button onClick={createSolanaWallet}>Add wallet</button>
      {publicKeys.map((p, idx) => (
        <div key={idx}>{JSON.stringify(p)}</div>
      ))}
    </div>
  );
};

export default SolanaWalletComponent;
