// Node only strips types, which rejects the constructor parameter properties the code uses, so esbuild compiles the
// TypeScript the unit tests load.
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";
import { transformSync } from "esbuild";

registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith(".ts")) return nextLoad(url, context);

    const file = fileURLToPath(url);
    const { code } = transformSync(readFileSync(file, "utf8"), { loader: "ts", sourcefile: file, sourcemap: "inline" });

    return { format: "module", source: code, shortCircuit: true };
  },
});
