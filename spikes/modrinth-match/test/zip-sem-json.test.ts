import assert from "node:assert/strict";
import { test } from "node:test";
import { strToU8, zipSync } from "fflate";
import { buildReport } from "../src/cli.js";

test("zip sem minecraftinstance.json falha e não chama o Modrinth", async () => {
  const zip = zipSync({
    "config/lido.txt": strToU8("oi"),
  });
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls += 1;
    return new Response("{}");
  };

  await assert.rejects(() => buildReport(zip, fetchImpl), /minecraftinstance\.json/);
  assert.equal(calls, 0);
});
