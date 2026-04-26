import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-f";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// cog() is the tail of the detached chain. It prints the value it received
// and returns. No one is waiting on this result.
function* cog(_ctx: Context, arg: number): Generator<any, void, any> {
  console.log("running function cog");
  console.log(arg);
}

resonate.register("cog", cog);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
