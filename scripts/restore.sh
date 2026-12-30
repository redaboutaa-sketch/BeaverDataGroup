#!/usr/bin/env bash
# Restauration.
#   scripts/restore.sh --test [archive]                       essai isolé dans un conteneur jetable (sans réseau)
#   scripts/restore.sh <archive> --oui-remplacer-<pile>       REMPLACE la base de la pile (une sauvegarde est faite avant)
# Le fichier .env de l'archive n'est jamais remis en place automatiquement (docs/BACKUP_RESTORE.md).
source "$(dirname "$0")/lib.sh"
umask 077
key="$SECRETS_DIR/backup.agekey"; [[ -s "$key" ]] || die "clé $key absente"
dir="$BACKUP_ROOT/$BDG_STACK"
test_mode=; [[ "${1:-}" == --test ]] && { test_mode=1; shift; }
archive="${1:-}"
[[ -n "$archive" || -n "$test_mode" ]] || die "archive requise"
[[ -n "$archive" ]] || archive="$(find "$dir" -maxdepth 1 -name '*.tar.age' | sort | tail -1)"
[[ -f "$archive" ]] || die "archive introuvable"
[[ -n "$test_mode" || "${2:-}" == "--oui-remplacer-$BDG_STACK" ]] || die "confirmez avec --oui-remplacer-$BDG_STACK"
work="$(mktemp -d)"; box="$BDG_STACK-essai-restauration"
trap 'rm -rf "$work"; docker rm -f "$box" >/dev/null 2>&1 || true' EXIT
[[ -f "$archive.sha256" ]] && { (cd "$(dirname "$archive")" && sha256sum -c --quiet "$(basename "$archive").sha256") || die "empreinte incorrecte"; }
age -d -i "$key" "$archive" | tar -x -C "$work" || die "déchiffrement impossible"
(cd "$work" && sha256sum -c --quiet SHA256SUMS) || die "contenu altéré"

if [[ -n "$test_mode" ]]; then
  docker run -d --rm --name "$box" --network none --memory 256m --tmpfs /var/lib/postgresql/data:size=512m \
    -e POSTGRES_PASSWORD=essai -e POSTGRES_USER=beaverdatagroup -e POSTGRES_DB=beaverdatagroup postgres:17.10-alpine >/dev/null
  for _ in $(seq 60); do docker exec "$box" pg_isready -q -h 127.0.0.1 -U beaverdatagroup && break; sleep 1; done
  docker exec -i "$box" pg_restore -U beaverdatagroup -d beaverdatagroup --no-owner --exit-on-error < "$work/base.dump"
  got="$(docker exec "$box" psql -XtA -U beaverdatagroup -d beaverdatagroup -c "$COUNTS")"
  [[ "$got" == "$(tail -1 "$work/infos")" ]] || die "contenu restauré différent : $got"
  log "essai de restauration réussi : $(basename "$archive") ($got)"; exit 0
fi

running "$BDG_STACK-db" || die "démarrez la base : scripts/compose.sh up -d beaverdatagroup-db"
"$REPO_DIR/scripts/backup.sh" avant-restauration
compose stop beaverdatagroup-web beaverdatagroup-api
trap 'compose up -d --wait >/dev/null 2>&1 || true; rm -rf "$work"' EXIT
# Transaction unique : en cas d'erreur, la base reste dans son état d'avant.
{ echo 'DROP SCHEMA IF EXISTS public, drizzle CASCADE; CREATE SCHEMA public;'
  docker exec -i "$BDG_STACK-db" pg_restore --no-owner -f - < "$work/base.dump"; } | psql_db -1 >/dev/null || die "restauration annulée : base inchangée"
log "restauration terminée : $(psql_db -tA -c "$COUNTS")"
