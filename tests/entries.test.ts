import { describe, expect, mock, test } from "bun:test";

// Host-provided width modules do not exist in a plain Bun test run; stub them.
const truncateToWidth = (text: string, width: number) => text.slice(0, width);
mock.module("@mariozechner/pi-tui", () => ({ truncateToWidth }));
mock.module("@oh-my-pi/pi-tui/text/width", () => ({ truncate: truncateToWidth }));

const { default: piEntry } = await import("../extensions/pi-tps.ts");
const { default: ompEntry } = await import("../extensions/omp.ts");

function fakePi() {
  const commands: string[] = [];
  const events: string[] = [];
  return {
    commands,
    events,
    registerCommand: (name: string) => commands.push(name),
    on: (event: string) => events.push(event),
  };
}

describe("host entries", () => {
  for (const [name, entry] of [["pi", piEntry], ["omp", ompEntry]] as const) {
    test(`${name} entry registers the pi-tps command and lifecycle events`, () => {
      const pi = fakePi();
      (entry as (pi: unknown) => void)(pi);
      expect(pi.commands).toContain("pi-tps");
      expect(pi.events).toContain("agent_start");
      expect(pi.events).toContain("message_end");
    });
  }
});
