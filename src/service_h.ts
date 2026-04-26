import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-h";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// rax() is one branch of the fan-out workflow. Returns 1.
function* rax(_ctx: Context): Generator<any, number, any> {
  console.log("running function rax");
  return 1;
}

resonate.register("rax", rax);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
