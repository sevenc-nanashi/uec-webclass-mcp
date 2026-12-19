import {
  createMcpHandler,
  localhostAllowedHostnames,
  localhostAllowedOrigins,
} from "@modelcontextprotocol/server";
import { createMcpHonoApp } from "@modelcontextprotocol/hono";
import { Context } from "hono";
import { serve } from "@hono/node-server";
import server from "./server.ts";
import { rootLogger } from "./log.ts";
import { env } from "./env.ts";

const handler = createMcpHandler(() => server);
const { MCP_ALLOWED_HOSTS, MCP_ALLOWED_ORIGINS } = env();
const app = createMcpHonoApp({
  allowedHosts: [...localhostAllowedHostnames(), ...MCP_ALLOWED_HOSTS],
  allowedOrigins: [...localhostAllowedOrigins(), ...MCP_ALLOWED_ORIGINS],
});
app.all("/mcp", (c: Context) => handler.fetch(c.req.raw, { parsedBody: c.get("parsedBody") }));

serve(
  {
    fetch: app.fetch,
    hostname: "0.0.0.0",
    port: 3000,
  },
  (info) => {
    rootLogger.info`Server started on ${info.port}`;
  },
);
