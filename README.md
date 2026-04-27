# Vigenère Cipher

A React + Vite web app that encrypts and decrypts messages using the Vigenère cipher, with step-by-step visualization.

## What is the Vigenère Cipher?

The Vigenère cipher is a polyalphabetic substitution cipher that uses a keyword to shift each letter of the plaintext by a different amount. Unlike a simple Caesar cipher (fixed shift), the key repeats cyclically over the message, making it significantly harder to crack by frequency analysis.

### Formula

**Encryption:**
```
C = (P + K) mod 26
```

**Decryption:**
```
P = (C − K + 26) mod 26
```

Where:
- `P` = plaintext character index (A=0, B=1, … Z=25)
- `K` = key character index at the current position
- `C` = ciphertext character index
- Non-letter characters (spaces, numbers, punctuation) pass through unchanged.

### Example

Message: `HELLO`, Key: `KEY`

| # | Plain | Key | P  | K  | C=(P+K) mod 26 | Cipher |
|---|-------|-----|----|----|----------------|--------|
| 1 | H     | K   | 7  | 10 | 17             | R      |
| 2 | E     | E   | 4  | 4  | 8              | I      |
| 3 | L     | Y   | 11 | 24 | 9              | J      |
| 4 | L     | K   | 11 | 10 | 21             | V      |
| 5 | O     | E   | 14 | 4  | 18             | S      |

Result: `RIJVS`

## Features

- **Encrypt & Decrypt** messages with any alphabetic key
- **Input validation** — key letters-only check, empty-message guard, inline error messages
- **Non-letter passthrough** — spaces, numbers, and punctuation are preserved as-is
- **Step-by-step visualization** with three views:
  - **Character pairs** — badge row showing each `plain + key → result` mapping
  - **Vigenère table** — full 26×26 cipher square with row, column, and intersection highlighted for the first character pair
  - **Formula** — modular arithmetic breakdown for up to 6 pairs, with overflow count

## Tech stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4

## Running the project

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Build for production

```bash
npm run build
npm run preview
```
