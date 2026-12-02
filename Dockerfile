# 1. Pin the base image to match @playwright/test in package.json
ARG PLAYWRIGHT_VERSION=1.64.1
FROM mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy ONLY dependency manifests first to leverage Docker layer caching
COPY package.json package-lock.json ./

# 4. Install exact locked dependencies + enforce a build-time version guard
ARG PLAYWRIGHT_VERSION=1.64.1
RUN npm ci \
    && node -e "const v = require('./node_modules/@playwright/test/package.json').version; if (v !== '${PLAYWRIGHT_VERSION}') { console.error('Playwright version mismatch:', v); process.exit(1); }"

# 5. Copy the test framework source code (features, pages, steps, config)
COPY . .

# 6. Pre-compile Playwright-BDD .feature files at build time
RUN npm run bddgen

# 7. Switch from root to the image's built-in non-root user for security
RUN mkdir -p /app/artifacts && chown -R pwuser:pwuser /app
USER pwuser

# 8. Default command executed when the container starts
CMD ["npx", "playwright", "test"]