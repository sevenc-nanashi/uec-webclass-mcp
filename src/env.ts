import * as v from "valibot";

const hostnames = v.pipe(
  v.optional(v.string(), ""),
  v.transform((value) => value.split(",").map((host) => host.trim()).filter(Boolean)),
);

const envSchema = v.object({
  MCP_ALLOWED_HOSTS: hostnames,
  MCP_ALLOWED_ORIGINS: hostnames,
  UEC_ID: v.string(),
  UEC_PASSWORD: v.string(),
  UEC_TOTP_URL: v.string(),
});

export function env(): v.InferOutput<typeof envSchema> {
  try {
    const env = v.parse(envSchema, process.env);
    return env;
  } catch (error) {
    throw new Error(`Environment variable validation failed: ${error}`);
  }
}
