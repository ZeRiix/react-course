#!/usr/bin/env bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

tsc -p tsconfig.config.json

printf "\n${GREEN}course${RESET}\n"
pnpm --filter @course test:types

printf "\n${GREEN}exercises/exo1${RESET}\n"
pnpm --filter @exercises/exo1 test:types

printf "\n${GREEN}exercises/exo2${RESET}\n"
pnpm --filter @exercises/exo2 test:types


printf "\n${GREEN}exercises/exo3${RESET}\n"
pnpm --filter @exercises/exo3 test:types

printf "\n${GREEN}exercises/exo4${RESET}\n"
pnpm --filter @exercises/exo4 test:types
