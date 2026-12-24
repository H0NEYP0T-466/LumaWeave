<h1 align="center">
  <a href="https://h0neyp0t-466.github.io/LumaWeave/"><img src="docs/banner.svg" width="100%" alt="LumaWeave — Draw with light using your hands"></a>
</h1>

<p align="center">
<img alt="license" src="https://img.shields.io/github/license/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=brightgreen">
<img alt="stars" src="https://img.shields.io/github/stars/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=yellow">
<img alt="forks" src="https://img.shields.io/github/forks/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=blue">
<img alt="issues" src="https://img.shields.io/github/issues/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=red">
<img alt="issues-pr" src="https://img.shields.io/github/issues-pr/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=orange">
<img alt="last-commit" src="https://img.shields.io/github/last-commit/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=purple">
<img alt="commit-activity/m" src="https://img.shields.io/github/commit-activity/m/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=teal">
<img alt="repo-size" src="https://img.shields.io/github/repo-size/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=blueviolet">
<img alt="languages/code-size" src="https://img.shields.io/github/languages/code-size/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=indigo">
<img alt="languages/top" src="https://img.shields.io/github/languages/top/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=critical">
<img alt="languages/count" src="https://img.shields.io/github/languages/count/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=success">
<img alt="discussions" src="https://img.shields.io/github/discussions/H0NEYP0T-466/LumaWeave?style=for-the-badge&color=blue">
<img alt="Contributions welcome" src="https://img.shields.io/badge/Contributions-Welcome-brightgreen?style=for-the-badge">
<img alt="Documentation" src="https://img.shields.io/badge/Docs-Available-green?style=for-the-badge&logo=readthedocs">
<img alt="Open source love" src="https://img.shields.io/badge/Open%20Source-%E2%9D%A4-red?style=for-the-badge">
</p>

Turn hand gestures into animated light trails, orbiting digits and linked halos with real-time webcam tracking in your browser.

