# syntax=docker/dockerfile:1

# Must match the @playwright/test version in package.json exactly:
# the image ships the browser binaries this library version expects.
ARG PLAYWRIGHT_VERSION=1.61.1

# ---------------------------------------------------------------------------
# Stage 1: dependencies
# Isolated so source-only changes never invalidate the npm ci layer.
# ---------------------------------------------------------------------------
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble AS deps

WORKDIR /app

# Browsers are already baked into the base image; downloading them again
# during npm ci would add hundreds of MB to the layer for nothing.
# HUSKY=0 disables the git-hooks prepare script (no .git inside the image).
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 \
    HUSKY=0

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---------------------------------------------------------------------------
# Stage 2: runtime
# ---------------------------------------------------------------------------
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble AS runner

WORKDIR /app

ENV CI=true \
    HUSKY=0

COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json tsconfig.json playwright.config.ts global-setup.ts ./
COPY src ./src
COPY features ./features

# Run as the unprivileged user that ships with the Playwright image.
RUN mkdir -p reports .auth .features-gen test-results && chown -R pwuser:pwuser /app
USER pwuser

# `docker run <image> test:smoke` -> `npm run test:smoke`
ENTRYPOINT ["npm", "run"]
CMD ["test"]
