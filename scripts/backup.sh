#!/usr/bin/env bash
# Sauvegarde chiffrée (age) : base et configuration, plus empreinte SHA-256. Usage : scripts/backup.sh [étiquette]
# Rétention par étiquette : 14 quotidiennes, 8 hebdomadaires, 10 pour les autres.
# Les visuels du site font partie du code (Git et image Docker) : il n'existe pas de média téléversé à sauvegarder.
source "$(dirname "$0")/lib.sh"
need_env; umask 077
label="${1:-quotidien}"; [[ "$label" =~ ^[a-z-]+$ ]] || die "étiquette invalide"
[[ "$label" == quotidien && "$(date +%u)" == 7 ]] && label=hebdo
running "$BDG_STACK-db" || die "base arrêtée"
key="$SECRETS_DIR/backup.agekey"
if [[ ! -s "$key" ]]; then
  mkdir -p "$SECRETS_DIR"; age-keygen -o "$key" 2>/dev/null
  log "clé de déchiffrement créée : $key. Copiez-la hors du serveur : sans elle, les sauvegardes sont illisibles."
fi
dir="$BACKUP_ROOT/$BDG_STACK"; mkdir -p "$dir"; chmod 700 "$BACKUP_ROOT" "$dir"
name="$(date +%Y%m%d-%H%M%S)_$label"; tmp="$(mktemp -d "$dir/.partiel.XXXXXX")"; trap 'rm -rf "$tmp"' EXIT
docker exec "$BDG_STACK-db" pg_dump -U beaverdatagroup -d beaverdatagroup -Fc --no-owner > "$tmp/base.dump"
contents="$(docker exec -i "$BDG_STACK-db" pg_restore -l < "$tmp/base.dump")" || die "archive de base illisible"
for t in content_items leads app_state auth_users audit_log; do [[ "$contents" == *"TABLE DATA public $t "* ]] || die "archive incomplète : $t"; done
cp "$ENV_FILE" "$tmp/env"; [[ -f "$RELEASE_FILE" ]] && cp "$RELEASE_FILE" "$tmp/release"
{ echo "pile=$BDG_STACK date=$(date -Is)"; psql_db -tA -c "$COUNTS"; } > "$tmp/infos"
(cd "$tmp" && sha256sum -- * > SHA256SUMS)
tar -C "$tmp" -c . | age -r "$(age-keygen -y "$key")" -o "$tmp.age"; mv "$tmp.age" "$dir/$name.tar.age"
# Contrôle immédiat : l'archive se déchiffre et son contenu est intact.
check="$tmp/controle"; mkdir "$check"; age -d -i "$key" "$dir/$name.tar.age" | tar -x -C "$check"
(cd "$check" && sha256sum -c --quiet SHA256SUMS) || die "archive altérée : $name"
(cd "$dir" && sha256sum "$name.tar.age" > "$name.tar.age.sha256")
prune() { find "$dir" -maxdepth 1 -type f -name "*_$1.tar.age" | sort -r | tail -n +"$(($2 + 1))" | while read -r f; do rm -f -- "$f" "$f.sha256"; done; }
case "$label" in quotidien) prune "$label" 14 ;; hebdo) prune "$label" 8 ;; *) prune "$label" 10 ;; esac
log "sauvegarde $dir/$name.tar.age ($(du -h "$dir/$name.tar.age" | cut -f1)) $(tail -1 "$tmp/infos")"
