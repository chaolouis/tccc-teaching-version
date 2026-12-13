const fs = require("node:fs");
const path = require("node:path");

const outputDir = path.resolve(process.cwd(), process.argv[2] || "dist");
if (!fs.existsSync(path.join(outputDir, "index.html"))) {
  throw new Error(`Static Web output is missing: ${outputDir}/index.html`);
}

// Never rewrite compiled JavaScript or HTML with a text search. Expo embeds its
// manifest as an escaped JavaScript string in the Web entry bundle; replacing a
// nested apiBaseUrl value there can leave an unterminated string and prevent the
// entire application from hydrating. The static build already clears the value
// in app.config.ts; this pass is only a safe fallback for standalone JSON files.
const safeJsonExtensions = new Set([".json", ".webmanifest"]);
let fieldsNormalized = 0;

function normalizeValue(value) {
  if (Array.isArray(value)) {
    return value.map(normalizeValue);
  }
  if (value && typeof value === "object") {
    const result = {};
    for (const [key, child] of Object.entries(value)) {
      if (key === "apiBaseUrl" && typeof child === "string" && child.length > 0) {
        result[key] = "";
        fieldsNormalized += 1;
      } else {
        result[key] = normalizeValue(child);
      }
    }
    return result;
  }
  return value;
}

function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      visit(filePath);
      continue;
    }
    if (!entry.isFile() || !safeJsonExtensions.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    const original = fs.readFileSync(filePath, "utf8");
    let parsed;
    try {
      parsed = JSON.parse(original);
    } catch (error) {
      throw new Error(`Invalid JSON artifact ${filePath}: ${error.message}`);
    }

    const before = fieldsNormalized;
    const normalized = normalizeValue(parsed);
    if (fieldsNormalized !== before) {
      fs.writeFileSync(filePath, `${JSON.stringify(normalized)}\n`, "utf8");
    }
  }
}

visit(outputDir);
console.log(`Standalone JSON API base fields normalized: ${fieldsNormalized}`);
