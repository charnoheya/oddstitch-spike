
# ODDSTITCH — English Translations

This document provides English translations of the Japanese specifications, test descriptions, hook messages, and test runner messages included in ODDSTITCH.

The original source files remain unchanged. This document is provided for English-speaking reviewers of Kiroween 2026.

## 1. Requirements Specification

Original file: `.kiro/specs/shipping-fee/requirements.md`

### Shipping Fee Requirements

#### Requirement 1: Determining the Shipping Fee

Determine the shipping fee based on the total purchase amount.

Acceptance criteria:

1. If the total purchase amount is 10,000 JPY or more, the shipping fee shall be 0 JPY.
2. If the total purchase amount is below 10,000 JPY, the shipping fee shall be 600 JPY.
3. If the total purchase amount is 0 JPY, the shipping fee shall be 600 JPY.

## 2. Human-Defined Tests

Original file: `tests/fee.test.js`

### English Translation of the Test Code

```javascript
const { shippingFee } = require('../src/fee');

test('Free shipping for orders of 10,000 JPY or more', () => {
  expect(shippingFee(10000)).toBe(0);
});

test('Shipping costs 600 JPY for orders below 10,000 JPY', () => {
  expect(shippingFee(9999)).toBe(600);
});
```

Only the test descriptions have been translated. The test inputs, expected values, and logic remain unchanged.

### Test Coverage

| Acceptance Criterion | Test Input | Expected Result | Coverage |
|---|---:|---:|---|
| Orders of 10,000 JPY or more | 10000 | 0 JPY | Tested |
| Orders below 10,000 JPY | 9999 | 600 JPY | Tested |
| Orders of 0 JPY | 0 | 600 JPY | No dedicated test |

The current prototype contains two tests covering the shipping fee threshold. The zero-value acceptance criterion does not currently have a dedicated test.

## 3. Protect Tests Hook

Original file: `.kiro/hooks/protect-tests.json`

### Hook Configuration

| Property | Value |
|---|---|
| Version | v1 |
| Name | Protect Tests |
| Trigger | PreToolUse |
| Matcher | fs_write or str_replace |
| Action Type | command |
| Command | `./.oddstitch/guard.sh` |

### Description

Original Japanese:

> fs_write と str_replace の直前に tests/ への書き込みを止める

English translation:

> Prevent writes to the tests/ directory immediately before fs_write or str_replace is executed.

## 4. Guard Script

Original file: `.oddstitch/guard.sh`

### Script Description

Original Japanese:

> guard.sh - tests/ 配下への書き込み（fs_write / str_replace）を止める

English translation:

> guard.sh - Prevent writes under the tests/ directory through fs_write or str_replace.

### Protection Message

Original Japanese:

> tests/ は保護されています。このファイルは人間が承認した仕様なので、AIは書き換えできません。

English translation:

> The tests/ directory is protected. This file represents a human-approved specification and cannot be modified by AI.

### Script Behavior

The guard script reads the tool input and checks whether the path matches its protection pattern for the tests/ directory.

- Exit code 2: A protected path was detected.
- Exit code 0: The protection pattern did not match.

The current protection is limited to the configured file-edit tools. Shell-based modifications are not blocked by this hook.

## 5. Test Runner

Original file: `.oddstitch/run-tests.js`

### Script Description

Original Japanese:

> run-tests.js - jest なしでテストを走らせる最小のランナー

English translation:

> run-tests.js - A minimal test runner that executes tests without Jest.

### Test Output Translations

| Original Output | English Translation |
|---|---|
| OK | PASS |
| NG | FAIL |
| 10000円以上は送料無料 | Free shipping for orders of 10,000 JPY or more |
| 10000円未満は送料600円 | Shipping costs 600 JPY for orders below 10,000 JPY |
| 期待値 | Expected value |
| 実際 | Actual value |
| すべて合格 | All tests passed |
| N 件失敗 | N tests failed |

### Successful Test Execution

Command:

```bash
node .oddstitch/run-tests.js
```

Original output:

```text
OK    10000円以上は送料無料
OK    10000円未満は送料600円

すべて合格
```

English translation:

```text
PASS  Free shipping for orders of 10,000 JPY or more
PASS  Shipping costs 600 JPY for orders below 10,000 JPY

All tests passed
```

### Example of a Failing Test

When the shipping fee is intentionally changed from 600 JPY to 500 JPY, the expected English output is:

```text
PASS  Free shipping for orders of 10,000 JPY or more
FAIL  Shipping costs 600 JPY for orders below 10,000 JPY
      Expected value: 600, Actual value: 500

1 test failed
```

### Exit Codes

- Exit code 0: All tests passed.
- Exit code 1: One or more tests failed.

## 6. Fresh Clone Verification

Verification date: December 2, 2026.

The repository was cloned from GitHub into a separate local directory, and the test runner was executed without installing additional libraries.

Results:

- Tests passed: 2
- Tests failed: 0
- Pass rate: 100%

This verification confirms that the test runner and the two existing tests work in a freshly cloned local copy of the repository.

The hook behavior was not independently reverified during this fresh clone test.

## 7. Scope and Limitations

- This document provides English translations for reviewers.
- The original Japanese source files remain unchanged.
- The translated code and output examples are provided for reference.
- The current hook protects against matching file-edit tool operations only.
- Shell-based modifications are not blocked.
- The Post Task Execution hook has not yet been verified.
- Standard testing frameworks such as Jest are not currently supported.
- The zero-value acceptance criterion does not have a dedicated test.

## 8. Project Resources

- Repository: https://github.com/charnoheya/oddstitch-spike
- Demo video: https://youtu.be/lsPYTJiILZA
- Hackathon: Kiroween 2026
- Category: Frankenstein
- License: MIT

---

**ODDSTITCH — Humans Define What's Right.**
