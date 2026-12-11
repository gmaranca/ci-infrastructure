# CI-BROWSER-E01 · Generic benchmark

The maintainer authorized a manual default-branch bootstrap and one audited, versioned package. [Decision](https://github.com/gmaranca/ci-infrastructure/pull/1#issuecomment-7632967072)

- Bootstrap on `main`: `7190e4cd882d783b7e6440b8e2333c4814185e71`.
- Candidate built from PR #1: `0614a895b477c4db55b0398f647c7693fb80bb3d`.
- GHCR tag: `ghcr.io/gmaranca/ci-infrastructure/chromium:playwright-1.62.1-chromium-pilot.1`.
- GHCR digest: `sha256:603ecf9d269b70441174c9c2888f4712cb0075a47c3540964dfe24d2b7c7baeb`, 328,714,811 compressed layer bytes. Docker's local image size was 845,976,781 bytes.
- Official comparator: `mcr.microsoft.com/playwright:v1.62.1-noble@sha256:c091b21d9fae78c76e85cd4356431e9b018402f172a214fc7d7a5e9a7e29d8ac`, 949,411,114 compressed layer bytes.

The build took 25.79 s on hosted Linux, before audit, artifact transfer and publishing. The smoke ran as the non-root image user with networking disabled. A Playwright version mismatch and a deliberately incorrect rendered heading both failed as expected. The build used a four-file context and inspected the resulting image metadata, packages, directories and layer paths. GHCR served the pinned image anonymously to the comparison runner with an empty Docker configuration. [Build and publication](https://github.com/gmaranca/ci-infrastructure/actions/runs/48866144731)

| Environment | npm ci | Browser install or image pull | Smoke | Job elapsed | Node |
| --- | ---: | ---: | ---: | ---: | --- |
| Ubuntu 24.04 hosted runner | 1.63 s | 17.71 s | 1.25 s | 25 s | 24.22.3 |
| Official Playwright Noble | 1.11 s | 31.24 s | 0.75 s | 37 s | 24.18.1 |
| Chromium Bookworm candidate | 2.20 s | 14.11 s | 0.70 s | 24 s | 24.24.0 |

All three jobs ran once on fresh Ubuntu 24.04 amd64 runners and passed with Playwright 1.62.1, Chromium headless shell revision 1234 and reported browser version 151.0.7922.34. Job elapsed comes from Actions job start and end timestamps. It includes startup and cleanup. The jobs used no explicit image or npm cache. Node patch versions and OS libraries differed. All containerized smoke tests ran without network access after the image pull. [Hosted comparison](https://github.com/gmaranca/ci-infrastructure/actions/runs/48866769957)

Earlier local attempts encountered an HTTP 403 on an official image blob and a DNS resolution failure during the custom Docker build's npm install. Neither infrastructure failure reproduced in Actions; neither attempt contributed a time to the table.

The candidate cut the compressed transfer by about 65% compared with the official image. It saved 1 s of total job time versus the host in this single generic smoke comparison. This sample cannot distinguish that margin from runner or network variation. It provides no evidence of billed-minute savings. Retain the host setup for the generic workload unless repeated representative runs show a defensible improvement. The official image avoids maintaining a custom build if a container is needed and its pull overhead is acceptable.
