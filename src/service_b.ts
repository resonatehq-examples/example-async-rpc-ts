import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-b";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// bar() lives on service-b. It calls baz() on service-c synchronously
// and adds 1 to the result.
function* bar(ctx: Context): Generator<any, number, any> {
  console.log("running function bar");
  const result: number = yield* ctx.rpc<number>(
    "baz",
    ctx.options({ target: "poll://any@service-c" }),
  );
  return result + 1;
}

resonate.register("bar", bar);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
