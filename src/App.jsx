import React, { useState } from "react";
import { generateMnemonic } from "bip39";
import SolanaWalletComponent from "./SolanaWalletComponent";
import EtherumWalletComponent from "./EtherumWalletComponent";

const App = () => {
  const [menomic, setMenomic] = useState("");
  function createMenomic() {
    const str = generateMnemonic();
    setMenomic(str);
    console.log(str);
  }
  return (
    <>
      <div>
        <input type="text" value={menomic} readOnly />
        <button onClick={createMenomic}>Create Menomic</button>
      </div>
      <div>
        <h1>Solana Wallet</h1>
        <SolanaWalletComponent mnemomics={menomic}/>
        <h1>Ethereum Wallet</h1>
        <EtherumWalletComponent mnemonic={menomic}/>
      </div>
    </>
  );
};

export default App;
