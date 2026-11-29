import { useState, useEffect } from 'react';

export interface LiveCryptoTrace {
    id: string;
    direction: 'outbound' | 'inbound';
    sender: string;
    recipient: string;
    plaintext: string;
    plaintextBytesHex: string;
    passphraseConfigured: boolean;
    encryptionVersion: string;
    salt: string;
    nonce: string;
    ciphertext: string;
    deliveryStatus: 'sending' | 'delivered' | 'received' | 'failed';
    authStatus: 'verified' | 'failed' | 'unencrypted';
    error?: string;
    timestamp: string;
}

export function toUtf8HexPreview(text: string, maxBytes = 24): string {
    const bytes = new TextEncoder().encode(text || '');
    const hex = Array.from(bytes.slice(0, maxBytes), (b) => b.toString(16).padStart(2, '0')).join(' ');
    return bytes.length > maxBytes ? `${hex} ... (${bytes.length}B)` : `${hex} (${bytes.length}B)`;
}

export default function useChatMessages({
    socket,
    encryption,
    activeChannel,
    currentUsername,
    activeView,
    activeDmUser,
    onCryptoTrace
}: any) {
    const [messages, setMessages] = useState([]);

    const {
        encryptionPassphrase,
        cryptoReady,
        encryptText
    } = encryption || {};

    // Persist messages
    useEffect(() => {
        const savedMessages = messages.map(({ decryptedUrl, decryptedFilename, ...item }) => {
            if (item.isEncrypted) {
                return { ...item, content: '[Encrypted message - enter passphrase to view]' };
            }
            return item;
        });
        localStorage.setItem('lanSaturn_messages', JSON.stringify(savedMessages));
    }, [messages]);

    const addMessage = (message) => {
        setMessages(prev => {
            if (message?.id && prev.some((m) => m.id === message.id)) {
                return prev.map((m) => (m.id === message.id ? { ...m, ...message } : m));
            }
            return [...prev, message].slice(-100);
        });
    };

    const updateMessageStatus = (id: string, patch: Record<string, any>) => {
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
    };

    const sendReaction = (messageId, emoji) => {
        if (!socket) return;
        socket.emit('add_reaction', {
            messageId,
            emoji,
            username: currentUsername
        });

        setMessages(prev => prev.map(msg => {
            if (msg.id === messageId) {
                const reactions = { ...(msg.reactions || {}) };
                const usersList = reactions[emoji] || [];
                if (usersList.includes(currentUsername)) {
                    reactions[emoji] = usersList.filter(u => u !== currentUsername);
                    if (reactions[emoji].length === 0) {
                        delete reactions[emoji];
                    }
                } else {
                    reactions[emoji] = [...usersList, currentUsername];
                }
                return { ...msg, reactions };
            }
            return msg;
        }));
    };

    const clearHistory = () => {
        const confirmed = window.confirm('Clear all saved chat history on this device?');
        if (!confirmed) return;

        messages.forEach(message => {
            if (message.decryptedUrl) {
                URL.revokeObjectURL(message.decryptedUrl);
            }
        });

        setMessages([]);
        localStorage.removeItem('lanSaturn_messages');
        return true;
    };

    const emitWithAck = (event: string, payload: any, msgId: string, traceBase?: Omit<LiveCryptoTrace, 'deliveryStatus'>) => {
        if (!socket || !socket.connected) {
            updateMessageStatus(msgId, { deliveryStatus: 'failed' });
            onCryptoTrace?.(traceBase ? { ...traceBase, deliveryStatus: 'failed', error: 'Socket offline' } : null);
            return;
        }
        socket.timeout(8000).emit(event, payload, (err: any, ack: any) => {
            const ok = !err && Boolean(ack?.ok);
            updateMessageStatus(msgId, { deliveryStatus: ok ? 'delivered' : 'failed' });
            if (traceBase) {
                onCryptoTrace?.({
                    ...traceBase,
                    deliveryStatus: ok ? 'delivered' : 'failed',
                    error: ok ? undefined : (ack?.error || err?.message || 'No server ack')
                });
            }
        });
    };

    const sendMessage = async (message) => {
        const cleanMessage = message.trim();
        if (!cleanMessage || !currentUsername) return;

        if (!encryptionPassphrase) {
            addMessage({
                id: `note_${Date.now()}_${Math.random()}`,
                type: 'notification',
                content: 'Enter the shared E2EE passphrase before sending messages.',
                channel: activeChannel,
                timestamp: new Date().toISOString()
            });
            return;
        }

        if (!cryptoReady) {
            addMessage({
                id: `note_${Date.now()}_${Math.random()}`,
                type: 'notification',
                content: 'Encryption is still loading. Try again in a moment.',
                channel: activeChannel,
                timestamp: new Date().toISOString()
            });
            return;
        }

        let encryptedData = null;
        try {
            encryptedData = encryptText(cleanMessage, encryptionPassphrase);
        } catch (error) {
            console.error('Encryption failed:', error);
            addMessage({
                id: `note_${Date.now()}_${Math.random()}`,
                type: 'notification',
                content: 'Encryption failed. Check the shared passphrase and try again.',
                channel: activeChannel,
                timestamp: new Date().toISOString()
            });
            return;
        }

        const timestamp = new Date().toISOString();
        const isDm = activeView === 'dm' && Boolean(activeDmUser);
        const msgId = `${isDm ? 'dm' : 'msg'}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

        const traceBase: Omit<LiveCryptoTrace, 'deliveryStatus'> = {
            id: msgId,
            direction: 'outbound',
            sender: currentUsername,
            recipient: isDm ? `@${activeDmUser}` : `#${activeChannel}`,
            plaintext: cleanMessage,
            plaintextBytesHex: toUtf8HexPreview(cleanMessage),
            passphraseConfigured: true,
            encryptionVersion: encryptedData.encryptionVersion,
            salt: encryptedData.salt,
            nonce: encryptedData.nonce,
            ciphertext: encryptedData.data,
            authStatus: 'verified',
            timestamp
        };
        onCryptoTrace?.({ ...traceBase, deliveryStatus: 'sending' });

        if (isDm) {
            addMessage({
                id: msgId,
                type: 'private',
                username: currentUsername,
                content: cleanMessage,
                dmUser: activeDmUser,
                timestamp,
                isOwn: true,
                isPrivate: true,
                isEncrypted: true,
                encryptedPayload: encryptedData.data,
                encryptionVersion: encryptedData.encryptionVersion,
                salt: encryptedData.salt,
                nonce: encryptedData.nonce,
                deliveryStatus: 'sending',
                authStatus: 'verified'
            });

            emitWithAck('private_message', {
                clientId: msgId,
                dmUser: activeDmUser,
                to: activeDmUser,
                message: encryptedData.data,
                from: currentUsername,
                timestamp,
                encrypted: true,
                encryptionVersion: encryptedData.encryptionVersion,
                salt: encryptedData.salt,
                nonce: encryptedData.nonce
            }, msgId, traceBase);
            return;
        }

        addMessage({
            id: msgId,
            type: 'message',
            username: currentUsername,
            content: cleanMessage,
            channel: activeChannel,
            timestamp,
            isOwn: true,
            isEncrypted: true,
            encryptedPayload: encryptedData.data,
            encryptionVersion: encryptedData.encryptionVersion,
            salt: encryptedData.salt,
            nonce: encryptedData.nonce,
            deliveryStatus: 'sending',
            authStatus: 'verified'
        });

        emitWithAck('send_message', {
            clientId: msgId,
            username: currentUsername,
            message: encryptedData.data,
            channel: activeChannel,
            timestamp,
            encrypted: true,
            encryptionVersion: encryptedData.encryptionVersion,
            salt: encryptedData.salt,
            nonce: encryptedData.nonce
        }, msgId, traceBase);

        socket?.emit('typing_stop', { username: currentUsername });
    };

    return {
        messages,
        setMessages,
        addMessage,
        sendReaction,
        sendMessage,
        clearHistory
    };
}
