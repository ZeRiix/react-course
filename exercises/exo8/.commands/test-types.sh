#!/usr/bin/env bash
set -euo pipefail

tsc -p frontend/tsconfig.json
tsc -p backend/tsconfig.json
tsc -p tsconfig.config.json
