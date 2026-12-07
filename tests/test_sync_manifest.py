import importlib.machinery
import importlib.util
import json
import pathlib
import tempfile
import unittest

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent
SYNC_SCRIPT = REPO_ROOT / "bin" / "sync-manifest"


def load_sync_module():
    loader = importlib.machinery.SourceFileLoader("sync_manifest", str(SYNC_SCRIPT))
    spec = importlib.util.spec_from_loader("sync_manifest", loader)
    mod = importlib.util.module_from_spec(spec)
    loader.exec_module(mod)
    return mod


sync_mod = load_sync_module()


def make_fixture(root: pathlib.Path, desc_len: int = 40) -> None:
    (root / ".claude-plugin").mkdir(parents=True)
    (root / ".claude-plugin" / "plugin.json").write_text(
        json.dumps({"name": "test", "skills": ["./skills/old"]}, indent=2),
        encoding="utf-8",
    )
    (root / "labels.json").write_text(
        json.dumps({"domains": {"ads": {"preload": "project", "triggers": ["ppc"]}}}),
        encoding="utf-8",
    )
    ads = root / "domains" / "ads"
    (ads / "workflows" / "audit").mkdir(parents=True)
    (ads / "scripts").mkdir(parents=True)
    (ads / "scripts" / "check.mjs").write_text("// ok\n", encoding="utf-8")
    (ads / "workflows" / "audit" / "SKILL.md").write_text(
        "---\nname: audit\ndescription: Run audit.\n---\n",
        encoding="utf-8",
    )
    desc = "x" * desc_len
    (ads / "SKILL.md").write_text(
        f"---\nname: domain-ads\ndescription: {desc}\n---\nSee `workflows/audit/SKILL.md` and `scripts/check.mjs`.\n",
        encoding="utf-8",
    )


class TestSyncManifest(unittest.TestCase):
    def test_manifest_generation_and_adapters(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            make_fixture(root, desc_len=40)
            rc = sync_mod.sync(root)
            self.assertEqual(rc, 0)

            plugin = json.loads((root / ".claude-plugin" / "plugin.json").read_text())
            self.assertEqual(plugin["skills"], ["./domains/ads"])

            index = json.loads((root / "index.json").read_text())
            self.assertEqual(index["total_preload_chars"], 40)
            self.assertEqual(len(index["domains"]), 1)
            dom = index["domains"][0]
            self.assertEqual(dom["domain"], "ads")
            self.assertEqual(dom["preload"], "project")
            self.assertEqual(dom["workflows"][0]["name"], "audit")
            self.assertEqual(dom["scripts"], ["domains/ads/scripts/check.mjs"])

            adapter = json.loads((root / "adapters" / "skills.project.ads.json").read_text())
            self.assertEqual(adapter["domain"], "ads")
            self.assertEqual(adapter["skills"], ["./domains/ads"])
            self.assertEqual(adapter["workflows"], ["./domains/ads/workflows/audit/SKILL.md"])

    def test_preload_budget_failure(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            make_fixture(root, desc_len=4001)
            rc = sync_mod.sync(root)
            self.assertNotEqual(rc, 0)


if __name__ == "__main__":
    unittest.main()
