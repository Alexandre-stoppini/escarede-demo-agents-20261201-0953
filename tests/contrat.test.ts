// Le test du dépôt de départ : la commande unique répond, même avant que les briques existent.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("la commande unique affiche son aide", () => {
  const r = spawnSync(process.execPath, ["src/cli.ts", "--aide"], { encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /brique2/);
  assert.match(r.stdout, /brique4/);
});
