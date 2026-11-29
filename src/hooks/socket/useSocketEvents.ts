import { useEffect, useRef } from 'react';
import { toUtf8HexPreview } from '../chat/useChatMessages';

export default function useSocketEvents({
    socket,
    encryption,
    addMessage,
    setMessages,
    setTypingUser,
    setIsTyping,
    setAnnouncements,
    setPolls,
    setChannelTasks,
    setJoiningChannel,
    activeChannel,
    activeView,
    currentUsername,
    channelPasswords,
    onCryptoTrace
}: any) {
    const callbacksRef = useRef({
        encryption,
        addMessage,
        setMessages,
        setTypingUser,
        setIsTyping,
        setAnnouncements,
        setPolls,
        setChannelTasks,
        setJoiningChannel,
        currentUsername,
        onCryptoTrace
    });

    useEffect(() => {
        callbacksRef.current = {
            encryption,
            addMessage,
            setMessages,
            setTypingUser,
            setIsTyping,
            setAnnouncements,
            setPolls,
            setChannelTasks,
            setJoiningChannel,
            currentUsername,
            onCryptoTrace
        };
    });

    const typingTimeoutRef = useRef(null);

    const decryptIncoming = (data: any) => {
        const { encryption } = callbacksRef.current;
        const currentPassphrase = encryption?.encryptionPassphrase;
        const decryptText = encryption?.decryptText;

        if (!data.encrypted) {
            return { content: data.message, authStatus: 'unencrypted' as const };
        }
        if (currentPassphrase && decryptText) {
            try {
                const plaintext = decryptText(data.message, currentPassphrase, data.salt, data.nonce);
                return { content: plaintext, authStatus: 'verified' as const };
            } catch (error) {
                console.error('Message decryption failed:', error);
                return {
                    content: '[Decryption failed - wrong passphrase or damaged message]',
                    authStatus: 'failed' as const,
                    error: 'Authentication tag or passphrase verification failed'
                };
            }
        }
        return {
            content: '[Encrypted message - enter passphrase to view]',
            authStatus: 'failed' as const,
            error: 'No passphrase entered'
        };
    };

    const normalizeMessage = (data: any, fallbackChannel = 'general') => {
        const { currentUsername: me } = callbacksRef.current;
        const sender = data.from || data.username || 'Anonymous';
        const isFile = data.type === 'file';
        const isPrivate = data.type === 'private';
        const decrypted = isFile ? { content: data.filename || data.message, authStatus: 'unencrypted' as const } : decryptIncoming(data);
        const encVer = data.encryptionVersion || data.encryption_version || '';
        const fileUrl = data.fileUrl || data.file_url;
        const originalType = data.originalType || data.original_type;
        const originalSize = data.originalSize ?? data.original_size;

        return {
            normalized: {
                id: data.id || `${isFile ? 'file' : isPrivate ? 'dm' : 'msg'}_${Date.now()}_${Math.random()}`,
                type: isFile ? 'file' : isPrivate ? 'private' : 'message',
                username: sender,
                content: decrypted.content,
                filename: data.filename || data.message,
                fileUrl,
                originalType,
                originalSize,
                encryptedFile: Boolean(data.encryptedFile || (isFile && data.encrypted)),
                channel: data.channel || fallbackChannel,
                dmUser: isPrivate ? (sender === me ? (data.dmUser || data.dm_user || data.to) : sender) : undefined,
                timestamp: data.timestamp,
                isOwn: sender === me,
                isPrivate,
                isEncrypted: Boolean(data.encrypted),
                encryptedPayload: data.encrypted ? data.message : undefined,
                encryptionVersion: encVer,
                salt: data.salt || '',
                nonce: data.nonce || '',
                authStatus: decrypted.authStatus,
                reactions: {}
            },
            decrypted,
            encVer
        };
    };

    useEffect(() => {
        if (!socket) return;

        const onReceiveMessage = (data) => {
            const { addMessage, onCryptoTrace } = callbacksRef.current;
            const { normalized, decrypted, encVer } = normalizeMessage(data);
            addMessage(normalized);

            if (normalized.isEncrypted) {
                onCryptoTrace?.({
                    id: normalized.id,
                    direction: 'inbound',
                    sender: normalized.username,
                    recipient: `#${normalized.channel}`,
                    plaintext: decrypted.authStatus === 'verified' ? decrypted.content : '[Verification failed]',
                    plaintextBytesHex: decrypted.authStatus === 'verified' ? toUtf8HexPreview(decrypted.content) : '(rejected before plaintext release)',
                    passphraseConfigured: true,
                    encryptionVersion: encVer || 'sodium-xchacha20poly1305-v1',
                    salt: normalized.salt,
                    nonce: normalized.nonce,
                    ciphertext: data.message,
                    deliveryStatus: 'received',
                    authStatus: decrypted.authStatus,
                    error: (decrypted as any).error,
                    timestamp: normalized.timestamp
                });
            }
        };

        const onFileShared = (data) => {
            const { normalized } = normalizeMessage({ ...data, type: 'file' });
            callbacksRef.current.addMessage(normalized);
        };

        const onPrivateMessage = (data) => {
            const { normalized, decrypted, encVer } = normalizeMessage({ ...data, type: 'private' });
            callbacksRef.current.addMessage(normalized);

            if (normalized.isEncrypted) {
                callbacksRef.current.onCryptoTrace?.({
                    id: normalized.id,
                    direction: 'inbound',
                    sender: normalized.username,
                    recipient: `@${callbacksRef.current.currentUsername}`,
                    plaintext: decrypted.authStatus === 'verified' ? decrypted.content : '[Verification failed]',
                    plaintextBytesHex: decrypted.authStatus === 'verified' ? toUtf8HexPreview(decrypted.content) : '(rejected before plaintext release)',
                    passphraseConfigured: true,
                    encryptionVersion: encVer || 'sodium-xchacha20poly1305-v1',
                    salt: normalized.salt,
                    nonce: normalized.nonce,
                    ciphertext: data.message,
                    deliveryStatus: 'received',
                    authStatus: decrypted.authStatus,
                    error: (decrypted as any).error,
                    timestamp: normalized.timestamp
                });
            }
        };

        const onUserTyping = (data) => {
            const { setTypingUser, setIsTyping } = callbacksRef.current;
            setTypingUser(data.username);
            setIsTyping(true);
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
            typingTimeoutRef.current = setTimeout(() => {
                setIsTyping(false);
            }, 3000);
        };

        const onUserStoppedTyping = () => {
            const { setIsTyping } = callbacksRef.current;
            setIsTyping(false);
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
        };

        const onReactionAdded = (data) => {
            callbacksRef.current.setMessages(prev => prev.map(msg => {
                if (msg.id === data.messageId) {
                    const reactions = { ...(msg.reactions || {}) };
                    const usersList = reactions[data.emoji] || [];
                    if (usersList.includes(data.username)) {
                        reactions[data.emoji] = usersList.filter(u => u !== data.username);
                        if (reactions[data.emoji].length === 0) {
                            delete reactions[data.emoji];
                        }
                    } else {
                        reactions[data.emoji] = [...usersList, data.username];
                    }
                    return { ...msg, reactions };
                }
                return msg;
            }));
        };

        const onAnnouncement = (data) => {
            callbacksRef.current.setAnnouncements(prev => [data, ...prev].slice(0, 10));
        };
        const onAnnouncementsList = (data) => {
            callbacksRef.current.setAnnouncements(data.announcements || []);
        };

        const onPollCreated = (poll) => {
            callbacksRef.current.setPolls(prev => [...prev, poll]);
        };
        const onPollUpdated = (updated) => {
            callbacksRef.current.setPolls(prev => prev.map(p => p.id === updated.id ? updated : p));
        };
        const onPollsList = (data) => {
            callbacksRef.current.setPolls(data.polls || []);
        };

        const onTaskCreated = (data) => {
            callbacksRef.current.setChannelTasks(prev => [...prev, data.task]);
        };
        const onTaskUpdated = (data) => {
            callbacksRef.current.setChannelTasks(prev => prev.map(t => t.id === data.task.id ? data.task : t));
        };
        const onTaskDeleted = (data) => {
            callbacksRef.current.setChannelTasks(prev => prev.filter(t => t.id !== data.taskId));
        };
        const onTasksList = (data) => {
            callbacksRef.current.setChannelTasks(data.tasks || []);
        };

        const onPasswordRequired = (data) => {
            callbacksRef.current.setJoiningChannel(data.channel);
        };
        const onSecurityError = (data) => {
            callbacksRef.current.addMessage({
                id: `sec_${Date.now()}_${Math.random()}`,
                type: 'notification',
                content: `Security Check: ${data.message}`,
                channel: activeChannel,
                timestamp: new Date().toISOString()
            });
        };

        const onMessagesHistory = (data) => {
            const { setMessages } = callbacksRef.current;
            const historyMessages = (data.messages || []).map((msg) => normalizeMessage(msg, data.channel || 'general').normalized);

            if (historyMessages.length > 0) {
                setMessages((prev) => {
                    const seen = new Set(prev.map((m) => m.id));
                    const merged = [...prev];
                    for (const item of historyMessages) {
                        if (!seen.has(item.id)) {
                            merged.push(item);
                            seen.add(item.id);
                        }
                    }
                    return merged.slice(-100);
                });
            }
        };

        socket.on('receive_message', onReceiveMessage);
        socket.on('file_shared', onFileShared);
        socket.on('private_message', onPrivateMessage);
        socket.on('user_typing', onUserTyping);
        socket.on('user_stopped_typing', onUserStoppedTyping);
        socket.on('reaction_added', onReactionAdded);
        socket.on('announcement', onAnnouncement);
        socket.on('announcements_list', onAnnouncementsList);
        socket.on('poll_created', onPollCreated);
        socket.on('poll_updated', onPollUpdated);
        socket.on('polls_list', onPollsList);
        socket.on('task_created', onTaskCreated);
        socket.on('task_updated', onTaskUpdated);
        socket.on('task_deleted', onTaskDeleted);
        socket.on('tasks_list', onTasksList);
        socket.on('password_required', onPasswordRequired);
        socket.on('security_error', onSecurityError);
        socket.on('messages_history', onMessagesHistory);

        socket.emit('get_announcements');

        return () => {
            socket.off('receive_message', onReceiveMessage);
            socket.off('file_shared', onFileShared);
            socket.off('private_message', onPrivateMessage);
            socket.off('user_typing', onUserTyping);
            socket.off('user_stopped_typing', onUserStoppedTyping);
            socket.off('reaction_added', onReactionAdded);
            socket.off('announcement', onAnnouncement);
            socket.off('announcements_list', onAnnouncementsList);
            socket.off('poll_created', onPollCreated);
            socket.off('poll_updated', onPollUpdated);
            socket.off('polls_list', onPollsList);
            socket.off('task_created', onTaskCreated);
            socket.off('task_updated', onTaskUpdated);
            socket.off('task_deleted', onTaskDeleted);
            socket.off('tasks_list', onTasksList);
            socket.off('password_required', onPasswordRequired);
            socket.off('security_error', onSecurityError);
            socket.off('messages_history', onMessagesHistory);
        };
    }, [socket]);

    // Channel switching
    useEffect(() => {
        if (activeView === 'server' && socket) {
            socket.emit('join_channel', {
                channel: activeChannel,
                username: currentUsername,
                password: channelPasswords[activeChannel] || ''
            });
            socket.emit('get_polls', { channel: activeChannel });
            socket.emit('get_tasks', { channel: activeChannel });
        }
    }, [socket, activeChannel, activeView, currentUsername, channelPasswords]);
}
