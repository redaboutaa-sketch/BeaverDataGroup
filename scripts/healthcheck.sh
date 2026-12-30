#!/usr/bin/env bash
# Contrôle de santé. Sans option : conteneurs, routes internes et site public. --local : sans le site public.
source "$(dirname "$0")/lib.sh"
fail=0; ok() { echo "  ok     $1"; }; ko() { echo "  ÉCHEC  $1"; fail=1; }
for s in db api web; do
  state="$(docker inspect -f '{{.State.Health.Status}}' "$BDG_STACK-$s" 2>/dev/null || echo absent)"
  [[ "$state" == healthy ]] && ok "conteneur $s" || ko "conteneur $s : $state"
done
# Routes internes, telles que Traefik les voit.
docker exec -i "$BDG_STACK-web" node - <<'JS' || fail=1
const paths = { '/': 200, '/offres': 200, '/contact': 200, '/admin': 200, '/api/health': 200, '/api/admin/leads': 401, '/sitemap.xml': 200, '/robots.txt': 200, '/page-inexistante': 404 };
let bad = 0;
for (const [p, want] of Object.entries(paths)) {
  const got = await fetch('http://127.0.0.1:3000' + p, { redirect: 'manual' }).then((r) => r.status, () => 0);
  console.log(`  ${got === want ? 'ok    ' : 'ÉCHEC '} interne ${p} (${got})`);
  if (got !== want) bad = 1;
}
process.exit(bad);
JS
if [[ "${1:-}" != --local && "$BDG_STACK" == beaverdatagroup ]]; then
  for p in / /offres /api/health /sitemap.xml; do
    code="$(curl -s -m 15 -o /dev/null -w '%{http_code}' "https://beaverdatagroup.fr$p" || true)"
    [[ "$code" == 200 ]] && ok "public $p" || ko "public $p : $code"
  done
  loc="$(curl -s -m 15 -o /dev/null -w '%{http_code} %{redirect_url}' 'https://www.beaverdatagroup.fr/offres?a=1' || true)"
  [[ "$loc" == "301 https://beaverdatagroup.fr/offres?a=1" ]] && ok "redirection www" || ko "redirection www : $loc"
  curl -s -m 15 -o /dev/null https://beaverdatagroup.fr/ && end="$(echo | openssl s_client -servername beaverdatagroup.fr -connect beaverdatagroup.fr:443 2>/dev/null | openssl x509 -noout -enddate | cut -d= -f2)" \
    && (( $(date -d "$end" +%s) - $(date +%s) > 15*86400 )) && ok "certificat (expire le $(date -d "$end" +%F))" || ko "certificat"
fi
exit $fail
