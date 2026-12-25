# LAN Saturn Lab PBL — Applied Cryptography & MITM Simulation

Academic Project-Based Learning (PBL) cryptography laboratory built on top of [**LAN Saturn**](https://github.com/KunalxKumar/lan-saturn-2), providing an interactive **Alice–Bob–Eve** simulation environment to test authenticated encryption, ciphertext tampering, replay attempts, and SHA-256 integrity verification.

![TypeScript](https://img.shields.io/badge/TypeScript-React%2018-3178C6)
![Python](https://img.shields.io/badge/Python-3.10+-3776AB)
![Cryptography](https://img.shields.io/badge/AEAD-XChaCha20--Poly1305-10B981)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Threat Simulation Architecture

```mermaid
flowchart LR
  ALICE["Alice (Sender)"] -->|"Encrypts with XChaCha20-Poly1305 / Argon2id (src/crypto-lab/secureChat.ts)"| PACKET["Wire Packet (src/crypto-lab/packet.ts)"]
  PACKET -->|"MITM Interception / Tampering Experiment"| EVE["Eve (Adversary Simulator)"]
  EVE -->|"Modified Ciphertext / Nonce / Header"| BOB["Bob (Receiver)"]
  BOB -->|"AEAD Tag & SHA-256 Verification (src/crypto-lab/hashing.ts)"| RESULT["Accept Authentic Message OR Reject Tampered Packet"]
```

---

## Lab Modules (`src/crypto-lab/`)

| Module | Responsibility |
| :--- | :--- |
| `src/crypto-lab/session.ts` | Key exchange / shared-session setup between simulated participants |
| `src/crypto-lab/packet.ts` | Structured encrypted packet framing, nonce tracking, and serialization |
| `src/crypto-lab/secureChat.ts` | Authenticated encryption and decryption workflow (`libsodium-wrappers-sumo`) |
| `src/crypto-lab/hashing.ts` | SHA-256 digest generation and integrity verification helpers |
| `src/crypto-lab/experiments.ts` | Pre-built MITM tampering, bit-flip, and verification experiments |

---

## Running the Cryptography Lab

```bash
git clone https://github.com/KunalxKumar/lan-saturn-lab-pbl.git
cd lan-saturn-lab-pbl

pip install -r requirements.txt
npm install

# Launch the interactive UI + backend
npm run dev

# Run automated cryptography lab tests (Vitest)
npm run test:crypto
```

For the full production peer-to-peer file-sharing and messaging application, see [**KunalxKumar/lan-saturn-2**](https://github.com/KunalxKumar/lan-saturn-2).

## License

Distributed under the [MIT License](LICENSE).
