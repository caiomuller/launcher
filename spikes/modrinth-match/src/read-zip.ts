import { strFromU8, unzipSync } from "fflate";
import { hashBytes } from "./hash.js";

export class ZipInvalidoError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ZipInvalidoError";
  }
}

export type InstalledAddon = {
  addonID: number;
  fileId: number;
  fileNameOnDisk: string;
};

export type PackJar = {
  fileName: string;
  sha1: string;
  sha512: string;
};

export type PackZip = {
  gameVersion: string;
  loaderName: string;
  addons: InstalledAddon[];
  jars: PackJar[];
};

const INSTANCE_FILE = "minecraftinstance.json";

export function readPackZip(data: Uint8Array): PackZip {
  let entries: Record<string, Uint8Array>;
  try {
    entries = unzipSync(data);
  } catch {
    throw new ZipInvalidoError("O arquivo não é um zip válido.");
  }

  const jsonBytes = entries[INSTANCE_FILE];
  if (jsonBytes === undefined) {
    throw new ZipInvalidoError("O zip não contém minecraftinstance.json na raiz.");
  }

  const parsed = parseInstance(jsonBytes);
  const jars: PackJar[] = [];
  for (const [path, bytes] of Object.entries(entries)) {
    const fileName = jarFileName(path);
    if (fileName === undefined) {
      continue;
    }
    const hashes = hashBytes(bytes);
    jars.push({ fileName, sha1: hashes.sha1, sha512: hashes.sha512 });
  }
  jars.sort((left, right) => left.fileName.localeCompare(right.fileName));

  return {
    gameVersion: parsed.gameVersion,
    loaderName: parsed.loaderName,
    addons: parsed.addons,
    jars,
  };
}

function jarFileName(path: string): string | undefined {
  if (path.includes("\\") || path.includes("..") || path.startsWith("/") || /^[A-Za-z]:/.test(path)) {
    return undefined;
  }
  const parts = path.split("/");
  if (parts.length !== 2 || parts[0] !== "mods") {
    return undefined;
  }
  const name = parts[1];
  if (name === undefined || name.length === 0 || !name.endsWith(".jar")) {
    return undefined;
  }
  return name;
}

function parseInstance(bytes: Uint8Array): {
  gameVersion: string;
  loaderName: string;
  addons: InstalledAddon[];
} {
  let raw: unknown;
  try {
    raw = JSON.parse(stripBom(strFromU8(bytes)));
  } catch {
    throw new ZipInvalidoError("minecraftinstance.json não é um JSON válido.");
  }
  if (!isRecord(raw)) {
    throw new ZipInvalidoError("minecraftinstance.json não é um objeto.");
  }

  const { gameVersion } = raw;
  if (typeof gameVersion !== "string" || gameVersion.length === 0) {
    throw new ZipInvalidoError("minecraftinstance.json não tem gameVersion.");
  }

  const loader = raw.baseModLoader;
  if (!isRecord(loader) || typeof loader.name !== "string" || loader.name.length === 0) {
    throw new ZipInvalidoError("minecraftinstance.json não tem baseModLoader.name.");
  }

  return {
    gameVersion,
    loaderName: loader.name,
    addons: parseAddons(raw.installedAddons),
  };
}

function parseAddons(value: unknown): InstalledAddon[] {
  if (value === undefined) {
    return [];
  }
  if (!Array.isArray(value)) {
    throw new ZipInvalidoError("installedAddons não é uma lista.");
  }
  return value.map((item) => {
    if (!isRecord(item) || typeof item.addonID !== "number" || !isRecord(item.installedFile)) {
      throw new ZipInvalidoError("Um item de installedAddons está incompleto.");
    }
    const file = item.installedFile;
    if (typeof file.id !== "number" || typeof file.FileNameOnDisk !== "string") {
      throw new ZipInvalidoError("Um item de installedAddons está incompleto.");
    }
    return {
      addonID: item.addonID,
      fileId: file.id,
      fileNameOnDisk: file.FileNameOnDisk,
    };
  });
}

function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
