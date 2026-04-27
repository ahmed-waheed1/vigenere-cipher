export interface CharPair {
  plain: string;
  key: string;
  result: string;
  plainIdx: number;
  keyIdx: number;
  resultIdx: number;
  isLetter: boolean;
}

export function encrypt(message: string, key: string): string {
  const k = key.toUpperCase();
  let letterCount = 0;
  return message
    .toUpperCase()
    .split('')
    .map((ch) => {
      if (ch >= 'A' && ch <= 'Z') {
        const p = ch.charCodeAt(0) - 65;
        const kIdx = k[letterCount % k.length].charCodeAt(0) - 65;
        letterCount++;
        return String.fromCharCode(((p + kIdx) % 26) + 65);
      }
      return ch;
    })
    .join('');
}

export function decrypt(message: string, key: string): string {
  const k = key.toUpperCase();
  let letterCount = 0;
  return message
    .toUpperCase()
    .split('')
    .map((ch) => {
      if (ch >= 'A' && ch <= 'Z') {
        const c = ch.charCodeAt(0) - 65;
        const kIdx = k[letterCount % k.length].charCodeAt(0) - 65;
        letterCount++;
        return String.fromCharCode(((c - kIdx + 26) % 26) + 65);
      }
      return ch;
    })
    .join('');
}

export function getPairs(
  message: string,
  key: string,
  mode: 'encrypt' | 'decrypt'
): CharPair[] {
  const k = key.toUpperCase();
  const upper = message.toUpperCase();
  const pairs: CharPair[] = [];
  let letterCount = 0;

  for (const ch of upper) {
    if (ch >= 'A' && ch <= 'Z') {
      const plainIdx = ch.charCodeAt(0) - 65;
      const kChar = k[letterCount % k.length];
      const keyIdx = kChar.charCodeAt(0) - 65;
      const resultIdx =
        mode === 'encrypt'
          ? (plainIdx + keyIdx) % 26
          : ((plainIdx - keyIdx + 26) % 26);
      pairs.push({
        plain: ch,
        key: kChar,
        result: String.fromCharCode(resultIdx + 65),
        plainIdx,
        keyIdx,
        resultIdx,
        isLetter: true,
      });
      letterCount++;
    } else {
      pairs.push({
        plain: ch,
        key: '-',
        result: ch,
        plainIdx: -1,
        keyIdx: -1,
        resultIdx: -1,
        isLetter: false,
      });
    }
  }

  return pairs;
}
