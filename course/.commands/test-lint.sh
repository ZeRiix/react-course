#!/usr/bin/env bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

printf "\n${GREEN}oxlint${RESET}\n"
duplojs-oxlint --quiet "$@"

printf "\n${GREEN}eslint${RESET}\n"
duplojs-eslint --quiet "$@"