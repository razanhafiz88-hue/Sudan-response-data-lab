#!/bin/sh
# Builds the public website into _site/.
#
# Used by Cloudflare Pages (build command: sh scripts/build_site.sh) and by the
# GitHub Pages deploy workflow. It copies only the files the public site needs.
# Drafts in work/, the studio in .claude/ and the scripts are never copied.
# Needs only a POSIX shell, so it runs on any build server with no installs.

set -eu

cd "$(dirname "$0")/.."

rm -rf _site
mkdir _site
cp -R index.html about.html methodology.html 404.html robots.txt assets data briefs _site/
rm -f _site/briefs/_template.html

echo "Built _site/ with $(find _site -type f | wc -l | tr -d ' ') public files."
