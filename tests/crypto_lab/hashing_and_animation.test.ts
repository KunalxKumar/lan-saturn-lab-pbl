import { describe, expect, it } from 'vitest';
import sodium from 'libsodium-wrappers-sumo';
import {
    ENCRYPTION_SEQUENCE_STEPS,
    countDifferentHexNibbles,
    sha256Hex,
} from '../../src/crypto-lab/hashing';
import { encryptText, decryptText } from '../../src/lib/crypto';

describe('SHA-256 Hashing Laboratory & 9-Stage Animation', () => {
    it('matches official NIST SHA-256 test vectors', async () => {
        expect(await sha256Hex('')).toBe(
            'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
        );
        expect(await sha256Hex('abc')).toBe(
            'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'
        );
        expect(
            await sha256Hex('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq')
        ).toBe('248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
    });

    it('demonstrates avalanche effect on a 1-character modification', async () => {
        const h1 = await sha256Hex('Transfer $100 to Bob');
        const h2 = await sha256Hex('Transfer $900 to Bob');
        expect(h1).not.toBe(h2);
        expect(countDifferentHexNibbles(h1, h2)).toBeGreaterThan(40);
    });

    it('defines all 9 educational encryption sequence stages with complete metadata', () => {
        expect(ENCRYPTION_SEQUENCE_STEPS).toHaveLength(9);
        for (const step of ENCRYPTION_SEQUENCE_STEPS) {
            expect(step.operation.length).toBeGreaterThan(0);
            expect(step.primitive.length).toBeGreaterThan(0);
            expect(step.why.length).toBeGreaterThan(0);
            expect(step.attackerView.length).toBeGreaterThan(0);
            expect(step.securityProperty.length).toBeGreaterThan(0);
        }
    });

    it('production XChaCha20-Poly1305 + Argon2id encrypts, rejects wrong key, and rejects tampering', async () => {
        await sodium.ready;
        const pass = 'shared-lan-passphrase';
        const s1 = encryptText('Hello Bob on LAN', pass);
        const s2 = encryptText('Hello Bob on LAN', pass);
        expect(s1.nonce).not.toBe(s2.nonce);
        expect(s1.data).not.toBe(s2.data);
        expect(decryptText(s1.data, pass, s1.salt, s1.nonce)).toBe('Hello Bob on LAN');

        expect(() => decryptText(s1.data, 'wrong-passphrase', s1.salt, s1.nonce)).toThrow();
        const bytes = sodium.from_base64(s1.data, sodium.base64_variants.ORIGINAL);
        bytes[0] ^= 0xff;
        const tampered = sodium.to_base64(bytes, sodium.base64_variants.ORIGINAL);
        expect(() => decryptText(tampered, pass, s1.salt, s1.nonce)).toThrow();
    });
});
