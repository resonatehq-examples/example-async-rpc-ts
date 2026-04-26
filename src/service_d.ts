import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-d";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// qux() is the head of the detached chain. It detaches quz() on service-e
// and returns without waiting on the result.
function* qux(ctx: Context, arg: number): Generator<any, void, any> {
  console.log("running function qux");
  yield* ctx.detached(
    "quz",
    arg + 1,
    ctx.options({ target: "poll://any@service-e" }),
  );
}

resonate.register("qux", qux);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
