import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-c";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// baz() is the leaf of the await-chain. It returns 1.
function* baz(_ctx: Context): Generator<any, number, any> {
  console.log("running function baz");
  return 1;
}

resonate.register("baz", baz);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
