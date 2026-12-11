# CI-BROWSER-E01 · Pilot evidence

Status: in progress.

The maintainer authorized a manual workflow on the default branch for this pilot and one audited, versioned package. [Decision](https://github.com/gmaranca/ci-infrastructure/pull/1#issuecomment-7632967072)

- Candidate inputs: Node 24 Bookworm slim Linux amd64 (digest pinned in Dockerfile), Playwright 1.62.1, Chromium headless shell revision 1234. Debian's package feed can move between builds.
- Official comparator: Playwright 1.62.1 Noble Linux amd64, manifest `sha256:c091b21d9fae78c76e85cd4356431e9b018402f172a214fc7d7a5e9a7e29d8ac`; 949,411,114 compressed layer bytes. Local manifest retrieval succeeded. Local blob retrieval failed with HTTP 403.
- A local Docker build pulled the pinned base and reached the locked npm install. Docker build DNS returned `EAI_AGAIN` resolving registry.npmjs.org. The build did not finish locally.

Hosted build, smoke, package audit, visibility, anonymous pull, comparative times and recommendation are pending.
