#!/usr/bin/env bash
# Construit les deux images, l'une après l'autre, en priorité basse. Usage : scripts/build.sh [étiquette]
source "$(dirname "$0")/lib.sh"
tag="${1:-$(git -C "$REPO_DIR" rev-parse --short=12 HEAD)}"
(( $(df --output=avail -BM "$REPO_DIR" | tail -1 | tr -dc 0-9) > 6000 )) || die "moins de 6 Go libres"
(( $(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo) > 2500 )) || die "moins de 2,5 Go de RAM disponible"
for target in api web; do
  log "construction beaverdatagroup/$target:$tag"
  nice -n 15 ionice -c3 docker build --quiet --target "$target" -t "beaverdatagroup/$target:$tag" \
    --label "org.opencontainers.image.source=https://github.com/$GITHUB_REPO" --label "org.opencontainers.image.revision=$tag" "$REPO_DIR" >/dev/null
done
