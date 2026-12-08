# ACTIVE BATTLE migration notes

Apply these migrations through the repository's normal Supabase migration workflow, in timestamp order. They have not been applied to the remote database as part of this implementation.

| Migration | Effect |
|---|---|
| `20261208100314_active_battle_ephemeral_sessions.sql` | Adds the temporary battle question/session tables and monthly usage counter, plus the authenticated RPCs. It does not modify quiz attempts or subject scores. |
| `20261208122131_active_battle_live_refresh_and_practice_fix.sql` | Adds private Realtime refresh, teacher controls, and the corrected Practice Zone answer handling. |
| `20261208122138_active_battle_jsonb_object_count_fix.sql` | Adds a private JSONB object-key counter and replaces state/progress RPC bodies that called a nonexistent PostgreSQL function. No rows are rewritten by the migration. |
| `20261208122141_active_battle_completed_practice_access.sql` | Lets an eliminated student rediscover a completed session only while its separate practice pool exists and the session has not expired. No rows are rewritten. |
| `20261208122208_active_battle_question_import_validation.sql` | Rejects duplicate question IDs/text, duplicate option IDs, invalid difficulty values, and incomplete numeric answers before the existing atomic import writes rows. |
| `20261208122216_active_battle_round_difficulty_and_controls.sql` | Adds server-side round difficulty selection, closest-level fallback, question-specific timing, session cancellation/control attribution, student-safe answer history, teacher/student reconnection to unexpired sessions, and a question-ID guard that blocks stale answer retries after a question advances. |
| `20261208122223_active_battle_tablet_team_names_json_import_limit.sql` | Adds teacher-selected/random team qualification for teacher-tablet brackets, serializes those matches on the shared iPad, adds teacher-controlled team naming, and moves JSON import to a 1 MB bounded RPC; the previous unbounded import RPC is revoked from client roles. |

## Rollback guidance

- The recent migrations only replace or add RPC definitions; they do not change stored quiz questions or grade scores. Reverting round difficulty/control changes restores the previous round selection and removes the added teacher action. Reverting the completed-session listing restores the previous behavior where practice can only be rediscovered while the battle is active. Reverting import validation restores the previous validation behavior; existing question rows remain unchanged.
- Do not roll back the JSONB counter fix to the original `active_battle_progress` and `active_battle_get_state` definitions: those definitions call `jsonb_object_length`, which PostgreSQL does not provide, and state polling will fail. If a defect is found, use a forward-fix migration.
- The base migration adds separate tables and leaves `quiz_attempts` and course scores untouched. A full schema rollback would drop ephemeral sessions and monthly usage counters; do not do that while teachers may be running games or if monthly quota enforcement must retain its counts. No destructive down migration is included.

## Data lifetime

Battle state and answers are held in `active_battle_sessions` temporarily. Completed/cancelled sessions expire after four hours; expired rows are purged during authenticated session reads. The monthly usage aggregate is intentionally retained to enforce the teacher's monthly allowance.
