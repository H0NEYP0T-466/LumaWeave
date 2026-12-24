# 🤝 Contributing to LumaWeave

Fork the repository, clone your fork and create a focused branch with `git switch -c fix/palm-jitter`. Run `bash start.sh --server` and visit http://127.0.0.1:8741/.

## 🧭 Before coding

Search existing issues. Use the bug form for reproducible problems and include browser, OS, expected behavior and steps. For new features, describe the gesture, user benefit, alternatives and performance costs. Keep camera imagery private.

## 🧪 Review checklist

- Use ES modules, descriptive names and consistent indentation. Keep camera lifecycle, pose calculations and drawing separate. Avoid editing generated MediaPipe files by hand.
- Run `node --input-type=module --check < lumaweave.js` and `bash -n start.sh`. There is no build or configured linter.
- Follow the README smoke test. Check permission denial, camera stop, one hand, two hands, pinch, Demo, fullscreen and recording. Watch for dropped frames and verify the recording plays.
- Add regression tests for fixes. Update the README when controls, dependencies or permissions change.
- Push your branch and open a pull request against main with a linked issue, test results and an anonymized screenshot for visual changes.
