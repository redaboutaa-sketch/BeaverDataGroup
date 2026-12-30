#!/usr/bin/env bash
# Déploie le commit extrait. Production : dépôt propre, commit de main et CI verte exigés.
# Sauvegarde la base, migre, démarre, contrôle ; en cas d'échec, revient à la version précédente.
source "$(dirname "$0")/lib.sh"
need_env; mkdir -p "$RUNTIME_DIR"
exec 9>"$RUNTIME_DIR/$BDG_STACK.lock"; flock -n 9 || die "un déploiement est déjà en cours"
cd "$REPO_DIR"
sha="$(git rev-parse HEAD)"; tag="${sha:0:12}"
if [[ "$BDG_STACK" == beaverdatagroup ]]; then
  [[ -z "$(git status --porcelain)" ]] || die "le dépôt contient des modifications non validées"
  git fetch -q origin main && git merge-base --is-ancestor "$sha" origin/main || die "$tag n'est pas dans origin/main"
  checks="$(gh api "repos/$GITHUB_REPO/commits/$sha/check-runs?per_page=100" --jq '[.check_runs[] | .conclusion // "en_cours"] | join(" ")')" || die "état de la CI illisible"
  [[ -n "$checks" ]] || die "aucune CI pour $tag"
  for c in $checks; do [[ "$c" == success || "$c" == skipped ]] || die "CI non verte pour $tag : $checks"; done
fi
[[ -n "${BDG_SKIP_BUILD:-}" ]] || scripts/build.sh "$tag"
previous="$(release_get CURRENT)"
if running "$BDG_STACK-db"; then scripts/backup.sh avant-deploiement; fi

if BDG_TAG="$tag" compose up -d --wait --wait-timeout 240 --remove-orphans && scripts/healthcheck.sh --local; then
  [[ "$previous" == "$tag" ]] && previous="$(release_get PREVIOUS)"
  printf 'CURRENT=%s\nPREVIOUS=%s\nSHA=%s\nDEPLOYED_AT=%s\n' "$tag" "$previous" "$sha" "$(date -Is)" > "$RELEASE_FILE"
  log "version $tag en service ($BDG_STACK)"
else
  BDG_TAG="$tag" compose logs --tail 40 beaverdatagroup-migrate beaverdatagroup-api beaverdatagroup-web || true
  if [[ -n "$previous" && "$previous" != "$tag" ]]; then
    log "échec : retour à $previous"; BDG_TAG="$previous" compose up -d --wait --wait-timeout 180
  fi
  die "déploiement de $tag abandonné"
fi
