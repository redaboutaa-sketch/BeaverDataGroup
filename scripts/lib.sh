#!/usr/bin/env bash
# shellcheck disable=SC2034
# Fonctions communes, à sourcer. BDG_STACK=beaverdatagroup-val vise la pile de validation.
set -Eeuo pipefail
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export BDG_STACK="${BDG_STACK:-beaverdatagroup}"
RUNTIME_DIR="$REPO_DIR/runtime"
SECRETS_DIR="$REPO_DIR/secrets"
RELEASE_FILE="$RUNTIME_DIR/$BDG_STACK.release"
BACKUP_ROOT="${BDG_BACKUP_DIR:-/opt/backups/beaverdatagroup}"
# shellcheck disable=SC2034
GITHUB_REPO="redaboutaa-sketch/BeaverDataGroup"
if [[ "$BDG_STACK" == beaverdatagroup ]]; then
  ENV_FILE="$REPO_DIR/.env"; OVERLAY=docker-compose.prod.yml
else
  ENV_FILE="$RUNTIME_DIR/$BDG_STACK.env"; OVERLAY=docker-compose.test.yml
fi

log() { printf '%s %s\n' "$(date '+%F %T')" "$*"; }
die() { log "ERREUR : $*" >&2; exit 1; }
need_env() { [[ -f "$ENV_FILE" ]] || die "$ENV_FILE absent (scripts/init-env.sh)"; }
env_get() { sed -n "s/^$1=//p" "$ENV_FILE" | tail -1; }
release_get() { if [[ -f "$RELEASE_FILE" ]]; then sed -n "s/^$1=//p" "$RELEASE_FILE" | tail -1; fi; }
running() { [[ "$(docker inspect -f '{{.State.Running}}' "$1" 2>/dev/null)" == true ]]; }
compose() {
  need_env
  BDG_TAG="${BDG_TAG:-$(release_get CURRENT)}"; export BDG_TAG="${BDG_TAG:-aucune}"
  docker compose --env-file "$ENV_FILE" -f "$REPO_DIR/docker-compose.yml" -f "$REPO_DIR/$OVERLAY" "$@"
}
psql_db() { docker exec -i "$BDG_STACK-db" psql -X -q -v ON_ERROR_STOP=1 -U beaverdatagroup -d beaverdatagroup "$@"; }
COUNTS="select 'contenus=' || (select count(*) from content_items) || ' prospects=' || (select count(*) from leads) || ' diagnostics=' || (select count(*) from diagnostics) || ' comptes=' || (select count(*) from auth_users)"
