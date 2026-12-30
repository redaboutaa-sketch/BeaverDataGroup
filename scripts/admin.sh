#!/usr/bin/env bash
# Comptes d'administration, depuis le serveur. Aucun mot de passe n'est affiché : il est écrit dans ACCES.txt (600).
#   scripts/admin.sh init [adresse]          crée le premier super_admin (défaut : contact@beaverdatagroup.fr)
#   scripts/admin.sh reset <adresse>         nouveau mot de passe temporaire, sessions fermées
#   scripts/admin.sh disable-2fa <adresse>   en cas de perte du téléphone et des codes de récupération
#   scripts/admin.sh list
source "$(dirname "$0")/lib.sh"
umask 077
if [[ "$BDG_STACK" == beaverdatagroup ]]; then access="$REPO_DIR/ACCES.txt"; else access="$RUNTIME_DIR/$BDG_STACK.acces"; fi
cli() { docker exec -i "$BDG_STACK-api" node dist/admin-cli.mjs "$@"; }
email="${2:-contact@beaverdatagroup.fr}"
with_password() {
  local password; password="$(openssl rand -base64 48 | tr -dc 'A-HJ-NP-Za-km-z2-9' | cut -c1-24)"
  printf '%s' "$password" | cli "$@"
  { echo "Beaver Data Group : accès administrateur"; echo "Adresse : $(sed -n 's/^PUBLIC_URL=//p' "$ENV_FILE" | grep . || echo https://beaverdatagroup.fr)/connexion"
    echo "Identifiant : $email"; echo "Mot de passe temporaire : $password"
    echo "Créé le $(date '+%F %H:%M'). Changement exigé à la première connexion ; supprimez ensuite ce fichier."; } > "$access"
  chmod 600 "$access"; log "identifiants écrits dans $access (600)"
}
case "${1:-}" in
  init) with_password create "$email" super_admin ;;
  reset) [[ -n "${2:-}" ]] || die "adresse requise"; with_password reset-password "$email" ;;
  disable-2fa) [[ -n "${2:-}" ]] || die "adresse requise"; cli disable-2fa "$email" ;;
  list) cli list ;;
  *) sed -n '2,7p' "$0"; exit 2 ;;
esac
