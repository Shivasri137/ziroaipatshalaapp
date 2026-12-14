
const fs = require("node:fs");
const ts = require("typescript");

require.extensions[".ts"] = function (
  module,
  filename
) {
  const source = fs.readFileSync(
    filename,
    "utf8"
  );

  const result = ts.transpileModule(source, {
    fileName: filename,

    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      isolatedModules: true,
    },

    reportDiagnostics: true,
  });

  const errors = (
    result.diagnostics || []
  ).filter(
    (diagnostic) =>
      diagnostic.category ===
      ts.DiagnosticCategory.Error
  );

  if (errors.length > 0) {
    throw new Error(
      ts.formatDiagnosticsWithColorAndContext(
        errors,
        {
          getCanonicalFileName: (name) => name,
          getCurrentDirectory: () => process.cwd(),
          getNewLine: () => "\n",
        }
      )
    );
  }

  module._compile(
    result.outputText,
    filename
  );
};
