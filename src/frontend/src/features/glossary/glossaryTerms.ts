export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Blockchain",
    definition: "A distributed digital ledger that records transactions across many computers in a way that makes it very difficult to change or hack. Each block contains data and is linked to the previous block, forming a chain.",
    category: "Fundamentals"
  },
  {
    term: "Wallet",
    definition: "A digital tool that stores your private keys and allows you to interact with blockchain networks. It doesn't actually store cryptocurrency, but rather the keys that prove ownership of your digital assets.",
    category: "Tools"
  },
  {
    term: "Private Key",
    definition: "A secret cryptographic code that proves ownership of your digital assets. It's like a password that should never be shared with anyone. Losing your private key means losing access to your assets forever.",
    category: "Security"
  },
  {
    term: "Public Key",
    definition: "A cryptographic code derived from your private key that serves as your wallet address. It's safe to share publicly and is used by others to send you cryptocurrency or tokens.",
    category: "Security"
  },
  {
    term: "Seed Phrase",
    definition: "A series of 12-24 words that can be used to recover your wallet and private keys. It's extremely important to keep this phrase secure and never share it with anyone.",
    category: "Security"
  },
  {
    term: "Token",
    definition: "A digital asset that exists on a blockchain. Tokens can represent currency, ownership, voting rights, or other forms of value. They follow specific standards depending on the blockchain they're built on.",
    category: "Assets"
  },
  {
    term: "Smart Contract",
    definition: "Self-executing programs that run on the blockchain. They automatically enforce agreements when specific conditions are met, without needing intermediaries or third parties.",
    category: "Technology"
  },
  {
    term: "Canister",
    definition: "The Internet Computer's version of a smart contract. Canisters are powerful programs that can store data and run complex applications entirely on-chain, enabling fully decentralized web applications.",
    category: "ICP"
  },
  {
    term: "Gas Fees",
    definition: "Transaction fees paid to process operations on a blockchain network. These fees compensate network validators for the computational resources needed to execute transactions.",
    category: "Fundamentals"
  },
  {
    term: "Principal",
    definition: "A unique identifier on the Internet Computer that represents a user or canister. It's similar to an account address on other blockchains.",
    category: "ICP"
  },
  {
    term: "Internet Identity",
    definition: "A secure, privacy-focused authentication system built on the Internet Computer. It uses cryptographic keys stored on your device instead of passwords, providing a more secure way to authenticate.",
    category: "ICP"
  },
  {
    term: "Decentralization",
    definition: "The distribution of control and decision-making away from a central authority. In blockchain, this means no single entity controls the network - it's maintained by many participants.",
    category: "Fundamentals"
  },
  {
    term: "Consensus",
    definition: "The process by which network participants agree on the current state of the blockchain. Different blockchains use different consensus mechanisms to validate transactions.",
    category: "Technology"
  },
  {
    term: "Mining",
    definition: "The process of validating transactions and adding new blocks to certain blockchains (like Bitcoin). Miners use computational power to solve complex mathematical problems and are rewarded with cryptocurrency.",
    category: "Technology"
  },
  {
    term: "NFT",
    definition: "Non-Fungible Token - a unique digital asset that represents ownership of a specific item or piece of content. Unlike regular tokens, each NFT is one-of-a-kind and cannot be exchanged one-to-one.",
    category: "Assets"
  },
  {
    term: "DApp",
    definition: "Decentralized Application - an application that runs on a blockchain network rather than centralized servers. DApps are typically open-source and operate without a central authority.",
    category: "Technology"
  },
  {
    term: "Phishing",
    definition: "A type of scam where attackers impersonate legitimate services to steal your private keys or seed phrases. Always verify URLs and never share your private information.",
    category: "Security"
  },
  {
    term: "Cold Storage",
    definition: "Keeping your cryptocurrency offline in a hardware wallet or paper wallet. This is the most secure way to store digital assets long-term, as they're not connected to the internet.",
    category: "Security"
  }
];

