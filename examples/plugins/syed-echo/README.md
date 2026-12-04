# syed-echo

A minimal stdio MCP server used to exercise Vera's plugin MCP support. No SDK and
no dependencies: `server.mjs` reads newline-delimited JSON-RPC on stdin and writes
replies on stdout, answering `initialize`, `tools/list` and `tools/call` for a
single `echo` tool that takes one string argument.

    vera plugin install examples/plugins/syed-echo --dry-run
    vera plugin install examples/plugins/syed-echo

Restart the resident host, then ask Vera to call `echo`; it is offered to the
model as `mcp_echo_echo`. `vera plugin disable syed-echo` and another host restart
remove it.

Requires `node` on PATH.
