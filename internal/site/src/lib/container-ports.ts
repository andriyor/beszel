export interface PortLink {
	label: string
	href?: string
}

const isLoopback = (host: string) => host === "localhost" || host.startsWith("127.") || host === "::1"

/** Host the browser can reach a system's published ports on: the system host,
 * unless it is a unix socket or loopback (hub and agent on one machine), then the hub's own host. */
export function reachableHost(systemHost: string | undefined, pageHost: string): string {
	if (!systemHost || systemHost.startsWith("/") || isLoopback(systemHost)) return pageHost
	return systemHost
}

/** Split the agent's ports string ("80, 127.0.0.1:9000") into entries, each linked like Portainer's
 * published ports: http://<host>:<port>. Ports bound to a specific IP use that IP; loopback-only get no link. */
export function portLinks(ports: string | undefined, host: string): PortLink[] {
	if (!ports) return []
	return ports.split(", ").map((label) => {
		const i = label.lastIndexOf(":")
		const ip = i === -1 ? "" : label.slice(0, i)
		const port = label.slice(i + 1)
		if (isLoopback(ip)) return { label }
		const h = ip || host
		return { label, href: `http://${h.includes(":") ? `[${h}]` : h}:${port}/` }
	})
}
