import React, { useState } from "react";
import { Wallet, HDNodeWallet } from "ethers";
import { mnemonicToSeed } from "bip39";

const EtherumWalletComponent = ({ mnemonic }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [addresses, setAddresses] = useState([]);

  async function createEtherWallet() {
    if (mnemonic) {
      const seed = await mnemonicToSeed(mnemonic);
      const derivationPath = `m/44'/60'/${currentIndex}'/0'`;
      const hdNode = HDNodeWallet.fromSeed(seed);
      const child = hdNode.derivePath(derivationPath);
      const privateKey = child.privateKey;
      const wallet = new Wallet(privateKey);
      setCurrentIndex(currentIndex + 1);
      setAddresses([...addresses, wallet.address]);
    }else throw new Error("dont has any seed words")
  }
  return (
    <div>
      <button onClick={createEtherWallet}>Add ETH wallet</button>

      {addresses.map((p) => (
        <div>Eth - {p}</div>
      ))}
    </div>
  );
};

export default EtherumWalletComponent;
