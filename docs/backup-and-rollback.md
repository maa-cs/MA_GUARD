# Backup and rollback

Production and the canonical GitHub `main` reference both resolved to `b3915d7349468e9b9a05c22b45c1d9e8d6d0d939`. The local `main` reference was older at `ed022c6` and belongs to a checkout whose configured origin is a different repository. The production source is the [successful GitHub Pages deployment from canonical main on 2 December 2026](https://github.com/maa-cs/MA_GUARD/actions/runs/46883189312). The public settings API did not expose the precise Pages configuration. Use the deployment run as source evidence and confirm the configured source in the repository settings before a future release.

The recovery branch `backup/ma-guard-legacy-v1` and tag `ma-guard-legacy-v1` were pushed to the canonical repository and resolve to the same commit. The working tree’s existing untracked image was left in place.

## Local recovery artifacts

The repository’s `.git/ma-guard-recovery/` contains `source.zip`, `legacy.bundle`, `SHA256SUMS.txt`, and separate restored trees. Git metadata is outside the published site. Source ZIP SHA-256 is `EDCFEBC9354ECDB2722C47C529D4D5C774E387710FAEE48FC941B59D54E172E5`. Bundle SHA-256 is `019C7F3DD2B71EAD282F286DF7C7CCF391D5DC27C41A56D7D4E3BD59D1F26BE6`. The baseline has no tracked LFS configuration or package manifest.

In a separate working directory, verify and restore the artifacts with the following commands.

```powershell
Get-FileHash -Algorithm SHA256 source.zip,legacy.bundle
git bundle verify legacy.bundle
git clone -b backup/ma-guard-legacy-v1 legacy.bundle ma-guard-restored
git -C ma-guard-restored rev-parse HEAD
git -C ma-guard-restored status --porcelain
Expand-Archive -LiteralPath source.zip -DestinationPath ma-guard-extracted
```

The bundle verified as complete and its separate checkout returned the expected SHA with a clean status. Archive, checkout, and live HTML, CSS, JavaScript and portrait hashes matched after normalizing text line endings.

## Future production rollback

Identify the deployment introduced by the approved release and restore the baseline through a reviewed revert on canonical `main`. For a merge commit, use `git revert -m 1 <release-merge-sha>` on a rollback branch, then review the result against the recovery tag. For a fast-forward release, review and revert its commits in reverse order. Keep approved changes that were made after the release in the review scope. Confirm the Pages run and verify English, Arabic, appearance switching, navigation and CV access on the live site. The restoration was exercised locally. A live rollback remains an approval-gated release operation. [GitHub Pages documentation](https://docs.github.com/en/pages)
