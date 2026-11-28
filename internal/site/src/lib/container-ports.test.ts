import { expect, test } from "bun:test"
import { portLinks, reachableHost } from "./container-ports"

test("reachableHost falls back to the page host for sockets and loopback", () => {
	expect(reachableHost("192.168.1.65", "hub.lan")).toBe("192.168.1.65")
	expect(reachableHost("/beszel_socket/beszel.sock", "hub.lan")).toBe("hub.lan")
	expect(reachableHost("localhost", "hub.lan")).toBe("hub.lan")
	expect(reachableHost("127.0.0.1", "hub.lan")).toBe("hub.lan")
	expect(reachableHost("", "hub.lan")).toBe("hub.lan")
})

test("portLinks links published ports like Portainer", () => {
	expect(portLinks("", "pi")).toEqual([])
	expect(portLinks(undefined, "pi")).toEqual([])
	expect(portLinks("80, 8191", "pi")).toEqual([
		{ label: "80", href: "http://pi:80/" },
		{ label: "8191", href: "http://pi:8191/" },
	])
	expect(portLinks("192.168.1.65:3010", "pi")).toEqual([
		{ label: "192.168.1.65:3010", href: "http://192.168.1.65:3010/" },
	])
	expect(portLinks("127.0.0.1:9000", "pi")).toEqual([{ label: "127.0.0.1:9000" }])
	expect(portLinks("8080", "fd00::1")).toEqual([{ label: "8080", href: "http://[fd00::1]:8080/" }])
})
