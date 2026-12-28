#!/usr/bin/env bash
# Keeps script and style files from the last day next to the new ones, so a page
# that a browser saved before an update still finds what it needs.
# Usage: keep_recent_assets.sh <site folder> <folder that remembers recent files>
set -euo pipefail
site=$1; recent=$2
mkdir -p "$recent"
find "$recent" -type f -mmin +1440 -delete
for dir in assets outpost/assets flumekit/assets; do
  [ -d "$site/$dir" ] || continue
  mkdir -p "$recent/$dir" "$recent.new/$dir"
  cp -r "$site/$dir/." "$recent.new/$dir/"
  added=0
  while IFS= read -r f; do
    if [ ! -e "$site/$dir/$f" ]; then
      mkdir -p "$(dirname "$site/$dir/$f")"; cp -p "$recent/$dir/$f" "$site/$dir/$f"; added=$((added + 1))
    fi
  done < <(cd "$recent/$dir" && find . -type f)
  echo "$dir: kept $added older files"
  cp -r "$recent.new/$dir/." "$recent/$dir/"
done
rm -rf "$recent.new"
