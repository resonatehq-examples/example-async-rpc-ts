import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-e";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// quz() is the middle of the detached chain. It detaches cog() on service-f.
function* quz(ctx: Context, arg: number): Generator<any, void, any> {
  console.log("running function quz");
  yield* ctx.detached(
    "cog",
    arg + 1,
    ctx.options({ target: "poll://any@service-f" }),
  );
}

resonate.register("quz", quz);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
