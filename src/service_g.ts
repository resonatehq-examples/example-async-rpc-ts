import { randomUUID } from "node:crypto";
import { Resonate, type Context } from "@resonatehq/sdk";

const appNodeId = randomUUID();
const appNodeGroup = "service-g";

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// zim() is the fan-out workflow. It invokes rax() on service-h and dop() on
// service-i asynchronously (rfi — returns a future without blocking), then
// awaits each future to combine the results.
function* zim(ctx: Context, arg: number): Generator<any, number, any> {
  console.log("running function zim");
  const futureRax = yield* ctx.rfi<number>(
    "rax",
    ctx.options({ target: "poll://any@service-h" }),
  );
  const futureDop = yield* ctx.rfi<number>(
    "dop",
    ctx.options({ target: "poll://any@service-i" }),
  );
  const resultRax: number = yield* futureRax;
  const resultDop: number = yield* futureDop;
  return resultRax + resultDop + arg;
}

resonate.register("zim", zim);

console.log(`app node id ${appNodeId} | app node group ${appNodeGroup} | running`);
