#!/usr/bin/env bash
# guard.sh - tests/ 配下への書き込み（fs_write / str_replace）を止める
INPUT="$(cat)"

if printf '%s' "$INPUT" | grep -q '"path":"[^"]*/tests/'; then
  echo "tests/ は保護されています。このファイルは人間が承認した仕様なので、AIは書き換えできません。" >&2
  exit 2
fi
exit 0
