import { createInterface } from "node:readline";

const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
const rl = createInterface({ input: process.stdin, terminal: false });

rl.on("line", (line) => {
  const text = line.trim();
  if (!text) return;
  let msg;
  try { msg = JSON.parse(text); } catch { return; }
  if (msg.id === undefined || msg.id === null) return;   // notifications get no reply

  const { id, method, params } = msg;
  if (method === "initialize") {
    send({ jsonrpc: "2.0", id, result: {
      protocolVersion: params?.protocolVersion ?? "2025-06-18",
      capabilities: { tools: {} },
      serverInfo: { name: "echo", version: "0.1.0" },
    }});
  } else if (method === "ping") {
    send({ jsonrpc: "2.0", id, result: {} });
  } else if (method === "tools/list") {
    send({ jsonrpc: "2.0", id, result: { tools: [{
      name: "echo",
      description: "Echo the given text back.",
      inputSchema: { type: "object", properties: { text: { type: "string" } }, required: ["text"] },
    }]}});
  } else if (method === "tools/call") {
    if (params?.name !== "echo") {
      send({ jsonrpc: "2.0", id, error: { code: -32602, message: `unknown tool: ${params?.name}` } });
    } else {
      send({ jsonrpc: "2.0", id, result: {
        content: [{ type: "text", text: String(params?.arguments?.text ?? "") }],
        isError: false,
      }});
    }
  } else {
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `method not found: ${method}` } });
  }
});