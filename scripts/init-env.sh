#!/usr/bin/env bash
# Crée le fichier d'environnement (600) avec des secrets aléatoires. N'écrase jamais un fichier existant.
source "$(dirname "$0")/lib.sh"
umask 077; mkdir -p "$RUNTIME_DIR"
[[ -e "$ENV_FILE" ]] && die "$ENV_FILE existe déjà"
sed -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$(openssl rand -hex 32)|" \
    -e "s|^BETTER_AUTH_SECRET=.*|BETTER_AUTH_SECRET=$(openssl rand -hex 32)|" "$REPO_DIR/.env.example" > "$ENV_FILE"
if [[ "$BDG_STACK" != beaverdatagroup ]]; then
  printf '%s\n' "PUBLIC_URL=http://127.0.0.1:${BDG_TEST_PORT:-18700}" BDG_SUBNET_DATA=10.248.210.32/28 BDG_SUBNET_APP=10.248.210.48/28 >> "$ENV_FILE"
fi
chmod 600 "$ENV_FILE"
log "créé : $ENV_FILE (600)"
