const VERSION_FILES_URL = "https://api.modrinth.com/v2/version_files";
const USER_AGENT = "caiomuller/launcher fase-0-spike (https://github.com/caiomuller/launcher)";
const BATCH_SIZE = 100;
const TIMEOUT_MS = 30_000;

export type JarHash = {
  fileName: string;
  sha1: string;
};

export async function findMissingOnModrinth(jars: readonly JarHash[], fetchImpl: typeof fetch): Promise<string[]> {
  if (jars.length === 0) {
    return [];
  }

  const found = new Set<string>();
  const hashes = uniqueHashes(jars);
  for (let index = 0; index < hashes.length; index += BATCH_SIZE) {
    const batch = hashes.slice(index, index + BATCH_SIZE);
    const present = await postVersionFiles(batch, fetchImpl);
    for (const hash of present) {
      found.add(hash);
    }
  }

  const missing: string[] = [];
  for (const jar of jars) {
    if (!found.has(jar.sha1)) {
      missing.push(jar.fileName);
    }
  }
  missing.sort((left, right) => left.localeCompare(right));
  return missing;
}

function uniqueHashes(jars: readonly JarHash[]): string[] {
  const seen = new Set<string>();
  const hashes: string[] = [];
  for (const jar of jars) {
    if (!seen.has(jar.sha1)) {
      seen.add(jar.sha1);
      hashes.push(jar.sha1);
    }
  }
  return hashes;
}

async function postVersionFiles(hashes: string[], fetchImpl: typeof fetch): Promise<Set<string>> {
  const body = { hashes, algorithm: "sha1" as const };
  let response: Response;
  try {
    response = await fetchImpl(VERSION_FILES_URL, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "user-agent": USER_AGENT,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "falha de rede";
    throw new Error(`Não foi possível consultar o Modrinth: ${detail}`);
  }

  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`Modrinth respondeu HTTP ${response.status}.`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("A resposta do Modrinth não é JSON.");
  }
  if (!isRecord(payload)) {
    throw new Error("A resposta do Modrinth não é um objeto de hashes.");
  }

  const present = new Set<string>();
  for (const key of Object.keys(payload)) {
    present.add(key.toLowerCase());
  }
  return present;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
