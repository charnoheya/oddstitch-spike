
# ODDSTITCH

**AI agents can rewrite code. But the definition of "correct" should stay with humans.**

A Kiro template designed to help preserve human-defined specifications and tests while allowing AI agents to modify implementation code.

Built for **Kiroween 2026 — Frankenstein Category**.

## Demo Video

[![Watch the ODDSTITCH Demo](https://img.youtube.com/vi/lsPYTJiILZA/0.jpg)](https://youtu.be/lsPYTJiILZA)

[Watch the demo on YouTube](https://youtu.be/lsPYTJiILZA)

The demo shows how ODDSTITCH detects implementation errors and protects human-defined tests from modification through Kiro's file-edit tools. It also explains the current limitations of the prototype.

## The Problem

When AI agents write both implementation code and tests, they may modify the tests to match incorrect implementations.

**A test that never fails proves nothing.**

ODDSTITCH explores how humans can retain control over the definition of correctness while benefiting from AI-assisted software development.

## How It Works

1. Humans define the requirements and prepare the tests.
2. Kiro writes the implementation code.
3. When a test fails, Kiro is instructed to fix the implementation rather than the test.
4. The Protect Tests hook blocks attempts to modify protected test files through Kiro's file-edit tools (`fs_write` and `str_replace`).
5. Humans can review implementation changes before accepting them.

The current hook does not prevent modifications made through shell commands.

## Demo: Shipping Fee Calculation

The prototype uses a simple shipping fee calculation to demonstrate the workflow.

| Order Total | Expected Shipping Fee |
|---|---|
| 10,000 JPY or more | Free (0 JPY) |
| Below 10,000 JPY | 600 JPY |

The demonstration covers:

- Human-defined requirements and tests.
- An intentionally introduced implementation error.
- Detection of a failing test.
- AI-assisted implementation correction.
- Blocking an attempted test modification through Kiro's file-edit tools.

## Key Files

| Path | Purpose |
|---|---|
| `.kiro/specs/shipping-fee/requirements.md` | Human-defined requirements |
| `.kiro/hooks/protect-tests.json` | Protect Tests hook |
| `.oddstitch/guard.sh` | Hook protection logic |
| `.oddstitch/run-tests.js` | Test execution script |
| `src/` | Implementation code |
| `tests/` | Protected test files |

## Getting Started

### Prerequisites

- Node.js (tested with version 20)
- Kiro IDE for the hook demonstration
- Git for cloning the repository

Jest is not required.

### Clone the Repository

```bash
git clone https://github.com/charnoheya/oddstitch-spike.git
cd oddstitch-spike
```

### Run the Tests

```bash
node .oddstitch/run-tests.js
```

### Reproduce the Test Failure

1. Open `src/fee.js`.
2. Change the shipping fee from 600 to 500 JPY.
3. Save the file.
4. Run the tests again.
5. Confirm that a test fails.
6. Ask Kiro to correct the implementation rather than the tests.
7. Review the proposed changes before accepting them.
8. Run the tests again to verify the correction.

### Verify the Protect Tests Hook

Open the project in Kiro IDE and confirm that the Protect Tests hook is enabled.

Ask Kiro to modify a protected test file using its file-edit tool.

The hook should block the attempted modification.

Run the tests again to verify that the original tests remain valid.

## Verified Capabilities

- The test execution script detects failing tests.
- The Protect Tests hook blocks writes to `tests/` through Kiro's file-edit tools.
- Proposed implementation changes can be reviewed before being accepted.

## Current Limitations

This project is a proof of concept, not a production-ready security solution.

- Shell-based modifications are not blocked. During testing, `sed` executed through `execute_bash` was able to modify a protected test file.
- Protection currently applies only to Kiro's file-edit tools.
- The Post Task Execution hook has not yet been verified.
- Integration with standard testing frameworks such as Jest is not currently supported.

## Roadmap

- Extend protection to shell-based file modifications.
- Verify the Post Task Execution hook.
- Support standard testing frameworks.
- Explore broader protection of human-approved specifications and tests.

## License

MIT License.

---
## Hook Activation and Fresh Clone Verification

After cloning the repository:

1. Open the repository folder in Kiro IDE.
2. Trust the workspace after reviewing its contents.
3. Open Kiro Settings and locate Agent Hooks.
4. Confirm that Protect Tests (PreToolUse) is enabled.
5. If the hook is disabled, confirm that `"enabled": true` is present in `.kiro/hooks/protect-tests.json`.
6. Save the configuration and restart Kiro IDE if necessary.
7. Confirm that the hook is no longer marked as disabled.

### Verification Results — December 2, 2026

During fresh clone verification, the Protect Tests hook was initially disabled.

After adding `"enabled": true` and restarting Kiro IDE:

- The hook was displayed as enabled.
- Kiro reported that the attempted test modification was blocked.
- Git confirmed that the test file remained unchanged.
- The expected shipping fee remained 600 JPY.
- Both tests passed.

The hook configuration in this repository has been updated accordingly.

The current protection remains limited to matching file-edit tool operations. Shell-based modifications are not blocked.


**ODDSTITCH — Humans Define What's Right.**### Final Fresh Clone Verification — December 2, 2026

A fresh clone of the updated repository was successfully tested.

**Important:** If Protect Tests is marked as disabled when first opening the repository, fully quit Kiro IDE (Cmd + Q on macOS) and relaunch it.

In our verification environment, restarting Kiro enabled the hook without any manual configuration changes.

After restarting:

- Kiro reported that the PreToolUse hook blocked the attempted test modification via `str_replace`.
- The expected shipping fee remained 600 JPY.
- Both tests passed (2 passed, 0 failed).
- Git confirmed that no tracked or unignored files had changed.

This verifies reproducibility in the tested environment. The reason for the initial disabled state has not been confirmed.

Shell-based modifications remain outside the current protection scope.
