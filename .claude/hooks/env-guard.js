#!/usr/bin/env node
"use strict";

const path = require("path");

let stdin = "";

process.stdin.setEncoding("utf8");

process.stdin.on("data", (chunk) => {
  stdin += chunk;
});

process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(stdin || "{}");

    // Claude Code utiliza estos nombres de campos
    const toolName = payload.tool_name || "";
    const input = payload.tool_input || {};

    // Solo proteger las herramientas configuradas
    const allowedTools = ["Read", "Write", "Edit", "Grep"];

    if (!allowedTools.includes(toolName)) {
      process.exit(0);
      return;
    }

    const candidates = [
      input.file_path,
      input.filePath,
      input.path,
      input.pattern
    ];

    // Read.paths es un array de strings; aplanarlo para revisarlo también
    if (Array.isArray(input.paths)) {
      candidates.push(...input.paths);
    } else if (typeof input.paths === "string") {
      candidates.push(input.paths);
    }

    const envFile = candidates
      .filter((value) => typeof value === "string")
      .find(isEnvFile);

    if (envFile) {
      deny(
        `${toolName}: acceso bloqueado al archivo sensible "${envFile}".`
      );
      return;
    }

    process.exit(0);

  } catch (error) {
    deny(`Error procesando hook: ${error.message}`);
  }
});

function isEnvFile(file) {
  const base = path.basename(file);
  return /^\.env(?:\..+)?$/i.test(base);
}

function deny(message) {
  process.stderr.write(message + "\n");
  process.exit(2);
}
