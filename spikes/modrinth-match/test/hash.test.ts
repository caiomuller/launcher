import assert from "node:assert/strict";
import { test } from "node:test";
import { strToU8, zipSync } from "fflate";
import { buildReport } from "../src/cli.js";
import { hashBytes } from "../src/hash.js";
import { readPackZip } from "../src/read-zip.js";

const SHA1 = "d397d2b41b019be65127de012c8d7162404ccca3";
const SHA512 =
  "a99ee212641085f5fafc6d064b05fd0670ac3891aabf40a0e8cd479de62ea953d970c3af33bb314a797bc89e14e6d7f9eed94fba429fe15b7fcd7f43fc7a4735";

const instance = JSON.stringify({
  gameVersion: "1.21.1",
  baseModLoader: { name: "neoforge-21.1.268" },
  installedAddons: [
    {
      addonID: 1,
      installedFile: { id: 2, FileNameOnDisk: "exemplo.jar" },
    },
  ],
});

function packZip(): Uint8Array {
  return zipSync({
    "minecraftinstance.json": strToU8(instance),
    "mods/exemplo.jar": strToU8("fase-0"),
  });
}

test("calcula sha1 e sha512 do texto fase-0", () => {
  const hashes = hashBytes(strToU8("fase-0"));
  assert.equal(hashes.sha1, SHA1);
  assert.equal(hashes.sha512, SHA512);
});

test("lê a versão, o loader, o addon e o hash do jar", () => {
  const pack = readPackZip(packZip());
  assert.equal(pack.gameVersion, "1.21.1");
  assert.equal(pack.loaderName, "neoforge-21.1.268");
  assert.deepEqual(pack.addons, [{ addonID: 1, fileId: 2, fileNameOnDisk: "exemplo.jar" }]);
  assert.equal(pack.jars.length, 1);
  const jar = pack.jars[0];
  assert.ok(jar);
  assert.equal(jar.fileName, "exemplo.jar");
  assert.equal(jar.sha1, SHA1);
  assert.equal(jar.sha512, SHA512);
});

test("envia só o sha1 ao Modrinth e não envia os bytes do jar", async () => {
  const bodies: unknown[] = [];
  const fetchImpl: typeof fetch = async (_input, init) => {
    bodies.push(JSON.parse(String(init?.body)));
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  };

  const report = await buildReport(packZip(), fetchImpl);

  assert.equal(bodies.length, 1);
  assert.deepEqual(bodies[0], { hashes: [SHA1], algorithm: "sha1" });
  assert.equal(JSON.stringify(bodies[0]).includes("fase-0"), false);
  assert.match(report, /Jars: 1/);
  assert.match(report, /Encontrados no Modrinth: 0/);
  assert.match(report, /- exemplo\.jar/);
});

test("conta o jar quando o Modrinth devolve o sha1", async () => {
  const fetchImpl: typeof fetch = async () =>
    new Response(JSON.stringify({ [SHA1]: { id: "versao" } }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  const report = await buildReport(packZip(), fetchImpl);

  assert.match(report, /Encontrados no Modrinth: 1/);
  assert.match(report, /Não encontrados: 0/);
  assert.equal(report.includes("- exemplo.jar"), false);
});
