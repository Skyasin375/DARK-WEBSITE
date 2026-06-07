---
  name: Vite workflow port detection fix
  description: How to fix Replit workflow system failing to detect Vite dev server port
  ---

  ## Problem
  When `restart_workflow` is called for a Vite/React artifact, the workflow keeps failing with "DIDNT_OPEN_A_PORT" even though the Vite server starts and binds correctly (HTTP 200 confirmed manually). The Replit workflow system's port checker cannot detect the port.

  ## Root Cause
  The workflow system uses `pnpm --filter @workspace/<slug> run dev` as the run command. When pnpm spawns the Node.js child process, the workflow manager tracks pnpm's process group, NOT the Node.js child. Port detection fails because the workflow manager checks file descriptors of pnpm, which doesn't own the listening socket.

  Additionally, Vite 7.x closes the process when stdin gets EOF (via `process.stdin.on("end", parentSigtermCallback)`) unless `CI=true` is set.

  ## Fix
  1. Change the artifact.toml run command from pnpm to a direct `node` call:
     ```toml
     [services.development]
     run = "cd /home/runner/workspace/artifacts/<slug> && node dev-server.mjs"
     ```

  2. Create `artifacts/<slug>/dev-server.mjs` — a programmatic Vite server that:
     - Uses Vite's createServer() API directly
     - Ignores stdin EOF (process.stdin.resume() + on("end") handler)
     - Sets up SIGTERM/SIGINT handlers
     - Keeps event loop alive with setInterval

  3. Use a port in the "supported" range: 5000, 5173, 8000, 8080, etc. (NOT random high ports like 22814)

  4. Set `CI=true` in artifact.toml [services.env] to prevent Vite from exiting on stdin EOF

  5. IPv6 (`::`) is NOT supported in this Replit container — use `0.0.0.0` for host binding.

  **Why:** The workflow manager identifies ports via the process that directly owns the listening socket. When pnpm is the parent, the socket belongs to the pnpm-spawned node child, which the workflow manager can't see. Running node directly makes node the tracked process.
  