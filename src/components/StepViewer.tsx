import { useState } from 'react';
import type { CharPair } from '../lib/vigenere';

interface Props {
  pairs: CharPair[];
  mode: 'encrypt' | 'decrypt';
}

type Tab = 'pairs' | 'table' | 'formula';

// ── Character Pairs tab ──────────────────────────────────────────────────────

function CharPairs({ pairs }: { pairs: CharPair[] }) {
  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {pairs.map((p, i) =>
        p.isLetter ? (
          <div
            key={i}
            className="flex items-center gap-1 bg-[#E6F1FB] rounded-md px-2 py-1 font-mono text-sm"
          >
            <span className="text-gray-600">{p.plain}</span>
            <span className="text-gray-400 text-xs">+</span>
            <span className="text-[#378ADD] font-semibold">{p.key}</span>
            <span className="text-gray-400 text-xs">→</span>
            <span className="text-gray-800 font-bold">{p.result}</span>
          </div>
        ) : (
          <div
            key={i}
            className="flex items-center bg-gray-100 rounded-md px-2 py-1 font-mono text-sm text-gray-400"
          >
            <span>{p.plain === ' ' ? '␣' : p.plain}</span>
            <span className="text-xs ml-1">(kept)</span>
          </div>
        )
      )}
    </div>
  );
}

// ── Vigenère Table tab ───────────────────────────────────────────────────────

const ALPHA = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

function VigenereTable({ pairs }: { pairs: CharPair[] }) {
  const first = pairs.find((p) => p.isLetter);
  const rowIdx = first ? first.keyIdx : -1;
  const colIdx = first ? first.plainIdx : -1;

  return (
    <div className="overflow-auto rounded-lg border border-gray-200">
      <table className="text-[11px] font-mono border-collapse w-full">
        <thead>
          <tr>
            <th className="w-6 h-6 bg-gray-50 border border-gray-200" />
            {ALPHA.map((ch, ci) => (
              <th
                key={ch}
                className={`w-6 h-6 border border-gray-200 text-center font-semibold ${
                  ci === colIdx
                    ? 'bg-[#378ADD] text-white'
                    : 'bg-gray-50 text-gray-500'
                }`}
              >
                {ch}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ALPHA.map((rowCh, ri) => (
            <tr key={rowCh}>
              <td
                className={`w-6 h-6 border border-gray-200 text-center font-semibold ${
                  ri === rowIdx
                    ? 'bg-[#378ADD] text-white'
                    : 'bg-gray-50 text-gray-500'
                }`}
              >
                {rowCh}
              </td>
              {ALPHA.map((_, ci) => {
                const val = String.fromCharCode(((ri + ci) % 26) + 65);
                const isResult = ri === rowIdx && ci === colIdx;
                const isRowHighlight = ri === rowIdx && ci !== colIdx;
                const isColHighlight = ci === colIdx && ri !== rowIdx;
                return (
                  <td
                    key={ci}
                    className={`w-6 h-6 border border-gray-100 text-center leading-6 ${
                      isResult
                        ? 'bg-orange-400 text-white font-bold ring-2 ring-orange-500 z-10 relative'
                        : isRowHighlight
                        ? 'bg-[#E6F1FB] text-gray-700'
                        : isColHighlight
                        ? 'bg-[#E6F1FB] text-gray-700'
                        : 'text-gray-400'
                    }`}
                  >
                    {val}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {first && (
        <p className="text-xs text-gray-500 px-3 py-2 border-t border-gray-200">
          Row = key letter <strong>{first.key}</strong>, Column = plain letter{' '}
          <strong>{first.plain}</strong>, Intersection ={' '}
          <strong className="text-orange-500">{first.result}</strong>
        </p>
      )}
      {!first && (
        <p className="text-xs text-gray-400 px-3 py-2 border-t border-gray-200">
          No letter pairs to highlight.
        </p>
      )}
    </div>
  );
}

// ── Formula tab ───────────────────────────────────────────────────────────────

function FormulaSteps({
  pairs,
  mode,
}: {
  pairs: CharPair[];
  mode: 'encrypt' | 'decrypt';
}) {
  const letterPairs = pairs.filter((p) => p.isLetter);
  const shown = letterPairs.slice(0, 6);
  const remaining = letterPairs.length - shown.length;

  return (
    <div className="space-y-1.5">
      {shown.map((p, i) => {
          const lhs =
          mode === 'encrypt'
            ? `(${p.plainIdx} + ${p.keyIdx}) mod 26`
            : `(${p.plainIdx} − ${p.keyIdx} + 26) mod 26`;
        const letterExpr =
          mode === 'encrypt'
            ? `${p.plain} + ${p.key}`
            : `${p.plain} − ${p.key}`;
        return (
          <div
            key={i}
            className="flex items-center gap-2 font-mono text-sm bg-gray-50 rounded-md px-3 py-2"
          >
            <span className="text-gray-400 w-4 text-right text-xs">{i + 1}.</span>
            <span className="text-gray-500">{lhs}</span>
            <span className="text-gray-400">=</span>
            <span className="font-semibold text-gray-700">{p.resultIdx}</span>
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-gray-500">{letterExpr}</span>
            <span className="text-gray-400">=</span>
            <span className="font-bold text-[#378ADD]">{p.result}</span>
          </div>
        );
      })}
      {remaining > 0 && (
        <p className="text-xs text-gray-400 pl-7">… and {remaining} more</p>
      )}
      {letterPairs.length === 0 && (
        <p className="text-sm text-gray-400">No letter characters to show.</p>
      )}
    </div>
  );
}

// ── Main StepViewer ────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string }[] = [
  { id: 'pairs', label: 'Character pairs' },
  { id: 'table', label: 'Vigenère table' },
  { id: 'formula', label: 'Formula' },
];

export default function StepViewer({ pairs, mode }: Props) {
  const [active, setActive] = useState<Tab>('pairs');

  return (
    <div className="w-full mt-6">
      <h2 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
        Step-by-step
      </h2>

      <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
              active === t.id
                ? 'bg-white text-[#378ADD] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {active === 'pairs' && <CharPairs pairs={pairs} />}
      {active === 'table' && <VigenereTable pairs={pairs} />}
      {active === 'formula' && <FormulaSteps pairs={pairs} mode={mode} />}
    </div>
  );
}
