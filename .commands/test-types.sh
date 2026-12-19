#!/usr/bin/env bash

GREEN='\033[32m'
RESET='\033[0m'

set -euo pipefail

tsc -p tsconfig.config.json

printf "\n${GREEN}course${RESET}\n"
pnpm --filter course test:types

printf "\n${GREEN}exercises/exo1${RESET}\n"
pnpm --filter @exercises/exo1 test:types

printf "\n${GREEN}exercises/exo2${RESET}\n"
pnpm --filter @exercises/exo2 test:types

printf "\n${GREEN}exercises/exo3${RESET}\n"
pnpm --filter @exercises/exo3 test:types

printf "\n${GREEN}exercises/exo4${RESET}\n"
pnpm --filter @exercises/exo4 test:types

printf "\n${GREEN}exercises/exo5${RESET}\n"
pnpm --filter @exercises/exo5 test:types


printf "\n${GREEN}exercises/exo6${RESET}\n"
pnpm --filter @exercises/exo6 test:types


printf "\n${GREEN}exercises/exo7${RESET}\n"
pnpm --filter @exercises/exo7 test:types

printf "\n${GREEN}exercises/exo8${RESET}\n"
pnpm --filter @exercises/exo8 test:types


printf "\n${GREEN}exercises/exo9${RESET}\n"
pnpm --filter @exercises/exo9 test:types


printf "\n${GREEN}exercises/exo10${RESET}\n"
pnpm --filter @exercises/exo10 test:types
