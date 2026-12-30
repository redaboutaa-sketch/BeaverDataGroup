#!/usr/bin/env bash
# docker compose avec les bons fichiers, le bon .env et la version déployée. Ex. : scripts/compose.sh ps
source "$(dirname "$0")/lib.sh"
compose "$@"
