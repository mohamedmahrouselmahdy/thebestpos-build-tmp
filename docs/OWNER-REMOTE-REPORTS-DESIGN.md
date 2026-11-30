# Owner remote reports and multi-branch view (design only)

Status: design. Nothing here is deployed or installed on any server (owner decision, 2026-11-29).

## Goal
The owner sees sales, cash, stock alerts and net profit of one or several branches from a phone, without opening the till PC.

## What exists
- Each till keeps its own SQLite database (offline first). Several tills of one shop sync over the LAN (crates/pos-server).
- 60 reports and the Z report are computed locally from integer piastres.

## Proposed design
1. **Daily snapshot, not live sync.** At Z close (and every N minutes when online), the till builds a small signed JSON: branch id, business date, sales total, cash by method, returns, expenses, top items, low stock count, net profit. Money stays integer piastres.
2. **Outbox.** Snapshots go into a local outbox table. Sending is retried when internet returns. Offline selling is never blocked.
3. **Receiver (later, separate project).** A tiny HTTPS endpoint stores snapshots per shop and serves a read-only mobile page with a login. One page per branch plus a total across branches.
4. **Safety.** Ed25519 signature per shop key, no customer personal data in snapshots, owner can switch it off in Settings.
5. **Multi-branch.** Branch = shop id + branch code. The total view only adds up snapshots with the same business date.

## Next steps (code, no server)
- `snapshot` builder in pos-core with unit tests (sum of snapshot = sum of Z report).
- Outbox table migration and a Settings switch (off by default).
- Receiver left as a spec until the owner approves a host.
