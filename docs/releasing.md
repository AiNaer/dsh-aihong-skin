# Release checklist

1. Review the artwork terms, third-party notices and media permissions. Confirm the version, host compatibility, single registration and installer examples. Never include design archives or private records in the published tarball.
2. In a clean checkout with no adjacent development repository run `pnpm install --frozen-lockfile` and `pnpm check`. Review the generated files. Run `pnpm pack` and check its contents and SHA-256.
3. Create separate disposable DSH homes. Use the Desktop CLI with the desktop profile after initializing and fully quitting the isolated app. Use the normal Web profile for Web. Install just the archive. Verify light/dark cards, settings, persistence, repeated switching, chat, narrow layouts and uninstall. Keep screenshots free of actual workspace paths or personal messages.
4. Check README links, `screenshots.json`, translations, repository identity and tarball allowlist. Record the exact versions and any warnings. The package source is [AiNaer/dsh-aihong-skin](https://github.com/AiNaer/dsh-aihong-skin).
5. After separate release approval, publish the reviewed revision, tag and archive. Verify the exact GitHub install and npm version before advertising either. Only then enable topic-based discovery and submit catalog entries.
