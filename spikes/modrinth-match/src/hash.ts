import { createHash } from "node:crypto";

export type FileHashes = {
  sha1: string;
  sha512: string;
};

export function hashBytes(data: Uint8Array): FileHashes {
  return {
    sha1: createHash("sha1").update(data).digest("hex"),
    sha512: createHash("sha512").update(data).digest("hex"),
  };
}
