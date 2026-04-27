import { useState } from 'react';

interface Props {
  result: string;
  mode: 'encrypt' | 'decrypt';
}

export default function ResultBox({ result, mode }: Props) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(result).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="w-full mt-5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-600">
          {mode === 'encrypt' ? 'Encrypted output' : 'Decrypted output'}
        </span>
        <button
          onClick={copy}
          className="text-xs text-[#378ADD] hover:text-[#2a6db8] font-medium transition cursor-pointer"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <div className="bg-[#E6F1FB] rounded-lg px-4 py-3 font-mono text-base tracking-wide text-gray-800 break-all select-all min-h-[52px]">
        {result}
      </div>
    </div>
  );
}
