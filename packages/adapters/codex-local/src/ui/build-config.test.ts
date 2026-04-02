import { describe, expect, it } from "vitest";
import { buildCodexLocalConfig } from "./build-config.js";

describe("buildCodexLocalConfig", () => {
  it("persists the codex provider selection", () => {
    expect(
      buildCodexLocalConfig({
        adapterType: "codex_local",
        codexProvider: "azure_openai",
        cwd: "",
        instructionsFilePath: "",
        promptTemplate: "",
        model: "",
        thinkingEffort: "",
        chrome: false,
        dangerouslySkipPermissions: true,
        search: false,
        dangerouslyBypassSandbox: false,
        command: "",
        args: "",
        extraArgs: "",
        envVars: "",
        envBindings: {},
        url: "",
        bootstrapPrompt: "",
        payloadTemplateJson: "",
        workspaceStrategyType: "project_primary",
        workspaceBaseRef: "",
        workspaceBranchTemplate: "",
        worktreeParentDir: "",
        runtimeServicesJson: "",
        maxTurnsPerRun: 300,
        heartbeatEnabled: false,
        intervalSec: 300,
      }),
    ).toMatchObject({ codexProvider: "azure_openai" });
  });
});
