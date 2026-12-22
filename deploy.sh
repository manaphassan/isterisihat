#!/bin/sh
set -eu

case "$#:$*" in
  0:|1:--dry-run) set -- --dry-run; echo 'Preview only (no upload)' ;;
  1:--apply) set -- ;;
  *) echo 'Usage: npm run deploy [-- --dry-run|--apply]' >&2; exit 2 ;;
esac

npm run build
test -s dist/index.html && test -d dist/_astro || exit 1
# A partial upload can expose draft titles through navigation and search.
node check-release.mjs

sync_site() {
  rsync -rci --timeout=60 -e 'ssh -p 2222 -o BatchMode=yes -o ConnectTimeout=10' \
    "$@" dist/ harussani@suamisihat.myds.me:/volume1/web/isterisihat/
}

# Publish dependencies before any HTML that references them. Keep older assets for cached pages.
sync_site "$@" --exclude='*.html'
sync_site "$@" --include='*/' --include='*.html' --exclude='*'
