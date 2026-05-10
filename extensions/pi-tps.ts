import { truncateToWidth } from "@mariozechner/pi-tui";
import tpsCore from "./tps-core.ts";

export default function (pi: Parameters<typeof tpsCore>[0]) {
  return tpsCore(pi, { truncateToWidth });
}
