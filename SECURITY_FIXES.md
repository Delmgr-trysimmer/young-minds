# Security Fixes

## November 24, 2026 dependency update

- Updated Next.js and `eslint-config-next` to `^15.5.29`, keeping the application on Next.js 15.
- Raised PostCSS to `^8.5.23` and added a scoped Next.js override referencing that dependency because Next.js 15 still pins PostCSS 8.4.31. Remove the override when its upstream dependency is patched.
- Refreshed vulnerable indirect dependencies in `package-lock.json`, including the HTTP libraries used by SendGrid.
- Require Node.js 20.9 or newer for patched Sharp. The Docker builder and distroless runner now both use Node.js 24 and Debian 13, so their native dependencies use the same libc family.
- Fixed the contact route's undefined API-key variable and return a configuration error when `SENDGRID_API_KEY` is missing.

Install with `npm ci`, then run `npm audit`, `npm audit --omit=dev`, `npm run lint`, and `npm run build` before deployment.

Validation: both audits report zero vulnerabilities; the production build, standalone page/image/API checks, and SendGrid/Axios checks against a local HTTP stub passed. No external test email was sent. The changed contact route passes ESLint; full lint still reports existing `react/no-unescaped-entities` errors in unchanged UI files. Docker image execution was not tested because the local Docker Linux engine was unavailable.

The earlier response below is historical; the dependency versions and container images above supersede its deployment details.

# CVE-2025-66478 Response (historical)

## Summary

This document outlines the security updates and optimizations implemented in response to **CVE-2025-66478** (Remote Code Execution vulnerability in Next.js). The project has been upgraded to a patched version and hardened for production deployment with read-only filesystem support.

**Reference:** https://nextjs.org/blog/CVE-2025-66478

---

## Phase 1: Dependency Updates

### Files Changed

1. **`package.json`**
   - **Changed:** Upgraded `next` from `15.5.3` to `^15.5.7` (patched version)
   - **Changed:** Upgraded `eslint-config-next` from `15.5.3` to `^15.5.7` to match Next.js version
   - **Reason:** CVE-2025-66478 affects Next.js versions prior to 15.3.6, 15.4.8, 15.5.7, or 16.0.7+. Version 15.5.7+ contains the security patch.
   - **Note:** After updating `package.json`, run `npm install` to update `package-lock.json` and ensure versions are in sync.

### React Compatibility

- **No changes required:** React and React-DOM remain at `^18` as they are compatible with Next.js 15.5.7
- **Status:** No vulnerable canary versions detected

---

## Phase 2: Configuration & Dockerfile Hardening

### Files Changed

2. **`next.config.js`**
   - **Added:** `output: 'standalone'` configuration
   - **Reason:** Enables standalone output mode, which creates a minimal production build with only necessary dependencies. This reduces the attack surface and enables read-only filesystem deployment.

3. **`Dockerfile`** (NEW FILE)
   - **Created:** Production-optimized multi-stage Dockerfile with distroless base image
   - **Features:**
     - **Multi-stage build:** Two stages (builder, runner) to minimize final image size
     - **Note:** The deps stage was removed as it's unnecessary with standalone output mode
     - **Standalone output:** Leverages Next.js standalone mode for minimal dependencies
     - **Distroless base image:** Uses `gcr.io/distroless/nodejs18-debian11:nonroot` for maximum security
     - **Non-root user:** Runs as distroless nonroot user (UID 65532) by default - no shell, no package managers
     - **Minimal attack surface:** Distroless images contain only the application and runtime, no OS-level tools
     - **Environment variables:** Sets `NODE_ENV=production` and `NEXT_TELEMETRY_DISABLED=1`
     - **Read-only filesystem ready:** Structure supports Docker `--read-only` flag

---

## Verification Steps

### 1. Install Updated Dependencies

```bash
npm install
```

This will install Next.js 15.5.7+ and update the lock file.

### 2. Verify Next.js Version

```bash
npm list next
```

Expected output should show `next@15.5.7` or higher (e.g., `next@15.5.9`).

**Important:** Ensure `package-lock.json` is in sync with `package.json`. If you see version mismatch errors during Docker build, run `npm install` locally first to update the lock file.

### 3. Test Local Build

```bash
# Build the application
npm run build

# Start the production server
npm start
```

Verify the application runs correctly at `http://localhost:3000`.

### 4. Test Docker Build (Production)

```bash
# Build the Docker image
docker build -t young-minds-two:secure .

# Run with read-only filesystem (security hardening)
docker run -d \
  --name young-minds-two \
  --read-only \
  --tmpfs /tmp \
  --tmpfs /app/.next/cache \
  -p 3000:3000 \
  young-minds-two:secure

# Verify the application is running
curl http://localhost:3000

# Check logs
docker logs young-minds-two

# Cleanup
docker stop young-minds-two
docker rm young-minds-two
```

