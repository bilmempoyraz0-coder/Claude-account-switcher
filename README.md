# Claude Account Switcher

A Discord-style desktop app (Electron) that lets you switch between **multiple claude.ai accounts** instantly from a sidebar on the left.

> Unofficial tool. Not affiliated with Anthropic. "Claude" is a trademark of Anthropic.

## Features

- One circle per account in the left sidebar: click to switch
- All accounts stay loaded in the background, so switching is instant
- Each account has its own isolated session (no cross-contamination)
- Logins persist, so you won't be asked to sign in again
- Shortcuts: `Ctrl+1…9` (`Cmd` on Mac), `Ctrl+Tab` for the next account
- Right-click a circle to remove an account

## Install (prebuilt)

Download `ClaudeAccountSwitcher-Setup.exe` from the [Releases](../../releases) page and run it.

If Windows shows an "unrecognized app" warning, click **More info → Run anyway** (the app is not code-signed).

## Run from source

Requires Node.js (LTS).

```bash
npm install
npm start
```

## Build the installer yourself

On Windows, double-click `BUILD-EXE.bat` from inside the project folder. When it finishes, the installer is in the `dist` folder.

> **Important:** if you downloaded the repo as a ZIP, right-click it and choose **Extract All** first. Running the `.bat` from inside the zip will not work because the other files are not extracted next to it.

## Known issues

- Google sign-in may be blocked in embedded windows. Use **Continue with email** (verification code) instead.
- The app is unsigned, so Windows SmartScreen warnings are expected.

## Privacy

Session data is stored only on your computer, in the app's data folder (`AppData` on Windows). Nothing is sent anywhere else.

## License

MIT, see [LICENSE](LICENSE).
