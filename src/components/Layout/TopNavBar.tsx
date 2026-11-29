import React, { useEffect, useRef, useState } from 'react';
import { Search, History, Bell, HelpCircle, PanelLeftClose, PanelLeftOpen, Wifi, RefreshCw } from 'lucide-react';
import appLogo from '../../../assets/icons/app-logo.svg';

export default function TopNavBar({
    searchQuery,
    setSearchQuery,
    currentUsername,
    connectionStatus,
    connectionError = '',
    serverUrl = '',
    onChangeServerUrl,
    sidebarOpen = true,
    onToggleSidebar,
    notificationsOpen = false,
    onToggleNotifications,
    notificationCount = 0
}: any) {
    const searchInputRef = useRef<HTMLInputElement | null>(null);
    const [connectOpen, setConnectOpen] = useState(false);
    const [manualHost, setManualHost] = useState(serverUrl || '');
    const [connectFeedback, setConnectFeedback] = useState('');
    const [peers, setPeers] = useState<any[]>([]);
    const [lanUrls, setLanUrls] = useState<string[]>([]);

    const loadDiscovery = async () => {
        const base = serverUrl ? serverUrl.replace(/\/+$/, '') : '';
        try {
            const [peersRes, infoRes] = await Promise.all([
                fetch(`${base}/api/peers`).then((r) => r.json()).catch(() => ({})),
                fetch(`${base}/lan-info`).then((r) => r.json()).catch(() => ({}))
            ]);
            setPeers(peersRes?.peers || []);
            setLanUrls(infoRes?.urls || []);
        } catch {
            // ignore discovery UI errors
        }
    };

    useEffect(() => {
        if (connectOpen) {
            void loadDiscovery();
        }
    }, [connectOpen]);

    const handleManualConnect = async (rawTarget: string) => {
        const trimmed = rawTarget.trim().replace(/\/+$/, '');
        if (!trimmed) {
            setConnectFeedback('');
            onChangeServerUrl?.('');
            setConnectOpen(false);
            return;
        }
        const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
        setConnectFeedback(`Checking ${normalized}/health...`);
        try {
            const res = await fetch(`${normalized}/health`, { signal: AbortSignal.timeout(4000) });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setConnectFeedback('Connected to LAN host.');
            onChangeServerUrl?.(normalized);
            setConnectOpen(false);
        } catch (err: any) {
            setConnectFeedback(`Could not reach ${normalized}: ${err?.message || 'Timeout / blocked by firewall'}`);
        }
    };

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <nav className="flex justify-between items-center px-4 w-full h-14 bg-[#000000] border-b border-[#1f1f1f] shrink-0 z-20 relative">
            <div className="flex items-center gap-2.5">
                {onToggleSidebar && (
                    <button
                        type="button"
                        onClick={onToggleSidebar}
                        className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all duration-200 active:scale-95 cursor-pointer"
                        title={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                        aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
                    >
                        <span className={`block transition-transform duration-200 ${sidebarOpen ? 'rotate-0' : 'rotate-180'}`}>
                            {sidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
                        </span>
                    </button>
                )}
                <img src={appLogo} alt="" className="w-7 h-7" />
                <span className="text-lg font-black text-[#dfe2eb] tracking-tight">LAN Saturn</span>
                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setConnectOpen((v) => !v)}
                        className={`text-[11px] px-2 py-0.5 rounded-full font-mono flex items-center gap-1.5 cursor-pointer border ${
                            connectionStatus === 'connected'
                                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                : connectionStatus === 'reconnecting' || connectionStatus === 'connecting'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                                : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                        }`}
                        title={connectionError || 'Click to view LAN URLs, peers, or connect manually by IP:port'}
                    >
                        <span className={`w-1.5 h-1.5 rounded-full ${connectionStatus === 'connected' ? 'bg-emerald-400' : connectionStatus === 'reconnecting' || connectionStatus === 'connecting' ? 'bg-amber-300 animate-pulse' : 'bg-rose-400'}`}></span>
                        <span>{connectionStatus === 'connected' ? 'Connected' : connectionStatus}</span>
                    </button>

                    {connectOpen && (
                        <div className="absolute left-0 top-9 w-80 p-3 rounded-xl bg-[#0a0a0c] border border-white/15 shadow-2xl z-50 text-xs font-mono space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-white font-bold flex items-center gap-1.5">
                                    <Wifi size={13} /> LAN Connection
                                </span>
                                <button type="button" onClick={() => void loadDiscovery()} className="text-zinc-400 hover:text-white p-1 cursor-pointer" title="Refresh peers">
                                    <RefreshCw size={12} />
                                </button>
                            </div>
                            <div className="text-[11px] text-zinc-400">
                                Endpoint: <span className="text-zinc-200">{serverUrl || (typeof window !== 'undefined' ? window.location.origin : '')}</span>
                            </div>
                            {connectionError && (
                                <div className="text-[11px] text-rose-400 bg-rose-500/10 border border-rose-500/20 p-2 rounded">
                                    {connectionError}
                                </div>
                            )}
                            {lanUrls.length > 0 && (
                                <div className="space-y-1">
                                    <div className="text-[10px] text-zinc-500 uppercase">Share URL for other devices</div>
                                    {lanUrls.map((u) => (
                                        <div key={u} className="text-[11px] text-emerald-400 bg-white/[0.03] px-2 py-1 rounded border border-white/10 select-all">
                                            {u}
                                        </div>
                                    ))}
                                </div>
                            )}
                            {peers.length > 0 && (
                                <div className="space-y-1">
                                    <div className="text-[10px] text-zinc-500 uppercase">Discovered Peers</div>
                                    {peers.map((p) => (
                                        <button
                                            key={p.device_id}
                                            type="button"
                                            onClick={() => void handleManualConnect(`http://${p.ip}:${p.port}`)}
                                            className="w-full text-left text-[11px] text-zinc-200 hover:bg-white/10 px-2 py-1 rounded border border-white/10 flex justify-between cursor-pointer"
                                        >
                                            <span>{p.name}</span>
                                            <span className="text-zinc-400">{p.ip}:{p.port}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    void handleManualConnect(manualHost);
                                }}
                                className="space-y-1.5 pt-1 border-t border-white/10"
                            >
                                <div className="text-[10px] text-zinc-500 uppercase">Manual Connect (IP:Port)</div>
                                <div className="flex gap-1.5">
                                    <input
                                        type="text"
                                        value={manualHost}
                                        onChange={(e) => setManualHost(e.target.value)}
                                        placeholder="192.168.1.11:5000"
                                        className="flex-1 bg-black border border-white/15 rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-white"
                                    />
                                    <button type="submit" className="px-2.5 py-1 bg-white text-black rounded text-[11px] font-bold cursor-pointer">
                                        Connect
                                    </button>
                                </div>
                                {serverUrl && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setManualHost('');
                                            onChangeServerUrl?.('');
                                            setConnectOpen(false);
                                        }}
                                        className="text-[10px] text-zinc-400 hover:text-white underline cursor-pointer"
                                    >
                                        Reset to current origin
                                    </button>
                                )}
                                {connectFeedback && (
                                    <div className="text-[10px] text-amber-300">{connectFeedback}</div>
                                )}
                            </form>
                        </div>
                    )}
                </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-sm mx-6">
                <div className="relative w-full group">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        ref={searchInputRef}
                        className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-md py-1.5 pl-9 pr-14 text-xs text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:border-white/35 focus:ring-1 focus:ring-white/20 transition-all"
                        placeholder="Search across channels..."
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-neutral-400 bg-black/80 border border-white/10 px-1.5 py-0.5 rounded">
                        Ctrl+K
                    </kbd>
                </div>
            </div>

            <div className="flex items-center gap-1.5">
                <button className="text-neutral-400 hover:text-white hover:bg-white/10 transition-colors p-1.5 rounded-full flex items-center justify-center" title="History">
                    <History size={17} />
                </button>
                <button
                    type="button"
                    onClick={onToggleNotifications}
                    className={`p-1.5 rounded-full flex items-center justify-center relative transition-all duration-200 active:scale-90 cursor-pointer ${
                        notificationsOpen
                            ? 'bg-white text-black'
                            : 'text-neutral-400 hover:text-white hover:bg-white/10'
                    }`}
                    title="Notifications"
                    aria-label="Toggle Notifications"
                >
                    <Bell size={17} className={`transition-transform duration-300 ${notificationsOpen ? 'rotate-12 scale-110' : 'hover:rotate-12'}`} />
                    {notificationCount > 0 && (
                        <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    )}
                </button>
                <button className="text-neutral-400 hover:text-white hover:bg-white/10 transition-colors p-1.5 rounded-full flex items-center justify-center hidden sm:flex" title="Help">
                    <HelpCircle size={17} />
                </button>
                <div className="h-5 w-px bg-white/10 mx-1 hidden sm:block"></div>
                <div className="ml-1 w-7 h-7 rounded-full border border-white/15 bg-white/10 backdrop-blur-md text-white font-bold flex items-center justify-center text-xs">
                    {currentUsername ? currentUsername.charAt(0).toUpperCase() : 'A'}
                </div>
            </div>
        </nav>
    );
}
