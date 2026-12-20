# Orbit Browser — Windows cloud-build project

This project includes a GitHub Actions workflow that builds a Windows installer and portable EXE on GitHub's Windows machines.

## What you need to do once
1. Create a free GitHub account (if you don't already have one).
2. Create a new repository named `orbit-browser`. Choose **Private** if you prefer.
3. Upload the contents of this folder to the repository, keeping the `.github/workflows/windows.yml` path.
4. Open the repository's **Actions** tab and allow GitHub Actions if prompted.
5. Open the workflow named **Build Orbit for Windows** and choose **Run workflow** (or wait for the first push build).
6. When the run finishes, open it and download the `Orbit-Browser-Windows` artifact.
7. Extract that downloaded artifact. It contains the installer and portable EXE.

The resulting Windows app does not require Node.js on your PC. GitHub does the build. GitHub may ask you to verify your account or enable Actions. This project has not yet been built/tested on Windows, so treat the first build as a test.

## Current features
Tabs, address/search bar, back, forward, reload, home page, basic keyboard shortcuts.

## Not included yet
AI provider connection, Proton VPN, sync, password manager, update system, and advanced tracker blocking. No VPN toggle is shown because a real VPN connection is not implemented.
