export const type = "codex_local";
export const label = "Codex (local)";
export const DEFAULT_CODEX_LOCAL_MODEL = "gpt-5.3-codex";
export const DEFAULT_CODEX_LOCAL_BYPASS_APPROVALS_AND_SANDBOX = true;
export const DEFAULT_CODEX_PROVIDER = "openai" as const;
export const CODEX_PROVIDER_OPENAI = "openai";
export const CODEX_PROVIDER_AZURE_OPENAI = "azure_openai";
export const CODEX_AZURE_OPENAI_BASE_URL = "https://ai-sheape.cognitiveservices.azure.com/openai";
export const CODEX_AZURE_OPENAI_API_VERSION = "2025-04-01-preview";

export type CodexProvider =
  | typeof CODEX_PROVIDER_OPENAI
  | typeof CODEX_PROVIDER_AZURE_OPENAI;

export function normalizeCodexProvider(value: unknown): CodexProvider {
  return value === CODEX_PROVIDER_AZURE_OPENAI ? CODEX_PROVIDER_AZURE_OPENAI : DEFAULT_CODEX_PROVIDER;
}

export function resolveCodexProviderEnv(value: unknown): Record<string, string> {
  if (normalizeCodexProvider(value) !== CODEX_PROVIDER_AZURE_OPENAI) {
    return {};
  }

  return {
    OPENAI_BASE_URL: CODEX_AZURE_OPENAI_BASE_URL,
    OPENAI_API_VERSION: CODEX_AZURE_OPENAI_API_VERSION,
  };
}

export function resolveCodexProviderConfigArgs(value: unknown): string[] {
  if (normalizeCodexProvider(value) !== CODEX_PROVIDER_AZURE_OPENAI) {
    return [];
  }

  return ["-c", `openai_base_url=${JSON.stringify(CODEX_AZURE_OPENAI_BASE_URL)}`];
}

export const models = [
  { id: "gpt-5.4", label: "gpt-5.4" },
  { id: DEFAULT_CODEX_LOCAL_MODEL, label: DEFAULT_CODEX_LOCAL_MODEL },
  { id: "gpt-5.3-codex-spark", label: "gpt-5.3-codex-spark" },
  { id: "gpt-5", label: "gpt-5" },
  { id: "o3", label: "o3" },
  { id: "o4-mini", label: "o4-mini" },
  { id: "gpt-5-mini", label: "gpt-5-mini" },
  { id: "gpt-5-nano", label: "gpt-5-nano" },
  { id: "o3-mini", label: "o3-mini" },
  { id: "codex-mini-latest", label: "Codex Mini" },
];

export const agentConfigurationDoc = `# codex_local agent configuration

Adapter: codex_local

Core fields:
- cwd (string, optional): default absolute working directory fallback for the agent process (created if missing when possible)
- instructionsFilePath (string, optional): absolute path to a markdown instructions file prepended to stdin prompt at runtime
- model (string, optional): Codex model id
- codexProvider ("openai" | "azure_openai", optional): Select the OpenAI-compatible endpoint; Azure OpenAI injects the Paperclip-managed base URL and API version.
- modelReasoningEffort (string, optional): reasoning effort override (minimal|low|medium|high|xhigh) passed via -c model_reasoning_effort=...
- promptTemplate (string, optional): run prompt template
- search (boolean, optional): run codex with --search
- dangerouslyBypassApprovalsAndSandbox (boolean, optional): run with bypass flag
- command (string, optional): defaults to "codex"
- extraArgs (string[], optional): additional CLI args
- env (object, optional): KEY=VALUE environment variables
- workspaceStrategy (object, optional): execution workspace strategy; currently supports { type: "git_worktree", baseRef?, branchTemplate?, worktreeParentDir? }
- workspaceRuntime (object, optional): reserved for workspace runtime metadata; workspace runtime services are manually controlled from the workspace UI and are not auto-started by heartbeats

Operational fields:
- timeoutSec (number, optional): run timeout in seconds
- graceSec (number, optional): SIGTERM grace period in seconds

Notes:
- Prompts are piped via stdin (Codex receives "-" prompt argument).
- If instructionsFilePath is configured, Paperclip prepends that file's contents to the stdin prompt on every run.
- Codex exec automatically applies repo-scoped AGENTS.md instructions from the active workspace. Paperclip cannot suppress that discovery in exec mode, so repo AGENTS.md files may still apply even when you only configured an explicit instructionsFilePath.
- Paperclip injects desired local skills into the effective CODEX_HOME/skills/ directory at execution time so Codex can discover "$paperclip" and related skills without polluting the project working directory. In managed-home mode (the default) this is ~/.paperclip/instances/<id>/companies/<companyId>/codex-home/skills/; when CODEX_HOME is explicitly overridden in adapter config, that override is used instead.
- Unless explicitly overridden in adapter config, Paperclip runs Codex with a per-company managed CODEX_HOME under the active Paperclip instance and seeds auth/config from the shared Codex home (the CODEX_HOME env var, when set, or ~/.codex).
- Some model/tool combinations reject certain effort levels (for example minimal with web search enabled).
- When Paperclip realizes a workspace/runtime for a run, it injects PAPERCLIP_WORKSPACE_* and PAPERCLIP_RUNTIME_* env vars for agent-side tooling.
`;
