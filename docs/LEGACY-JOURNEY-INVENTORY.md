# Legacy journey inventory (akhdar-web-portal)

**Evidence date:** 2026-03-27  
**Source:** Rebuild plan audit + intended review of `src/App.tsx` and `src/pages/Index.tsx`  
**Access:** Legacy repo `ahmed-al-hatem/akhdar-web-portal` was **not reachable** from the original agent environment (clone and GitHub API returned 404). Treat most routes below as **declared / planned audit targets**, not independently verified in that run.

**P3C source review (2026-12-15):** [`src/pages/Transparency.tsx`](https://github.com/ahmed-al-hatem/akhdar-web-portal/blob/b66226a66bbc9a32881298149061080cd3bc2c58/src/pages/Transparency.tsx#L115-L223) at `b66226a66bbc9a32881298149061080cd3bc2c58` was **source-reviewed**, not end-to-end verified. Cards are descriptive. Complaint buttons are unwired. That file is intent only; do not copy its placeholder controls.

## Parity matrix (initial)

| Legacy area | User / task | Evidence | Proposed decision | Acceptance (later phase) |
|-------------|-------------|----------|-------------------|---------------------------|
| Home | Understand mission, navigate | Declared in plan | Redesign, Arabic-first | Approved home + primary CTA |
| About | Organization background | Declared in plan | Redesign | Official copy approved |
| Programs | Browse and open program details | Declared in plan | Rebuild first (P2) | Home → list → detail on fixtures |
| Projects | Browse project information | Declared in plan | Defer after programs | Content approved |
| Success stories | Read impact stories | Declared in plan | Defer (P3) | Consent + attributable content |
| Transparency | Documents, figures | Source-reviewed (not E2E): `Transparency.tsx` @ `b66226a66bbc9a32881298149061080cd3bc2c58` | Rebuild `/transparency` as a static empty state until owner-approved documents exist | Owner-approved, verified public document links |
| Sign-in / registration | Account access | Declared in plan | Defer (P4+) | Identity policy approved |
| Role dashboards (beneficiary, donor, trainer, employee) | Role-specific work | Declared in plan | Defer; one role at a time | Server-enforced permissions |
| Donations / live submissions | Pay or apply | Declared in plan | Exclude from first release | Separate provider approval |

## Next verification step

When the rest of the legacy repository is available for a full pass, export remaining routes from `App.tsx`, map each to **declared vs observed vs verified E2E**, and update this file. Transparency remains source-reviewed only until a later document-publishing task.