# Graph Report - lan-saturn-2  (2026-11-29)

## Corpus Check
- 173 files · ~84,331 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1649 nodes · 5640 edges · 96 communities (64 shown, 17 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 824 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Client Frontend Runtime 0
- Client Frontend Runtime 1
- Socket Session Auth & Message Routing
- Module Cluster 3
- Client Frontend Runtime 4
- Module Cluster 5
- Module Cluster 6
- Core React App Layout & Navigation
- Module Cluster 8
- SQLite Database Repositories & Models
- Crypto Attack Lab & Benchmarks
- SQLite Database Repositories & Models
- Module Cluster 12
- Module Cluster 13
- Crypto Lab UI & Interception Panels
- Models.Py Message Transferitem
- Module Cluster 16
- Module Cluster 17
- Module Cluster 18
- Securechat.Ts Aeskeyset Aeskeystore
- Module Cluster 20
- SQLite Database Repositories & Models
- Discovery.Py Purge Peers
- Dom.Iterable Es2020 Tsconfig.Json
- Main.Py Route Bluetooth_Service.Py
- Autoprefixer Concurrently Devdependencie
- Announcement Announcements.Py Announceme
- Dompurify @Hugeicons/Core-Free-Icons Lib
- Module Cluster 28
- Module Cluster 29
- Module Cluster 30
- Crypto Lab UI & Interception Panels
- Components.Json Aliases Components
- Extensions.Py Test_Security_Regressions.
- Module Cluster 34
- Build Explicit Trusted
- Module Cluster 36
- Server_Manager.Py Servermanagerapp
- Core React App Layout & Navigation
- Appbackground.Tsx Appbackgroundprops Gri
- Module Cluster 41
- Encryptionsequenceplayer.Tsx Useencrypti
- Module Cluster 43
- Crypto Lab UI & Interception Panels
- Crypto Attack Lab & Benchmarks
- Module Cluster 46
- Module Cluster 47
- Crypto Attack Lab & Benchmarks
- Launcher.Py
- Hashinglab.Tsx Hashing.Ts Animationstepm
- Module Cluster 51
- Messagebubble.Tsx Messagelist.Tsx System
- Clipboardsync.Tsx Clipboard.Ts
- Smartsearch.Tsx
- Package.Json Description Main
- Scripts Build Start
- Onlineusers.Tsx Rightpanel.Tsx Tasks.Tsx
- Swipetoast.Jsx Burn Ease_Out
- Module Cluster 60
- Messagecomposer.Tsx Voicepill.Tsx Voicep
- Chunkedupload.Ts Chunkeduploadoptions Ch
- Module Cluster 63
- Module Cluster 65
- Module Cluster 66
- Module Cluster 67
- Ambientcryptocanvas.Tsx Nodepoint
- Index.Tsx Container Root
- Test_Relay_Isolation.Py Verify That
- Module Cluster 71
- Module Cluster 72
- Module Cluster 73
- Module Cluster 74
- Module Cluster 75
- Module Cluster 76
- Module Cluster 77
- Framer-Motion Framer-Motion
- @Hugeicons/React @Hugeicons/React
- Socket.Io-Client Socket.Io-Client
- @Types/Dompurify @Types/Dompurify
- Zustand Zustand
- Servers.Ts Servers

## God Nodes (most connected - your core abstractions)
1. `push()` - 184 edges
2. `r()` - 121 edges
3. `q()` - 119 edges
4. `t()` - 100 edges
5. `n()` - 100 edges
6. `a()` - 99 edges
7. `o()` - 77 edges
8. `i()` - 76 edges
9. `s()` - 74 edges
10. `e()` - 72 edges

## Surprising Connections (you probably didn't know these)
- `test_secret_key_generation()` --uses--> `Config`  [INFERRED]
  tests/test_file_security.py → app/config.py
- `test_server_derives_message_sender_from_session()` --calls--> `ChatRepository`  [EXTRACTED]
  tests/test_security_regressions.py → app/repositories/chat_repo.py
- `test_remote_socket_cannot_approve_itself()` --calls--> `SecurityRepository`  [EXTRACTED]
  tests/test_security_regressions.py → app/repositories/security_repo.py
- `test_approve_peer_trust()` --calls--> `create_session()`  [EXTRACTED]
  tests/test_peer_handshake.py → app/services/auth.py
- `app()` --calls--> `create_app()`  [EXTRACTED]
  tests/conftest.py → app/__init__.py

## Import Cycles
- None detected.

## Communities (96 total, 17 thin omitted)

### Community 0 - "Client Frontend Runtime 0"
Cohesion: 0.05
Nodes (211): A(), i(), addValue(), Ae(), Ai(), Al(), At(), attachTimeline() (+203 more)

### Community 1 - "Client Frontend Runtime 1"
Cohesion: 0.02
Nodes (24): addPause(), co(), createHTML(), createScriptURL(), endPanSession(), getDefaultValue(), getGeneratorVelocity(), getStaticValue() (+16 more)

### Community 2 - "Socket Session Auth & Message Routing"
Cohesion: 0.11
Nodes (51): SendMessageSchema, add_channel_membership(), bind_socket_session(), _get_remote_addr(), get_session_username(), get_socket_session(), _get_user_agent(), has_channel_access() (+43 more)

### Community 3 - "Module Cluster 3"
Cohesion: 0.06
Nodes (50): abort(), ack(), addEventListeners(), _addToQueue(), _cleanup(), close(), _create(), createSocket() (+42 more)

### Community 4 - "Client Frontend Runtime 4"
Cohesion: 0.05
Nodes (48): ag(), bh(), clear(), clearListeners(), createPanHandlers(), dg(), eg(), Fg() (+40 more)

### Community 5 - "Module Cluster 5"
Cohesion: 0.09
Nodes (46): aa(), ao(), au(), Bt(), bu(), Da(), Dl(), Do() (+38 more)

### Community 6 - "Module Cluster 6"
Cohesion: 0.09
Nodes (46): ab(), ax(), bb(), bx(), cy(), db(), dx(), eb() (+38 more)

### Community 7 - "Core React App Layout & Navigation"
Cohesion: 0.08
Nodes (26): App(), AnnouncementBanner(), Calendar(), ChatHeader(), FileBrowser(), GlobalSidebar(), TopNavBar(), JoinChannelModal() (+18 more)

### Community 8 - "Module Cluster 8"
Cohesion: 0.06
Nodes (39): bi(), Bp(), commitStyles(), constructor(), dirty(), elapsed(), end(), fh() (+31 more)

### Community 9 - "SQLite Database Repositories & Models"
Cohesion: 0.11
Nodes (22): Poll, add_event(), delete_event(), get_channel_events(), Any, get_connection(), init_db(), set_db_path() (+14 more)

### Community 10 - "Crypto Attack Lab & Benchmarks"
Cohesion: 0.13
Nodes (33): percentile(), runEducationalAesCbcComparison(), runPerformanceBenchmarks(), runReplayExperiment(), runTamperingExperiment(), runWrongKeyExperiment(), tamperPacketByte(), AEAD_ALGORITHM (+25 more)

### Community 11 - "SQLite Database Repositories & Models"
Cohesion: 0.10
Nodes (26): Config, register_error_handlers(), create_app(), delete_note(), _get_channel_dir(), get_note_content(), list_notes(), save_note() (+18 more)

### Community 12 - "Module Cluster 12"
Cohesion: 0.08
Nodes (36): active(), build(), Cl(), cross(), currentRepeat(), duration(), flush(), fw() (+28 more)

### Community 13 - "Module Cluster 13"
Cohesion: 0.07
Nodes (35): add(), addChild(), addDependent(), adopt(), cm(), componentDidMount(), componentDidUpdate(), componentWillUnmount() (+27 more)

### Community 14 - "Crypto Lab UI & Interception Panels"
Cohesion: 0.11
Nodes (26): SentMessageLog, BobInboxEntry, LabToast, CapturedWireEvent, EveDashboard(), EveDashboardProps, PacketInspector(), PacketInspectorProps (+18 more)

### Community 15 - "Models.Py Message Transferitem"
Cohesion: 0.16
Nodes (22): Message, TransferItem, ChatRepository, get_transfer_history(), route, serve_file(), upload_chunk(), upload_file() (+14 more)

### Community 16 - "Module Cluster 16"
Cohesion: 0.09
Nodes (30): An(), Ar(), Cr(), Dr(), dt(), Er(), fences(), fr() (+22 more)

### Community 17 - "Module Cluster 17"
Cohesion: 0.07
Nodes (30): af(), cd(), cf(), connect(), Df(), Dm(), dp(), ef() (+22 more)

### Community 18 - "Module Cluster 18"
Cohesion: 0.08
Nodes (30): bd(), blockTokens(), catch(), ei(), ey(), g(), gd(), Go() (+22 more)

### Community 19 - "Securechat.Ts Aeskeyset Aeskeystore"
Cohesion: 0.13
Nodes (27): AesKeySet, aesKeyStore, buildAad(), CBC_IV_BYTES, cloneSecureSession(), computeSafetyNumber(), decoder, DecryptOptions (+19 more)

### Community 20 - "Module Cluster 20"
Cohesion: 0.09
Nodes (26): Bn(), call(), _clearAcks(), escape(), gn(), h(), hn(), kv() (+18 more)

### Community 21 - "SQLite Database Repositories & Models"
Cohesion: 0.19
Nodes (20): Task, add_task(), delete_task(), get_channel_tasks(), get_task(), toggle_task(), BroadcastAnnouncementSchema, CreatePollSchema (+12 more)

### Community 22 - "Discovery.Py Purge Peers"
Cohesion: 0.13
Nodes (22): _broadcast_loop(), _broadcast_targets(), cleanup_stale_peers(), get_device_id(), _get_local_ip(), get_servers(), _listen_loop(), parse_discovery_packet() (+14 more)

### Community 23 - "Dom.Iterable Es2020 Tsconfig.Json"
Cohesion: 0.08
Nodes (23): DOM, DOM.Iterable, ES2020, src, compilerOptions, allowImportingTsExtensions, isolatedModules, jsx (+15 more)

### Community 24 - "Main.Py Route Bluetooth_Service.Py"
Cohesion: 0.14
Nodes (21): api_discover(), api_session(), health(), index(), lan_info(), route, static_files(), set_session_cookie() (+13 more)

### Community 25 - "Autoprefixer Concurrently Devdependencie"
Cohesion: 0.09
Nodes (23): autoprefixer, concurrently, devDependencies, autoprefixer, concurrently, postcss, tailwindcss, @tauri-apps/cli (+15 more)

### Community 26 - "Announcement Announcements.Py Announceme"
Cohesion: 0.15
Nodes (12): Announcement, Any, require_socket_admin(), AnnouncementRepository, handle_broadcast_announcement(), handle_get_announcements(), on, handle_generate_invite() (+4 more)

### Community 27 - "Dompurify @Hugeicons/Core-Free-Icons Lib"
Cohesion: 0.10
Nodes (21): dompurify, @hugeicons/core-free-icons, libsodium-wrappers-sumo, lucide-react, marked, motion, dependencies, dompurify (+13 more)

### Community 28 - "Module Cluster 28"
Cohesion: 0.10
Nodes (20): ac(), _c(), cx(), ds(), fx(), gx(), ix(), jb() (+12 more)

### Community 29 - "Module Cluster 29"
Cohesion: 0.23
Nodes (20): addListeners(), Am(), Ff(), getAxisMotionValue(), getProps(), Hl(), jm(), km() (+12 more)

### Community 30 - "Module Cluster 30"
Cohesion: 0.18
Nodes (19): as(), Ea(), eo(), gs(), hs(), ia(), ja(), Li() (+11 more)

### Community 31 - "Crypto Lab UI & Interception Panels"
Cohesion: 0.19
Nodes (14): AlicePanel(), AlicePanelProps, BobPanel(), BobPanelProps, b64Snippet(), CryptoInspector(), CryptoInspectorProps, SessionSecurityHeaderProps (+6 more)

### Community 32 - "Components.Json Aliases Components"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, registries, @react-bits (+9 more)

### Community 33 - "Extensions.Py Test_Security_Regressions."
Cohesion: 0.17
Nodes (10): create_session(), _remote_client(), test_remote_client_cannot_configure_shared_directory(), test_remote_socket_cannot_approve_itself(), test_server_derives_message_sender_from_session(), test_spoofed_remote_addr_header_ignored_in_production(), test_untrusted_http_upload_is_rejected(), _client_with_ip() (+2 more)

### Community 34 - "Module Cluster 34"
Cohesion: 0.16
Nodes (17): checkbox(), Cn(), code(), codespan(), dn(), fn(), html(), image() (+9 more)

### Community 35 - "Build Explicit Trusted"
Cohesion: 0.12
Nodes (3): get_allowed_origins(), Build explicit trusted LAN origins (avoids wildcard CORS)., test_lan_config_no_wildcard_cors_and_health()

### Community 36 - "Module Cluster 36"
Cohesion: 0.22
Nodes (15): animation(), ca(), canReadNow(), cc(), dc(), fc(), ks(), lc() (+7 more)

### Community 39 - "Core React App Layout & Navigation"
Cohesion: 0.19
Nodes (9): ChannelList(), CHANNELS, Sidebar(), ToolList(), TOOLS, UserProfile(), DEFAULT_ITEMS, FALLOFF_CURVES (+1 more)

### Community 40 - "Appbackground.Tsx Appbackgroundprops Gri"
Cohesion: 0.21
Nodes (10): AppBackgroundProps, GridScan, clamp(), compile(), createTarget(), GridScan(), GridScanProps, link() (+2 more)

### Community 41 - "Module Cluster 41"
Cohesion: 0.17
Nodes (13): boundaries(), bs(), complete(), kc(), lo(), ls(), ns(), offsets() (+5 more)

### Community 42 - "Encryptionsequenceplayer.Tsx Useencrypti"
Cohesion: 0.47
Nodes (9): EncryptionSequencePlayer(), useEncryption(), decryptBytes(), decryptText(), deriveKey(), encryptBytes(), encryptText(), fromBase64() (+1 more)

### Community 43 - "Module Cluster 43"
Cohesion: 0.20
Nodes (11): Ba(), ed(), hu(), measure(), measureEndState(), measureInitialState(), measureInstanceViewportBox(), measureViewportBox() (+3 more)

### Community 44 - "Crypto Lab UI & Interception Panels"
Cohesion: 0.36
Nodes (11): CryptoLabPage(), nowTime(), runIdentityMitmExperiment(), createSecureSession(), buildHandshakeTranscript(), computeFingerprint(), createIdentity(), createSignedHandshake() (+3 more)

### Community 45 - "Crypto Attack Lab & Benchmarks"
Cohesion: 0.25
Nodes (9): SecurityResults(), SecurityResultsProps, clamp01(), MORPH, StatusMark(), TEXT, UI, BenchmarkRow (+1 more)

### Community 46 - "Module Cluster 46"
Cohesion: 0.31
Nodes (9): Dw(), Ew(), Iw(), jw(), Tw(), Uw(), ww(), Xw() (+1 more)

### Community 47 - "Module Cluster 47"
Cohesion: 0.25
Nodes (8): def(), En(), heading(), i(), lheading(), table(), tablecell(), tablerow()

### Community 48 - "Crypto Attack Lab & Benchmarks"
Cohesion: 0.36
Nodes (7): generate_test_payload(), main(), parse_size_str(), LAN Saturn Transfer Benchmark Harness Reproducible throughput, latency, and…, Generate a deterministic pseudo-random binary payload of exact size., Parse human readable size strings like 10MB, 100MB, 1GB into bytes., run_benchmark()

### Community 49 - "Launcher.Py"
Cohesion: 0.50
Nodes (7): get_lan_ip(), main(), on_copy_lan(), on_open_browser(), on_quit(), run_server(), wait_for_server()

### Community 50 - "Hashinglab.Tsx Hashing.Ts Animationstepm"
Cohesion: 0.50
Nodes (5): HashingLab(), AnimationStepMeta, countDifferentHexNibbles(), ENCRYPTION_SEQUENCE_STEPS, sha256Hex()

### Community 51 - "Module Cluster 51"
Cohesion: 0.33
Nodes (7): cs(), fs(), is(), os(), ss(), us(), zo()

### Community 52 - "Messagebubble.Tsx Messagelist.Tsx System"
Cohesion: 0.38
Nodes (3): MessageBubble(), MessageList(), SystemMessage()

### Community 53 - "Clipboardsync.Tsx Clipboard.Ts"
Cohesion: 0.67
Nodes (5): ClipboardSync(), isTauri(), readClipboardText(), watchClipboard(), writeClipboardText()

### Community 54 - "Smartsearch.Tsx"
Cohesion: 0.48
Nodes (5): formatTime(), highlightMatch(), matchMessage(), parseSearchQuery(), SmartSearch()

### Community 56 - "Package.Json Description Main"
Cohesion: 0.33
Nodes (5): description, main, name, type, version

### Community 57 - "Scripts Build Start"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, test:crypto

### Community 58 - "Onlineusers.Tsx Rightpanel.Tsx Tasks.Tsx"
Cohesion: 0.47
Nodes (3): OnlineUsers(), RightPanel(), Tasks()

### Community 59 - "Swipetoast.Jsx Burn Ease_Out"
Cohesion: 0.47
Nodes (5): BURN, EASE_OUT, rubberband(), SwipeToast(), velocityOf()

### Community 60 - "Module Cluster 60"
Cohesion: 0.40
Nodes (5): ad(), id(), nd(), od(), sd()

### Community 61 - "Messagecomposer.Tsx Voicepill.Tsx Voicep"
Cohesion: 0.50
Nodes (3): MessageComposer(), VoicePill(), VoicePillProps

### Community 62 - "Chunkedupload.Ts Chunkeduploadoptions Ch"
Cohesion: 0.50
Nodes (4): ChunkedUploadOptions, ChunkedUploadResult, generateSafeFilename(), uploadFileInChunks()

### Community 63 - "Module Cluster 63"
Cohesion: 0.50
Nodes (4): Br(), Rr(), Ur(), zr()

### Community 65 - "Module Cluster 65"
Cohesion: 0.67
Nodes (3): Fm(), Im(), Lm()

### Community 66 - "Module Cluster 66"
Cohesion: 0.67
Nodes (3): fo(), Kt(), qT()

### Community 67 - "Module Cluster 67"
Cohesion: 0.67
Nodes (3): kn(), list(), listitem()

## Knowledge Gaps
- **122 isolated node(s):** `$schema`, `style`, `rsc`, `tsx`, `config` (+117 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 287 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Wa()` connect `Client Frontend Runtime 0` to `Client Frontend Runtime 1`, `Module Cluster 5`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **Why does `get_connection()` connect `SQLite Database Repositories & Models` to `Announcement Announcements.Py Announceme`, `SQLite Database Repositories & Models`, `Models.Py Message Transferitem`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Why does `push()` connect `Module Cluster 6` to `Client Frontend Runtime 0`, `Client Frontend Runtime 1`, `Module Cluster 3`, `Module Cluster 5`, `Module Cluster 8`, `Module Cluster 12`, `Module Cluster 13`, `Module Cluster 16`, `Module Cluster 18`, `Module Cluster 20`, `Module Cluster 28`, `Module Cluster 30`, `Module Cluster 34`, `Module Cluster 36`, `Module Cluster 41`, `Module Cluster 43`, `Module Cluster 47`, `Module Cluster 51`, `Module Cluster 63`, `Module Cluster 67`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Are the 39 inferred relationships involving `r()` (e.g. with `aw()` and `be()`) actually correct?**
  _`r()` has 39 INFERRED edges - model-reasoned connections that need verification._
- **Are the 45 inferred relationships involving `t()` (e.g. with `i()` and `Ar()`) actually correct?**
  _`t()` has 45 INFERRED edges - model-reasoned connections that need verification._
- **Are the 52 inferred relationships involving `n()` (e.g. with `aw()` and `blockquote()`) actually correct?**
  _`n()` has 52 INFERRED edges - model-reasoned connections that need verification._
- **What connects `$schema`, `style`, `rsc` to the rest of the system?**
  _122 weakly-connected nodes found - possible documentation gaps or missing edges._