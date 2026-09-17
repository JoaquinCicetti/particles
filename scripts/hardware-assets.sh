#!/usr/bin/env sh
# Rebuild src/hardware/media from the client's sources in raw/hardware (not in
# git: an 18 MB CAD GLB and three 1080p60 HEVC turntable renders).
#
#   sh scripts/hardware-assets.sh            # or RAW=/elsewhere sh scripts/hardware-assets.sh
#
# Needs ffmpeg (with libvpx and videotoolbox), cwebp, npx, and a Python with
# numpy, scipy and opencv-python-headless ($PYTHON, default python3). The
# renders sit on a teal ground (#252e30): it is keyed out by hue and
# saturation (the modules are neutral black and grey, so a plain chroma key
# takes them too), then the module is desaturated and its darks pulled to the
# page's (GRADE). The key also eats the modules' dark reflective faces, so
# solid-alpha.py rebuilds the alpha from the silhouette: opaque inside, the
# key only softening the outline. SKIP_GLB=1 rebuilds the turntables only.
# MAIN DOMÉSTICO.mp4 is the Growcast + itself, which the page shows as the GLB.
set -eu
cd "$(dirname "$0")/.."
RAW="${RAW:-raw/hardware}"
OUT=src/hardware/media
GRADE="hue=s=0.12,curves=m='0/0 0.10/0.08 0.19/0.125 0.30/0.27 1/1',colorbalance=bs=0.03:bm=0.01"
KEY="format=rgba,hsvkey=hue=192:sat=0.27:val=0.19:similarity=SIM:blend=0.04"
TMP="$(mktemp -d)"

# the device: meshopt + webp, parts kept as separate named nodes for the
# exploded view (--join/--flatten off). The two sheet-metal parts barely
# simplify, so this stays ~2.1 MB.
[ "${SKIP_GLB:-}" = 1 ] || npx -y @gltf-transform/cli@4 optimize "$RAW/Mainobjeto3dlanding.glb" "$OUT/device.glb" \
  --compress meshopt --texture-compress webp --texture-size 1024 \
  --simplify-ratio 0.2 --simplify-error 0.0008 \
  --join false --flatten false --instance false --palette false

# the turntables, scrubbed by scroll on the page, with a transparent ground.
# Two encodings of each: VP9 in WebM (Chrome, Firefox, Edge) and HEVC in MP4
# (Safari, every iOS browser) — each engine renders one of them with alpha and
# the other with a black ground, and the page picks by engine. 12 fps is
# plenty for a scrub; a keyframe every 8 frames keeps seeks instant. The
# sensor module is framed 3:4, the control module (SALIDAS) square.
# the sensor module is a light grey that vanished on the lit glass: its mids are pulled down to graphite
SENSOR_VF="crop=600:800:660:0,scale=450:600,$(echo "$KEY" | sed s/SIM/0.07/),$GRADE,curves=m='0/0 0.25/0.15 0.55/0.36 1/1'"
CONTROL_VF="crop=900:900:510:90,scale=540:540,$(echo "$KEY" | sed s/SIM/0.06/),$GRADE"
VP9="-c:v libvpx-vp9 -pix_fmt yuva420p -crf 40 -b:v 0 -g 8 -keyint_min 8 -deadline good -cpu-used 2 -row-mt 1 -auto-alt-ref 0"
HEVC="-c:v hevc_videotoolbox -alpha_quality 0.55 -q:v 42 -g 8 -tag:v hvc1 -pix_fmt yuva420p -movflags +faststart"
PYTHON="${PYTHON:-python3}"
for m in sensor:"SENSOR THC" control:SALIDAS; do
  name="${m%%:*}"; src="${m#*:}"
  if [ "$name" = sensor ]; then vf="$SENSOR_VF"; else vf="$CONTROL_VF"; fi
  crop="${vf%%,format=rgba*}"
  mkdir -p "$TMP/$name/raw" "$TMP/$name/keyed" "$TMP/$name/solid"
  # the frames: once unkeyed (for the silhouette), once keyed and graded
  ffmpeg -v error -y -i "$RAW/$src.mp4" -an -vf "fps=12,$crop" "$TMP/$name/raw/%04d.png"
  ffmpeg -v error -y -i "$RAW/$src.mp4" -an -vf "fps=12,$vf,format=rgba" "$TMP/$name/keyed/%04d.png"
  "$PYTHON" scripts/solid-alpha.py "$TMP/$name/raw" "$TMP/$name/keyed" "$TMP/$name/solid"
  frames="$TMP/$name/solid/%04d.png"
  ffmpeg -v error -y -framerate 12 -i "$frames" -vf format=yuva420p $VP9 "$OUT/$name.webm"
  ffmpeg -v error -y -framerate 12 -i "$frames" -vf format=yuva420p $HEVC "$OUT/$name.mp4"
  # the poster: the first frame, transparent too, so the box is never empty
  cwebp -quiet -q 82 -exact "$TMP/$name/solid/0001.png" -o "$OUT/$name.webp"
  # the sheet: every 10th frame (36 stills, one turn) on a 6×6 grid, for the
  # phone, which scrubs stills instead of seeking a video
  if [ "$name" = sensor ]; then w=360; else w=400; fi
  ffmpeg -v error -y -framerate 12 -i "$frames" -vf "select='not(mod(n,10))',scale=$w:-2,tile=6x6,format=rgba" -frames:v 1 "$TMP/$name-sheet.png"
  cwebp -quiet -q 78 -exact "$TMP/$name-sheet.png" -o "$OUT/$name-sheet.webp"
done
rm -rf "$TMP"
ls -la "$OUT"
