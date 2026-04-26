import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-a";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// foo() lives on service-a. It calls bar() on service-b synchronously
// (rfc/rpc — blocks until bar returns) and adds 1 to the result.
function* foo(ctx: Context): Generator<any, number, any> {
  console.log("running function foo");
  const result: number = yield* ctx.rpc<number>(
    "bar",
    ctx.options({ target: "poll://any@service-b" }),
  );
  return result + 1;
}

resonate.register("foo", foo);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
