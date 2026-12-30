#!/usr/bin/env bash
# Copie hors serveur des archives, déjà chiffrées, avec rclone dans un conteneur jetable.
#   scripts/backup-offsite.sh [--si-configure]   envoie la dernière archive
#   scripts/backup-offsite.sh --verifier         retélécharge la dernière copie et compare son empreinte
# Configuration : OFFSITE_REMOTE dans .env (ex. r2:beaverdatagroup-sauvegardes/prod) et secrets/rclone.conf (600).
source "$(dirname "$0")/lib.sh"
need_env; umask 077
remote="$(env_get OFFSITE_REMOTE)"; conf="$SECRETS_DIR/rclone.conf"; keep="$(env_get OFFSITE_RETENTION_DAYS)"; keep="${keep:-90}"
if [[ -z "$remote" ]]; then [[ "${1:-}" == --si-configure ]] && { log "copie hors serveur non configurée"; exit 0; }; die "OFFSITE_REMOTE vide"; fi
[[ -s "$conf" ]] || die "$conf absent"
dir="$BACKUP_ROOT/$BDG_STACK"; work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
rclone() { docker run --rm --memory 256m -v "$conf:/config/rclone/rclone.conf:ro" -v "$dir:/data:ro" -v "$work:/work" rclone/rclone:1.72.0 "$@"; }
if [[ "${1:-}" == --verifier ]]; then
  last="$(rclone lsf --files-only --include '*.tar.age' "$remote" | sort | tail -1)"; [[ -n "$last" ]] || die "aucune copie distante"
  rclone copy "$remote/$last" /work; rclone copy "$remote/$last.sha256" /work
  (cd "$work" && sha256sum -c --quiet "$last.sha256") || die "copie distante altérée"
  age -d -i "$SECRETS_DIR/backup.agekey" "$work/$last" | tar -t >/dev/null || die "copie distante illisible"
  log "copie distante $last vérifiée"; exit 0
fi
last="$(basename "$(find "$dir" -maxdepth 1 -name '*.tar.age' | sort | tail -1)")"
rclone copy --include "$last*" /data "$remote"
[[ "$(rclone lsf --files-only --include "$last" "$remote")" == "$last" ]] || die "copie distante absente après envoi"
rclone delete --min-age "${keep}d" --include '[0-9]*_*.tar.age*' "$remote"
log "copie envoyée : $remote/$last (rétention $keep jours)"
