---
name: release
description: Prepare a versioned frontend release for HA-Dashboard when the user requests a release, version bump or release PR. Follow the requested scope for local preparation and publication.
---

# Release HA-Dashboard

1. Check the current branch, working tree and changes since the last release on `main`. Use the version in the root `package.json` on `main` as the baseline. If the release is already in progress, reuse its branch and version. Keep unrelated work out of the release.
2. Choose the next version from the changes. Increment the major number for incompatible changes, minor for new backward-compatible features, or patch for fixes. Reset lower numbers to zero. If unsure, ask the user which number to increment before changing the version.
3. Create or reuse a branch named exactly after the target version with hyphens, such as `1-0-0` for `1.0.0`. Use no prefix. Set the root `package.json` version to the dotted number without a leading `v`.
4. Update `CHANGELOG.md` in English. Keep one document title and insert the newest release directly below it. Update an existing entry for the same version in place. Use short bullets about changes users will notice. Include operational details such as required environment variables, migrations or companion versions when they affect setup or behavior. Never include secret values. Use the actual release date in `DD.MM.YYYY` format.

```markdown
# Frontend changelog

## Release 1.0.0

- Open either version tile in More to read release notes.

Date: 31.12.2027
```

5. Check that the branch, package version and newest changelog entry agree. Run `yarn lint`, `yarn typecheck`, `yarn build`, `yarn test --runInBand` and `git diff --check`. Resolve failures before publishing. Respect requests for local work only.
6. When publication is requested, commit the intended changes and push the release branch. Then open a pull request against `main` or update the existing one for this branch. Use an English title in the form `v1.0.0 Short description`. In the English PR body, briefly explain the main changes, their impact, any rollout requirements and how they were verified. Return the PR link. Leave merging to the user unless explicitly requested.
