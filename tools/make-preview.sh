#!/usr/bin/env bash
# Builds a copy of dist/ that works from any folder (relative asset paths),
# used for the claude.ai preview. The real site deploys dist/ as it is.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf preview && cp -r dist preview
sed -i 's#"/_astro/#"./_astro/#g' preview/index.html
sed -i 's#url(/_astro/#url(./#g' preview/_astro/*.css
sed -i 's#</title>#</title><meta name="claude:search" content="Landing page for Gurk Studio, a one-person web, data and app studio for small businesses. Visitors scroll past an animated 3D block sculpture that rebuilds into a website, a chart, a phone and a heart while reading about the services, research, past projects and a contact form. Light lavender and deep purple with sunshine yellow; a studio portfolio site.">#' preview/index.html
# The preview loads the same two fonts from Google Fonts instead of shipping font files.
python3 - <<'PY'
import re,glob
for f in glob.glob('preview/_astro/*.css'):
    s=open(f).read()
    s=re.sub(r'@font-face\{[^}]*\}','',s)
    open(f,'w').write(s)
PY
rm -f preview/_astro/*.woff2
# claude.ai reserves names that start with "_", so the preview serves the files from assets/.
mv preview/_astro preview/assets
sed -i 's#"./_astro/#"./assets/#g' preview/index.html
sed -i 's#</title>#</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700\&family=Unbounded:wght@400..700\&display=swap">#' preview/index.html
echo "preview ready"
