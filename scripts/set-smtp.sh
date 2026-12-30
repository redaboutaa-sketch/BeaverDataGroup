#!/usr/bin/env bash
# Enregistre le mot de passe de la boîte contact@beaverdatagroup.fr (saisie masquée), relance l'API et teste la connexion.
source "$(dirname "$0")/lib.sh"
need_env; umask 077
[[ -t 0 ]] || die "saisie interactive seulement"
read -r -s -p "Mot de passe de la boîte $(env_get SMTP_USER) (masqué) : " value; echo
[[ -n "$value" && "$value" != *"'"* ]] || die "mot de passe vide ou contenant une apostrophe"
tmp="$(mktemp "$ENV_FILE.XXXX")"; grep -v '^SMTP_PASSWORD=' "$ENV_FILE" > "$tmp"; printf "SMTP_PASSWORD='%s'\n" "$value" >> "$tmp"; unset value
mv "$tmp" "$ENV_FILE"
compose up -d --wait beaverdatagroup-api
docker exec -i "$BDG_STACK-api" node - <<'JS'
const { createTransport } = require('nodemailer');
const e = process.env;
createTransport({ host: e.SMTP_HOST, port: +e.SMTP_PORT, secure: e.SMTP_SECURE === 'true', auth: { user: e.SMTP_USER, pass: e.SMTP_PASSWORD }, connectionTimeout: 8000 })
  .verify().then(() => console.log('Connexion SMTP réussie (aucun e-mail envoyé).'), (err) => { console.error('Échec SMTP :', err.code); process.exit(1); });
JS
