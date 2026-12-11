# Browser CI infrastructure

CI-BROWSER-E01 evaluates a Linux amd64 image for Playwright 1.62.1 and Chromium headless shell (revision 1234). It is an experimental, opt-in image. The build pins the Node 24 Debian Bookworm image by platform digest and installs the browser through the Playwright lockfile. The Debian repository security and package state can change between builds. Published digests identify the exact tested image.

## Build and check

```sh
docker build --platform linux/amd64 -t chromium-pilot images/chromium
docker run --rm --network none --init --shm-size 1g chromium-pilot node smoke.cjs
docker run --rm --network none --init --shm-size 1g -e EXPECT_PLAYWRIGHT=0.0.0 chromium-pilot node smoke.cjs
docker run --rm --network none --init --shm-size 1g -e EXPECT_HEADING=Incorrect chromium-pilot node smoke.cjs
```

The last two commands must exit nonzero. The image runs as the non-root Node user. It contains the Node toolchain, Playwright, Chromium headless shell and Playwright's Linux libraries and fonts. For integration, install consumer npm dependencies from its lockfile. Before running, compare its Playwright version and expected browser revision with the tested image. Run only the browser command inside the image. Mount the files it needs, use a temporary writable directory and pass only explicitly needed environment variables. Leave credentials and workflow control on the host.

## Pilot publication and maintenance

The owner dispatches `browser-pilot.yml` from `main` with the exact, reviewed head SHA of PR #1. The build job constructs the four-file generic context, runs smoke checks and inspects layers. The publication job transfers the audited image by artifact checksum and pushes a single versioned tag with a short-lived token. The registry package starts private if GHCR applies its default visibility. Verify the audit before the owner changes it to Public. The `compare` dispatch takes the published digest and pulls using an empty Docker configuration.

Reference the tested digest in CI. To roll back, revert the image reference to its previous tested digest or restore the runner's Playwright installation step. For a new candidate, update the pinned base and Playwright lockfile, check prerequisite libraries and the browser revision, then test and publish with a fresh versioned tag. Review upstream security updates when maintaining an adopted image. Run another pilot before introducing a new browser family.