[![Animated LumaWeave demo showing a ring of colored keys expanding into dotted trails and orbiting numbers](docs/preview.gif)](https://h0neyp0t-466.github.io/LumaWeave/docs/demo.mp4)

**[Watch the 12-second MP4 with sound](https://h0neyp0t-466.github.io/LumaWeave/docs/demo.mp4)** · [Try it with your camera](https://h0neyp0t-466.github.io/LumaWeave/)

The video shows Demo mode. In camera mode the same animation follows your hands.

## 🔗 Links

[Launch LumaWeave](https://h0neyp0t-466.github.io/LumaWeave/) · [Docs](#-usage-examples) · [Issues](https://github.com/H0NEYP0T-466/LumaWeave/issues) · [Contributing](CONTRIBUTING.md) · [Discussions](https://github.com/H0NEYP0T-466/LumaWeave/discussions)

## 📑 Table of Contents

[Installation](#-installation) · [Usage](#-usage-examples) · [Features](#-features) · [Files](#-folder-structure) · [Submodules](#-submodules) · [Contributing](#-contributing) · [License](#-license) · [Security](#-security) · [Conduct](#-code-of-conduct) · [Tech stack](#-tech-stack) · [Dependencies](#-dependencies--packages)

## 🚀 Installation

Open the [live app](https://h0neyp0t-466.github.io/LumaWeave/) in a recent Chromium browser. Allow camera access for live tracking. Select **Demo** to explore without a camera.

For local use, install Git and Python 3. The app serves its model and runtime locally with no package build.

```bash
git clone https://github.com/H0NEYP0T-466/LumaWeave.git
cd LumaWeave
python3 -m http.server 8741 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8741/). On Linux, running `bash start.sh` from the project directory starts a background server and opens Brave or the default browser.

## ⚡ Usage Examples

The percentage shows bytes received for the model, runtime and loader. Downloads run in parallel. If one stalls for 25 seconds or fails, the app retries that file up to three times after 1, 2 and 4 seconds. Progress can drop when a partial file restarts. At 100%, the tracker initializes.

The status shows GPU or CPU. LumaWeave tries WebGL 2 acceleration first and switches to CPU if initialization fails or tracking breaks. If automatic recovery fails, select **Retry camera**. For denied permissions, allow the camera in browser settings first.

Start with one palm facing the camera. Keep your wrist and fingertips visible. The status above the stage shows the number of hands detected.

| Action | Result |
| --- | --- |
| Spread your fingers, then close them | Expand the wheel, then draw its inner rings together |
| Rotate your wrist | Tilt the orbiting digits |
| Pinch thumb and index finger | Trigger a gold halo and sparks |
| Raise a second hand | Link both wheels with a moving wave |
| Select Demo and drag upward | Expand the wheel manually |
| Select Spectrum | Cycle through Plasma, Silver and Spectrum |
| Enable sound, then select Record | Capture the canvas and the loop where audio capture is supported |
| Select Stop & save | Download a WebM file |

**Stop camera** releases the camera. The app uses no microphone. If tracking stalls, check browser permissions, close other camera apps and try a brighter background light facing your hand.

### 🧪 Smoke test

With the local server running, use a Python environment with Playwright, Chromium and FFmpeg. The test uses a public [MediaPipe sample](https://storage.googleapis.com/mediapipe-tasks/hand_landmarker/woman_hands.jpg) as a simulated webcam.

```bash
python -m pip install playwright
python -m playwright install chromium
curl -fsSL https://storage.googleapis.com/mediapipe-tasks/hand_landmarker/woman_hands.jpg -o test-hands.jpg
python verify.py --test
```

Run `python verify.py --test --recovery` to simulate a failed model download and a tracking interruption. Expect two tracked hands and a WebM download. Omit `--test` to render the scripted demo to `LumaWeave.mp4`.

## ✨ Features

- Smoothed tracking of up to two hands with scale and wrist rotation.
- Procedural Canvas effects with three palettes and an optional synthesized loop.
- Local camera processing. See [MediaPipe’s notice](NOTICE) for performance and usage metrics.
- Fullscreen mode and browser recording.

## 📂 Folder Structure

```text
LumaWeave/
├── .github/             Issue forms and pull request template
├── .gitignore           Local media and test exclusions
├── .nojekyll            Static Pages publishing
├── index.html           Controls, styles and stage
├── lumaweave.js         Tracking, drawing and recording
├── loader.js            Download progress, retry and delegate selection
├── docs/                SVG banner, animation preview and MP4
├── light.ogg            Synthesized loop
├── hand.task            Pretrained hand model
├── tracker.mjs          MediaPipe Tasks Vision bundle
├── wasm/                Runtime loaders and binaries
├── start.sh             Linux launcher
├── verify.py            Browser test and preview renderer
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── LICENSE
└── NOTICE
```

## 📦 Submodules

No Git submodules. The model and browser runtime are bundled.

## 🤝 Contributing

Read the [contribution guide](CONTRIBUTING.md) for setup, testing and review steps.

## 📜 License

[Apache License 2.0](LICENSE) · [MediaPipe notice](NOTICE)

## 🛡 Security

Follow the [security policy](SECURITY.md) to report vulnerabilities privately.

## 📏 Code of Conduct

Participants follow the [Contributor Covenant v2.1](CODE_OF_CONDUCT.md).

## 🛠 Tech Stack

**Languages**
![JavaScript](https://img.shields.io/badge/JavaScript-language-235c69?style=for-the-badge) ![HTML5](https://img.shields.io/badge/HTML5-language-235c69?style=for-the-badge) ![CSS](https://img.shields.io/badge/CSS-language-235c69?style=for-the-badge) ![Python](https://img.shields.io/badge/Python-language-235c69?style=for-the-badge) ![Bash](https://img.shields.io/badge/Bash-language-235c69?style=for-the-badge)

**Frameworks & libraries**
![MediaPipe](https://img.shields.io/badge/MediaPipe-Vision-235c69?style=for-the-badge) ![Canvas](https://img.shields.io/badge/Canvas-2D-235c69?style=for-the-badge) ![WebAssembly](https://img.shields.io/badge/WebAssembly-web-235c69?style=for-the-badge)

**Databases**
None. Camera frames are processed in memory.

**DevOps / CI / Tools**
![Git](https://img.shields.io/badge/Git-VCS-235c69?style=for-the-badge) ![Playwright](https://img.shields.io/badge/Playwright-test-235c69?style=for-the-badge) ![FFmpeg](https://img.shields.io/badge/FFmpeg-media-235c69?style=for-the-badge)

**Cloud / Hosting**
![GitHub](https://img.shields.io/badge/GitHub-Pages-235c69?style=for-the-badge)

## 📦 Dependencies & Packages

### Runtime dependencies

[![@mediapipe/tasks-vision](https://img.shields.io/badge/%40mediapipe%2Ftasks--vision-1.5.0-235c69?style=for-the-badge)](https://www.npmjs.com/package/@mediapipe/tasks-vision/v/1.5.0)
[![Hand Landmarker](https://img.shields.io/badge/Hand%20Landmarker-float16%20v1-235c69?style=for-the-badge)](https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task)

The browser supplies Canvas 2D, WebAssembly, getUserMedia, captureStream and MediaRecorder. No npm installation is needed.

### Dev/build/test dependencies

[![Python](https://img.shields.io/badge/Python-3-235c69?style=for-the-badge)](https://www.python.org/)
[![playwright](https://img.shields.io/badge/playwright-1.64.1-235c69?style=for-the-badge)](https://pypi.org/project/playwright/)
[![Chromium](https://img.shields.io/badge/Chromium-headless-235c69?style=for-the-badge)](https://www.chromium.org/)
[![FFmpeg](https://img.shields.io/badge/FFmpeg-CLI-235c69?style=for-the-badge)](https://ffmpeg.org/)
[![curl](https://img.shields.io/badge/curl-CLI-235c69?style=for-the-badge)](https://curl.se/)

Playwright’s version is the local test version. FFmpeg prepares the camera fixture and encodes the optional preview.

### Peer and optional dependencies

[![Bash](https://img.shields.io/badge/Bash-launcher-235c69?style=for-the-badge)](https://www.gnu.org/software/bash/)
[![Brave](https://img.shields.io/badge/Brave-optional-235c69?style=for-the-badge)](https://brave.com/)
![xdg-open](https://img.shields.io/badge/xdg--open-fallback-235c69?style=for-the-badge) ![Node.js](https://img.shields.io/badge/Node.js-syntax%20check-235c69?style=for-the-badge)

The Linux shortcut uses Bash, curl, grep, nohup, Python 3 and Brave or xdg-open. No peer packages are required.

<p align="center">Made with ❤ by H0NEYP0T-466</p>
