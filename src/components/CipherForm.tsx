import { useState } from 'react';

interface Props {
  onSubmit: (message: string, key: string, mode: 'encrypt' | 'decrypt') => void;
}

export default function CipherForm({ onSubmit }: Props) {
  const [message, setMessage] = useState('');
  const [key, setKey] = useState('');
  const [msgError, setMsgError] = useState('');
  const [keyError, setKeyError] = useState('');

  function validate(): boolean {
    let ok = true;
    if (!message.trim()) {
      setMsgError('Message must not be empty.');
      ok = false;
    } else {
      setMsgError('');
    }
    if (!key.trim()) {
      setKeyError('Key must not be empty.');
      ok = false;
    } else if (!/^[A-Za-z]+$/.test(key)) {
      setKeyError('Key must contain letters only.');
      ok = false;
    } else {
      setKeyError('');
    }
    return ok;
  }

  function handle(mode: 'encrypt' | 'decrypt') {
    if (validate()) onSubmit(message, key, mode);
  }

  return (
    <div className="w-full">
      <div className="flex gap-3 mb-1">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Enter your message…"
            className={`w-full font-mono text-sm rounded-lg border px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-[#378ADD] transition ${
              msgError ? 'border-red-400' : 'border-gray-200'
            }`}
          />
          {msgError && (
            <p className="text-red-500 text-xs mt-1">{msgError}</p>
          )}
        </div>

        <div className="w-44">
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Key
          </label>
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="e.g. KEY"
            className={`w-full font-mono text-sm rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#378ADD] transition ${
              keyError ? 'border-red-400' : 'border-gray-200'
            }`}
          />
          {keyError && (
            <p className="text-red-500 text-xs mt-1">{keyError}</p>
          )}
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => handle('encrypt')}
          className="flex-1 bg-[#378ADD] hover:bg-[#2a6db8] text-white font-semibold py-2.5 rounded-lg transition cursor-pointer"
        >
          Encrypt
        </button>
        <button
          onClick={() => handle('decrypt')}
          className="flex-1 border-2 border-[#378ADD] text-[#378ADD] hover:bg-[#E6F1FB] font-semibold py-2.5 rounded-lg transition cursor-pointer"
        >
          Decrypt
        </button>
      </div>
    </div>
  );
}
