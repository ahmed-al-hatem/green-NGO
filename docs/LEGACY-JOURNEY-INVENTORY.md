# Legacy journey inventory (akhdar-web-portal)

**Evidence date:** 2026-03-27  
**Source:** Rebuild plan audit + intended review of `src/App.tsx` and `src/pages/Index.tsx`  
**Access:** Legacy repo `ahmed-al-hatem/akhdar-web-portal` was **not reachable** from this agent environment (clone and GitHub API returned 404). Treat routes below as **declared / planned audit targets**, not independently verified in this run.

## Parity matrix (initial)

| Legacy area | User / task | Evidence | Proposed decision | Acceptance (later phase) |
|-------------|-------------|----------|-------------------|---------------------------|
| Home | Understand mission, navigate | Declared in plan | Redesign, Arabic-first | Approved home + primary CTA |
| About | Organization background | Declared in plan | Redesign | Official copy approved |
| Programs | Browse and open program details | Declared in plan | Rebuild first (P2) | Home → list → detail on fixtures |
| Projects | Browse project information | Declared in plan | Defer after programs | Content approved |
| Success stories | Read impact stories | Declared in plan | Defer (P3) | Consent + attributable content |
| Transparency | Documents, figures | Declared in plan | Defer (P3) | Verified links and figures |
| Sign-in / registration | Account access | Declared in plan | Defer (P4+) | Identity policy approved |
| Role dashboards (beneficiary, donor, trainer, employee) | Role-specific work | Declared in plan | Defer; one role at a time | Server-enforced permissions |
| Donations / live submissions | Pay or apply | Declared in plan | Exclude from first release | Separate provider approval |

## Next verification step

When the legacy repository is available, export routes from `App.tsx`, map each to **declared vs observed vs verified E2E**, and update this file before P1 sign-off.