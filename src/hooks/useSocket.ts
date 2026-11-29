import { useEffect, useRef, useState } from 'react';
import io from 'socket.io-client';

/**
 * Custom hook for managing the Socket.IO connection with timeout,
 * reconnection state, and optional manual LAN server URL override.
 */
export default function useSocket(initialChannel, initialUsername, serverUrl = '') {
    const socketRef = useRef(null);
    const [socket, setSocket] = useState(null);
    const [connectionStatus, setConnectionStatus] = useState('connecting');
    const [connectionError, setConnectionError] = useState('');
    const [users, setUsers] = useState([]);

    const channelRef = useRef(initialChannel);
    const usernameRef = useRef(initialUsername);
    channelRef.current = initialChannel;
    usernameRef.current = initialUsername;

    useEffect(() => {
        setConnectionStatus('connecting');
        setConnectionError('');

        const target = serverUrl ? serverUrl.replace(/\/+$/, '') : undefined;
        const client = io(target, {
            transports: ['polling', 'websocket'],
            withCredentials: true,
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1000,
            reconnectionDelayMax: 5000,
            timeout: 10000
        });
        socketRef.current = client;
        setSocket(client);

        client.on('connect', () => {
            setConnectionStatus('connected');
            setConnectionError('');
            client.emit('join_channel', {
                channel: channelRef.current,
                username: usernameRef.current
            });
        });

        client.on('disconnect', (reason) => {
            setConnectionStatus('disconnected');
            if (reason && reason !== 'io client disconnect') {
                setConnectionError(`Disconnected (${reason}). Reconnecting...`);
            }
        });

        client.on('connect_error', (err) => {
            setConnectionStatus('error');
            setConnectionError(err?.message || 'Unable to reach LAN Saturn server');
        });

        client.io?.on('reconnect_attempt', () => {
            setConnectionStatus('reconnecting');
        });

        client.on('user_list', (data) => {
            setUsers(data?.users || []);
        });

        return () => {
            client.disconnect();
            setSocket(null);
        };
    }, [serverUrl]);

    return { socket, socketRef, connectionStatus, connectionError, users };
}
