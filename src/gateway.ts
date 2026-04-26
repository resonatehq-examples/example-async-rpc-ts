import express from "express";
import { Resonate } from "@resonatehq/sdk";

// ---------------------------------------------------------------------------
// Application Node identity
// ---------------------------------------------------------------------------

const appNodeId = "gateway";
const appNodeGroup = "gateway";

// ---------------------------------------------------------------------------
// Resonate client setup
// ---------------------------------------------------------------------------

const resonate = new Resonate({
  url: "http://localhost:8001",
  group: appNodeGroup,
  pid: appNodeId,
});

// ---------------------------------------------------------------------------
// Express HTTP gateway
// ---------------------------------------------------------------------------

const app = express();
app.use(express.json());

// Await Chain:
// gateway -> service-a (foo) -> service-b (bar) -> service-c (baz)
// blocks on the result and returns it to the caller.
app.post("/await-chain", async (_req, res) => {
  try {
    console.log("running await_chain_route_handler");
    const promiseId = "await-chain";
    const handle = await resonate.beginRpc<number>(
      promiseId,
      "foo",
      "foo",
      resonate.options({ target: "poll://any@service-a" }),
    );
    console.log("waiting on result");
    const message = await handle.result();
    res.status(200).json({ message });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: (e as Error).message });
  }
});

// Detached Chain:
// gateway -> service-d (qux) detaches service-e (quz) detaches service-f (cog)
// returns immediately after kicking off the chain.
app.post("/detached-chain", async (_req, res) => {
  try {
    console.log("running detached_chain_route_handler");
    const promiseId = "detached-chain";
    await resonate.beginRpc<void>(
      promiseId,
      "qux",
      1,
      resonate.options({ target: "poll://any@service-d" }),
    );
    res.status(200).json({ message: "detached-chain started" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: (e as Error).message });
  }
});

// Fan-out Workflow:
// gateway -> service-g (zim) which fans out to service-h (rax) and service-i (dop)
// blocks on the combined result.
app.post("/fan-out-workflow", async (_req, res) => {
  try {
    console.log("running fan-out-workflow_route_handler");
    const promiseId = "fan-out-workflow";
    const handle = await resonate.beginRpc<number>(
      promiseId,
      "zim",
      1,
      resonate.options({ target: "poll://any@service-g" }),
    );
    console.log("waiting on result");
    const message = await handle.result();
    res.status(200).json({ message });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: (e as Error).message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(
    `app node id ${appNodeId} | app node group ${appNodeGroup} | http capable | running on :${PORT}`,
  );
});
