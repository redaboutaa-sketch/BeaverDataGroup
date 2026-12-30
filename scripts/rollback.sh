#!/usr/bin/env bash
# Remet en service la version précédente (ou l'étiquette donnée). La base n'est pas modifiée : les migrations
# doivent rester compatibles avec la version précédente ; sinon, voir scripts/restore.sh.
source "$(dirname "$0")/lib.sh"
current="$(release_get CURRENT)"; target="${1:-$(release_get PREVIOUS)}"
[[ -n "$target" ]] || die "aucune version précédente enregistrée"
for i in api web; do docker image inspect "beaverdatagroup/$i:$target" >/dev/null 2>&1 || die "image beaverdatagroup/$i:$target absente : git switch --detach $target && scripts/build.sh"; done
scripts_dir="$(dirname "$0")"; "$scripts_dir/backup.sh" avant-retour
BDG_TAG="$target" compose up -d --wait --wait-timeout 180
"$scripts_dir/healthcheck.sh" --local || die "la version $target ne répond pas correctement"
printf 'CURRENT=%s\nPREVIOUS=%s\nSHA=%s\nDEPLOYED_AT=%s\n' "$target" "$current" "$target" "$(date -Is)" > "$RELEASE_FILE"
log "version $target en service (précédente : $current)"
