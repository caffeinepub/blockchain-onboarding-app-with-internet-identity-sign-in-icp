export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 0,
    question: "What is a blockchain?",
    options: [
      "A type of cryptocurrency",
      "A digital ledger distributed across a network",
      "A computer program for mining",
      "A type of wallet"
    ],
    correctAnswer: 1,
    explanation: "A blockchain is a distributed digital ledger that records transactions across many computers in a way that makes it very difficult to change or hack."
  },
  {
    id: 1,
    question: "What should you NEVER share with anyone?",
    options: [
      "Your public wallet address",
      "Your username",
      "Your private key or seed phrase",
      "Your email address"
    ],
    correctAnswer: 2,
    explanation: "Your private key or seed phrase is like your password - it gives complete access to your wallet. Never share it with anyone, as legitimate services will never ask for it."
  },
  {
    id: 2,
    question: "What is a token in blockchain?",
    options: [
      "A physical coin",
      "A digital asset that lives on a blockchain",
      "A type of computer",
      "A password"
    ],
    correctAnswer: 1,
    explanation: "Tokens are digital assets that exist on a blockchain. They can represent currency, ownership, voting rights, or other forms of value."
  },
  {
    id: 3,
    question: "What is a smart contract?",
    options: [
      "A legal document",
      "A self-executing program on the blockchain",
      "A type of cryptocurrency",
      "A wallet feature"
    ],
    correctAnswer: 1,
    explanation: "Smart contracts are self-executing programs that run on the blockchain. They automatically enforce agreements when specific conditions are met, without needing intermediaries."
  },
  {
    id: 4,
    question: "What makes Internet Identity secure?",
    options: [
      "It uses traditional passwords",
      "It stores data on company servers",
      "It uses device-based cryptographic authentication",
      "It requires email verification"
    ],
    correctAnswer: 2,
    explanation: "Internet Identity uses cryptographic keys stored on your device for authentication. This eliminates the need for passwords and provides a more secure, privacy-focused way to authenticate."
  }
];

