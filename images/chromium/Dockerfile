FROM node:24-bookworm-slim@sha256:987aaf3d2df4ec9686fff519d7a4f88b30843b1eed8576c14a045db49fcced96

LABEL org.opencontainers.image.source="https://github.com/gmaranca/ci-infrastructure"

ENV PLAYWRIGHT_BROWSERS_PATH=/opt/playwright-browsers

COPY package.json package-lock.json smoke.cjs /opt/browser-pilot/

RUN cd /opt/browser-pilot \
    && npm ci --ignore-scripts --no-audit --no-fund \
    && ./node_modules/.bin/playwright install --with-deps --only-shell chromium \
    && rm -rf /var/lib/apt/lists/* /root/.npm \
    && chmod -R a+rX /opt/playwright-browsers

USER node
WORKDIR /opt/browser-pilot
