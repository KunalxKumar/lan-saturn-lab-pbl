import ipaddress
import os
import socket
from typing import List
from app.constants import PORT, PUBLIC_HOST


def get_primary_lan_ip() -> str:
    """Detect the primary outbound LAN IPv4 address without hardcoding 0.0.0.0."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("10.255.255.255", 1))
        ip = sock.getsockname()[0]
        return ip if not ip.startswith("127.") else ""
    except Exception:
        return ""
    finally:
        sock.close()


def get_lan_ips() -> List[str]:
    """Return reachable local IPv4 addresses, prioritizing the primary routed NIC."""
    ips: List[str] = []
    if PUBLIC_HOST and PUBLIC_HOST not in ("0.0.0.0", "127.0.0.1", "localhost"):
        ips.append(PUBLIC_HOST)

    primary = get_primary_lan_ip()
    if primary and primary not in ips:
        ips.append(primary)

    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip_addr = info[4][0]
            try:
                parsed = ipaddress.ip_address(ip_addr)
                if parsed.is_loopback or parsed.is_unspecified:
                    continue
            except ValueError:
                continue
            if ip_addr not in ips:
                ips.append(ip_addr)
    except socket.gaierror:
        pass

    return ips


def get_lan_urls(port: int = PORT) -> List[str]:
    """Return client-connectable HTTP URLs for every reachable LAN interface."""
    return [f"http://{ip}:{port}" for ip in get_lan_ips()]


def get_allowed_origins(port: int = PORT) -> List[str]:
    """Build explicit trusted LAN origins (avoids wildcard CORS)."""
    origins = [
        f"http://localhost:{port}",
        f"http://127.0.0.1:{port}",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]
    for ip in get_lan_ips():
        for p in (port, 5173):
            origin = f"http://{ip}:{p}"
            if origin not in origins:
                origins.append(origin)

    extra = os.environ.get("LAN_SATURN_ALLOWED_ORIGINS", "")
    for item in extra.split(","):
        cleaned = item.strip().rstrip("/")
        if cleaned and cleaned not in origins:
            origins.append(cleaned)
    return origins
