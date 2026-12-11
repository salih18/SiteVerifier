// Rewrites the installed css-what package from ESM to CommonJS.
//
// Every patched css-what release (8.0.1+) is ESM only, but cheerio-select and
// css-select load it with require(). That throws ERR_REQUIRE_ESM on Node older
// than 20.19, which older Azure Pipelines agents still use for Node20_1.
const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = path.join(__dirname, "../node_modules/css-what");
const manifestPath = path.join(root, "package.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

if (manifest.type !== "module") {
  process.exit(0); // already converted
}

const dist = path.join(root, "dist");
for (const file of fs.readdirSync(dist).filter((name) => name.endsWith(".js"))) {
  const target = path.join(dist, file);
  const { outputText } = ts.transpileModule(fs.readFileSync(target, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  });
  fs.writeFileSync(target, outputText);
}

manifest.type = "commonjs";
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
