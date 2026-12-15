# IKIGAI 1.0 — release acceptance criteria

This development branch is separate from the published site; it is not a finished release. Preserve browser storage keys, original artwork, links and working features.

## Product
- Coherent mobile-first Japanese watercolor interface, preserving all approved characters.
- Complete daily loop: optional check-in, chosen mode, priorities, quests, delegation, optional learning, evening review, chronicles.
- Distinguish real confirmed results from demo XP, with an auditable unique-event ledger.
- No inactivity penalties, mandatory streaks, lost rewards for missed days, or productivity-linked access to rest and care.
- Real-life tasks and projects, educational tracks with checked sources and exercises, story campaigns, collections and optional adventures.
- Honor the unconditional memorial artifact. Support task reduction and postponement without losing records.

## Architecture
- Separate HTML, styles, application logic and tests now. Next, isolate persistence, domain models, validation, game rules, curriculum and views using explicit interfaces.
- Keep the public site free of private records, access credentials and API keys. Public artwork is intentional; personal records are not.
- Before enabling cloud data, choose a supported authenticated backend, establish authorization rules, private per-user storage, export, deletion and recovery, and test failure handling.
- Establish one source of truth for real progression. The current assistant registry remains separate until the exchange is verified.
- Assistant integration must use a supported, authorized mechanism. Do not impersonate a live assistant, silently send personal notes, or label manual exchange as sync.
- Provide a usable offline/manual fallback.

## Release gate
- Regression tests for migration, backups, rollback, invalid data, XP duplication, confirmed achievements, private-data isolation, free-day behavior and all primary navigation.
- Browser end-to-end testing on small mobile viewports and Safari/iOS, including accessibility, safe areas, forms, image loads and offline/error states.
- Test authentic assistant exchange with non-sensitive sample data, permissions, failure cases and duplicate messages before claiming integration.
- Check every listed feature against the user-approved game constitution. No fake completion or unverified deployment claims.
- The production branch remains stable until a coherent release meets these criteria. If a capability is unavailable, state the limitation and retain a working fallback.

## Current baseline
The first refactor extracts CSS and JavaScript without changing application behavior and adds a repeatable smoke test. These are logic tests in a simulated DOM, not browser end-to-end tests.
