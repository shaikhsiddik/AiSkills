import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillsDir = path.resolve(__dirname, "../../skills");

const logWarning = async (client, message) => {
  try {
    await client?.app?.log?.({
      body: { service: "aiskills", level: "warn", message },
    });
  } catch {
    // Logging must never prevent OpenCode from starting.
  }
};

export const AiSkillsPlugin = async ({ client }) => {
  return {
    config: async (config) => {
      if (!fs.existsSync(skillsDir)) {
        await logWarning(client, `Skills directory not found: ${skillsDir}`);
        return;
      }
      config.skills = config.skills || {};
      config.skills.paths = config.skills.paths || [];
      if (!config.skills.paths.includes(skillsDir)) {
        config.skills.paths.push(skillsDir);
      }
    },
  };
};
