import { realpathSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { findMissingOnModrinth } from "./modrinth.js";
import { readPackZip } from "./read-zip.js";
import { formatReport } from "./report.js";

const USAGE = "Uso: npx.cmd tsx spikes/modrinth-match/src/cli.ts <caminho-do-zip>";

export async function buildReport(zipBytes: Uint8Array, fetchImpl: typeof fetch = globalThis.fetch): Promise<string> {
  const pack = readPackZip(zipBytes);
  const notFound = await findMissingOnModrinth(pack.jars, fetchImpl);
  return formatReport({
    gameVersion: pack.gameVersion,
    loaderName: pack.loaderName,
    jarCount: pack.jars.length,
    foundCount: pack.jars.length - notFound.length,
    notFound,
  });
}

export async function run(argv: readonly string[], fetchImpl: typeof fetch = globalThis.fetch): Promise<number> {
  const caminho = argv[0];
  if (argv.length !== 1 || caminho === undefined || caminho.length === 0) {
    console.error(USAGE);
    return 1;
  }

  let bytes: Uint8Array;
  try {
    bytes = new Uint8Array(await readFile(caminho));
  } catch (error) {
    const code = error instanceof Error && "code" in error ? String(error.code) : "";
    if (code === "ENOENT") {
      console.error(`Arquivo não encontrado: ${caminho}`);
    } else {
      console.error(`Não foi possível ler o zip: ${caminho}`);
    }
    return 1;
  }

  try {
    process.stdout.write(await buildReport(bytes, fetchImpl));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Falha inesperada.";
    console.error(message);
    return 1;
  }
}

function isDirectRun(): boolean {
  const entry = process.argv[1];
  if (entry === undefined) {
    return false;
  }
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(entry);
  } catch {
    return false;
  }
}

if (isDirectRun()) {
  run(process.argv.slice(2)).then((code) => {
    process.exitCode = code;
  });
}
