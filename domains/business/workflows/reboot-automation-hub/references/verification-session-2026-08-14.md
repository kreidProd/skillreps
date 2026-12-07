# Verification recipe used 2026-08-14 (registry parse + YESTERDAY query + fake-success stub)

Fixed three README §14 / task-tracker bugs (r1, r8, r9) in one pass. Commands actually run, in order:

```bash
cd ~/dev/reboot-automation-hub

# 1. Syntax + lazy-import sanity across all changed files
python3 -m py_compile \
  automations/negatives/negatives_runner.py \
  automations/monitor/monitor.py \
  automations/storm/storm_runner.py

# 2. Dry-run regression check on all three modules (no network, no creds)
cd automations
python3 monitor/monitor.py            # expect exit 0, sample report printed
python3 negatives/negatives_runner.py # expect exit 0, sample classify table
python3 storm/storm_runner.py         # expect exit 0, per-client status table

# 3. Prove the registry-parse fix (r1) specifically: --live must reach the
#    google.ads import, NOT crash on .items() against a list.
python3 negatives/negatives_runner.py --live --clients adc --yaml /tmp/fake.yaml
# Expected: "FAILED  No module named 'google.ads'" (SDK not installed — fine,
# proves you got past the registry bug). NOT: AttributeError.

# 4. Prove the YESTERDAY fix (r8) via grep — dry-run doesn't touch the GAQL string
grep -n "DURING" monitor/monitor.py
# Expected: both TODAY_QUERY and CONVERSION_BREAKDOWN_QUERY now say DURING YESTERDAY

# 5. Prove the NotImplementedError fix (r9) via direct function call
python3 -c "
import sys; sys.path.insert(0, 'storm')
import storm_runner
try:
    storm_runner.apply_actions_live({'key':'adc'}, [], '/tmp/fake.yaml', True)
    print('FAIL: did not raise')
except NotImplementedError as e:
    print('OK raised:', e)
"

# 6. Diff sanity — confirm only the intended lines changed, especially if a
#    sibling subagent touched the same file earlier the same day
git diff --stat
git diff automations/storm/storm_runner.py automations/negatives/negatives_runner.py automations/monitor/monitor.py
```

All six steps passed clean in the 2026-08-14 session. `npm run typecheck` was also run for completeness but is a no-op signal for Python changes (it only type-checks the stale `cli/`/`workers/` TS scaffold).
