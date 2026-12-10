import assert from "node:assert/strict";
import { test } from "node:test";
import { strToU8, zipSync } from "fflate";
import { buildReport } from "../src/cli.js";

const instance = JSON.stringify({
  gameVersion: "1.21.1",
  baseModLoader: { name: "neoforge-21.1.268" },
  installedAddons: [],
});

test("zip sem jars imprime zeros e não chama o Modrinth", async () => {
  const zip = zipSync({
    "minecraftinstance.json": strToU8(instance),
    "config/lido.toml": strToU8("x"),
    "mods/extra/nao.jar": strToU8("nao"),
    "mods/foo.jar.disabled": strToU8("off"),
  });
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls += 1;
    return new Response("{}");
  };

  const report = await buildReport(zip, fetchImpl);

  assert.equal(calls, 0);
  assert.equal(
    report,
    ["Minecraft: 1.21.1", "Loader: neoforge-21.1.268", "Jars: 0", "Encontrados no Modrinth: 0", "Não encontrados: 0", "Não encontrados:", ""].join(
      "\n",
    ),
  );
});
