export interface OnboardingStep {
  id: number;
  title: string;
  content: string;
  keyPoints: string[];
  icon: string;
}

export const onboardingSteps: OnboardingStep[] = [
  {
    id: 0,
    title: "Welcome to Blockchain",
    content: "Blockchain is a revolutionary technology that allows information to be stored and shared across a network of computers in a secure, transparent way. Think of it as a digital ledger that everyone can see, but no one can cheat.",
    keyPoints: [
      "A blockchain is like a chain of digital 'blocks' that contain information",
      "Each block is connected to the one before it, creating an unbreakable chain",
      "Once information is added, it cannot be changed or deleted",
      "Everyone in the network has a copy, making it very secure"
    ],
    icon: "blocks"
  },
  {
    id: 1,
    title: "Understanding Transactions",
    content: "A transaction is any exchange of information or value on the blockchain. When you send cryptocurrency to someone, that's a transaction. Every transaction is verified by the network and permanently recorded.",
    keyPoints: [
      "Transactions are requests to transfer value or data",
      "Each transaction is verified by network participants",
      "Verified transactions are grouped into blocks",
      "Transactions are permanent and cannot be reversed"
    ],
    icon: "transaction"
  },
  {
    id: 2,
    title: "Wallets & Keys",
    content: "A crypto wallet is your gateway to the blockchain. It doesn't actually store your cryptocurrency - instead, it stores your private keys, which prove you own your digital assets. Your public key is like your email address (you can share it), while your private key is like your password (keep it secret!).",
    keyPoints: [
      "Wallets store your private keys, not your actual crypto",
      "Public key = your address (safe to share)",
      "Private key = your password (never share!)",
      "Losing your private key means losing access forever"
    ],
    icon: "wallet"
  },
  {
    id: 3,
    title: "What Are Tokens?",
    content: "Tokens are digital assets that live on a blockchain. They can represent many things: currency (like Bitcoin), ownership of something (like an NFT), or even voting rights in an organization. Tokens make it possible to own and trade digital items securely.",
    keyPoints: [
      "Tokens are digital assets on the blockchain",
      "They can represent currency, ownership, or rights",
      "Tokens can be transferred between wallets",
      "Each token has its own rules and properties"
    ],
    icon: "token"
  },
  {
    id: 4,
    title: "Smart Contracts & Canisters",
    content: "Smart contracts are self-executing programs that run on the blockchain. They automatically enforce agreements without needing a middleman. On the Internet Computer, these are called 'canisters' - powerful programs that can store data and run complex applications entirely on-chain.",
    keyPoints: [
      "Smart contracts are programs that run automatically",
      "They execute when specific conditions are met",
      "No middleman needed - the code enforces the rules",
      "Canisters on ICP can build full applications on-chain"
    ],
    icon: "contract"
  },
  {
    id: 5,
    title: "Staying Safe",
    content: "The blockchain world is exciting, but it's important to stay safe. Common scams include fake websites, phishing emails, and promises of guaranteed returns. Remember: if something sounds too good to be true, it probably is. Always verify before you trust.",
    keyPoints: [
      "Never share your private keys or seed phrase",
      "Beware of 'too good to be true' investment promises",
      "Double-check website URLs before connecting your wallet",
      "No legitimate project will ask for your private keys"
    ],
    icon: "security"
  },
  {
    id: 6,
    title: "Internet Identity & ICP",
    content: "Internet Identity is a secure, privacy-focused way to authenticate on the Internet Computer. Instead of passwords, it uses cryptographic keys stored on your device. The Internet Computer (ICP) is a blockchain that can host websites and applications entirely on-chain, making them unstoppable and censorship-resistant.",
    keyPoints: [
      "Internet Identity uses device-based authentication",
      "No passwords to remember or lose",
      "Your identity is private and secure",
      "ICP enables fully decentralized applications"
    ],
    icon: "identity"
  },
  {
    id: 7,
    title: "Your Journey Begins",
    content: "Congratulations! You now understand the fundamentals of blockchain technology. You've learned about transactions, wallets, tokens, smart contracts, security, and the Internet Computer. This is just the beginning - there's so much more to explore in the world of decentralized technology.",
    keyPoints: [
      "You understand blockchain basics",
      "You know how to stay safe",
      "You're ready to explore further",
      "The blockchain community welcomes you!"
    ],
    icon: "success"
  }
];

