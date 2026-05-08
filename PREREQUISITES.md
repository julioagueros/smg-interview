# Prerequisites

Install these before the interview. The session starts with `npm install && npm run dev` — if your environment is not set up, you will lose time.

---

## Required on All Platforms

| Tool | Minimum Version | How to check |
|------|----------------|--------------|
| **Node.js** | 18.17.0 | `node --version` |
| **npm** | 9.0.0 | `npm --version` |
| **Git** | Any recent | `git --version` |

**Get Node.js:** [https://nodejs.org](https://nodejs.org) — install the **LTS** release.  
npm is bundled with Node.js. No separate install needed.

> If you manage multiple Node versions, [nvm](https://github.com/nvm-sh/nvm) (Mac/Linux) or
> [nvm-windows](https://github.com/coreybutler/nvm-windows) (Windows) is recommended.

---

## Native Build Tooling (required for the database module)

This project uses `better-sqlite3`, a native Node.js addon. It compiles during `npm install`
using your platform's C++ build toolchain. **If this toolchain is missing, `npm install` will fail.**

---

### macOS

**Requirement:** Xcode Command Line Tools

```bash
xcode-select --install
```

A dialog will appear asking you to install. Click **Install** (not "Get Xcode").  
Installation takes 2–5 minutes.

**Verify:**
```bash
xcode-select -p
# Should print something like: /Library/Developer/CommandLineTools
```

**Note:** If you have Xcode.app already installed, the command line tools are included. You can skip this step.

---

### Windows

**Requirement:** Python 3 + Visual Studio Build Tools (C++ workload)

**Option A — Automated (recommended):**

Run this in an **Administrator** PowerShell:
```powershell
npm install --global windows-build-tools
```
This installs both Python and the MSVC compiler. Takes 5–15 minutes.

**Option B — Manual:**

1. **Python 3:** Download from [python.org](https://www.python.org/downloads/) or the Microsoft Store.  
   During install, check **"Add Python to PATH"**.

2. **Visual Studio Build Tools:**  
   Download from [https://aka.ms/vs/17/release/vs_buildtools.exe](https://aka.ms/vs/17/release/vs_buildtools.exe).  
   In the installer, select: **Desktop development with C++**.  
   You do **not** need the full Visual Studio IDE.

**Verify:**
```powershell
python --version   # Python 3.x.x
node -e "require('node-gyp'); console.log('ok')"
```

**Windows-specific note:** Use **PowerShell** or **Git Bash**, not Command Prompt. nvm-windows
requires Node.js to be installed via nvm-windows itself (not a separate installer) to avoid
PATH conflicts.

---

### Linux (Ubuntu / Debian)

```bash
sudo apt-get update
sudo apt-get install -y build-essential python3
```

**Verify:**
```bash
gcc --version
python3 --version
```

---

### Linux (Fedora / RHEL / CentOS)

```bash
sudo dnf install -y gcc gcc-c++ make python3
```

---

### Linux (Arch)

```bash
sudo pacman -S base-devel python
```

---

## Quick Verification

After installing prerequisites, run this to confirm native compilation works:

```bash
node -e "require('better-sqlite3')(':memory:').prepare('SELECT 1').get(); console.log('SQLite OK')"
```

You should see: `SQLite OK`

If you see an error mentioning `node-gyp`, `MSVS_VERSION`, `python`, or `xcode-select`, your build
toolchain is not set up correctly. Re-read the section for your platform above.

---

## Recommended (not required)

| Tool | Why |
|------|-----|
| [DB Browser for SQLite](https://sqlitebrowser.org) | GUI to inspect `interview.db` during the session |
| [VS Code](https://code.visualstudio.com) | Recommended editor; the repo includes no IDE-specific config, any editor works |
| VS Code extensions: **ESLint**, **Tailwind CSS IntelliSense**, **SQLite Viewer** | Quality-of-life during the session |

---

## If `npm install` Fails

1. **Check your Node version:** `node --version` — must be ≥ 18.17.0
2. **Run with verbose output:** `npm install --loglevel verbose 2>&1 | head -60`
3. **Platform-specific:** Look for errors mentioning `node-gyp`, `python`, or `MSBuild`
   — these point to a missing build toolchain (see your platform section above)
4. **Clear the npm cache:** `npm cache clean --force && npm install`
5. **Contact the interviewer** at least 24 hours before the session if the issue persists.

---

## Summary Checklist

- [ ] `node --version` prints 18.x or higher
- [ ] `npm --version` prints 9.x or higher
- [ ] Build toolchain installed for your platform (see above)
- [ ] `node -e "require('better-sqlite3')(':memory:').prepare('SELECT 1').get(); console.log('SQLite OK')"` prints `SQLite OK`
- [ ] (Optional) DB Browser for SQLite installed
