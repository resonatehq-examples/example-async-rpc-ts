import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-i";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// dop() is the other branch of the fan-out workflow. Returns 1.
function* dop(_ctx: Context): Generator<any, number, any> {
  console.log("running function dop");
  return 1;
}

resonate.register("dop", dop);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
