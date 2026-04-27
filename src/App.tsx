import { useState } from 'react';
import CipherForm from './components/CipherForm';
import ResultBox from './components/ResultBox';
import StepViewer from './components/StepViewer';
import { encrypt, decrypt, getPairs } from './lib/vigenere';
import type { CharPair } from './lib/vigenere';

interface Result {
  text: string;
  mode: 'encrypt' | 'decrypt';
  pairs: CharPair[];
}

export default function App() {
  const [result, setResult] = useState<Result | null>(null);

  function handleSubmit(message: string, key: string, mode: 'encrypt' | 'decrypt') {
    const text = mode === 'encrypt' ? encrypt(message, key) : decrypt(message, key);
    const pairs = getPairs(message, key, mode);
    setResult({ text, mode, pairs });
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-4 py-10">
      <div className="w-full max-w-[700px]">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-1">
            Vigenère Cipher
          </h1>
          <p className="text-gray-500 text-sm">
            Encrypt and decrypt messages with a polyalphabetic substitution cipher.
          </p>
        </header>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
          <CipherForm onSubmit={handleSubmit} />

          {result && (
            <>
              <ResultBox result={result.text} mode={result.mode} />
              <StepViewer pairs={result.pairs} mode={result.mode} />
            </>
          )}
        </div>

        <footer className="mt-8 text-center text-xs text-gray-400">
          C = (P + K) mod 26 &nbsp;·&nbsp; P = (C − K + 26) mod 26
        </footer>
      </div>
    </div>
  );
}