### 5. Verify Non-Root User

```bash
# Check that the container runs as non-root user
docker exec young-minds-two id

# Expected output should show (distroless nonroot user):
# uid=65532(nonroot) gid=65532(nonroot) groups=65532(nonroot)
```

**Note:** Distroless images don't have a shell, so some debugging commands may not work. Use `docker exec` with direct commands or inspect the container from the host.

### 6. Verify Standalone Output

```bash
# Inspect the built image
docker run --rm young-minds-two:secure ls -la /app

# Should see:
# - server.js (standalone server)
# - .next/static/ (static assets)
# - public/ (public files)
```

---

## Breaking Changes & Compatibility Notes

### CVE-2025-66478 Patch Impact

1. **No Breaking Changes:** The upgrade from Next.js 15.5.3 to 15.5.7 is a patch release and should not introduce breaking changes. However, thorough testing is recommended.

2. **Standalone Output Mode:**
   - The `output: 'standalone'` configuration changes the build output structure
   - The Dockerfile expects `.next/standalone` directory after build
   - If you have custom build scripts or CI/CD pipelines that reference `.next` structure, they may need updates

3. **Docker Runtime:**
   - The application runs as distroless `nonroot` user (UID 65532) instead of root
   - Distroless images have no shell, package managers, or OS-level tools - this enhances security but limits debugging
   - Ensure any volume mounts or file operations account for proper permissions (UID 65532)
   - Temporary directories (`/tmp`, `.next/cache`) must be writable via tmpfs when using `--read-only`

### Testing Checklist

- [ ] All pages and routes load correctly
- [ ] API routes function as expected
- [ ] Static assets are served properly
- [ ] Environment variables are accessible
- [ ] No console errors or warnings
- [ ] Docker container starts successfully
- [ ] Read-only filesystem mode works with tmpfs mounts
- [ ] Application runs as non-root user

---

## Security Improvements

1. **CVE-2025-66478:** ✅ Patched via Next.js 15.5.7+
2. **Attack Surface Reduction:** ✅ Standalone output mode removes unnecessary dependencies
3. **Principle of Least Privilege:** ✅ Application runs as non-root user (UID 65532, distroless nonroot)
4. **Immutable Filesystem:** ✅ Supports `--read-only` Docker flag to prevent malware injection
5. **Distroless Base Image:** ✅ Uses Google's distroless image - no shell, no package managers, minimal attack surface
6. **Telemetry Disabled:** ✅ `NEXT_TELEMETRY_DISABLED=1` set for privacy

---

## Deployment Recommendations

### Production Docker Run Command

```bash
docker run -d \
  --name young-minds-two \
  --read-only \
  --tmpfs /tmp:rw,noexec,nosuid,size=100m \
  --tmpfs /app/.next/cache:rw,noexec,nosuid,size=500m \
  --security-opt no-new-privileges:true \
  --cap-drop ALL \
  --cap-add NET_BIND_SERVICE \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  young-minds-two:secure
```

### Environment Variables

Ensure the following environment variables are set in production:
- `NODE_ENV=production`
- `NEXT_TELEMETRY_DISABLED=1`
- Any application-specific environment variables (database URLs, API keys, etc.)

---

## Additional Notes

- **Distroless Images:** The production image uses Google's distroless base image for maximum security. This means:
  - No shell access (`docker exec` with shell commands won't work)
  - No package managers or OS-level tools
  - Minimal attack surface (only Node.js runtime and your application)
  - For debugging, use `docker logs` or inspect from the host system
- **Regular Updates:** Monitor Next.js security advisories and update dependencies regularly
- **Dependency Scanning:** Consider integrating automated dependency scanning (e.g., `npm audit`, Snyk, Dependabot)
- **Image Scanning:** Scan Docker images for vulnerabilities before deployment
- **Monitoring:** Monitor application logs for suspicious activity post-deployment

---

## Rollback Procedure

If issues arise after deployment:

1. **Revert package.json:**
   ```bash
   git checkout HEAD~1 package.json
   npm install
   ```

2. **Revert next.config.js:**
   ```bash
   git checkout HEAD~1 next.config.js
   ```

3. **Rebuild and redeploy:**
   ```bash
   npm run build
   # Deploy previous version
   ```

**⚠️ WARNING:** Rolling back will re-introduce the CVE-2025-66478 vulnerability. Only rollback if absolutely necessary and ensure immediate remediation plan.

---

## Support

For questions or issues related to these security fixes:
- Next.js Security: https://nextjs.org/security
- CVE-2025-66478 Advisory: https://nextjs.org/blog/CVE-2025-66478

