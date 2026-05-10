import { truncate } from "@oh-my-pi/pi-tui/text/width";
import tpsCore from "./tps-core.ts";

export default function (pi: Parameters<typeof tpsCore>[0]) {
  return tpsCore(pi, { truncateToWidth: truncate });
}
