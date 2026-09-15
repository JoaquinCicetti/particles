#!/usr/bin/env sh
# Rebuild src/hardware/media from the client's sources in raw/hardware (not in
# git: an 18 MB CAD GLB and three 1080p60 HEVC turntable renders).
#
#   sh scripts/hardware-assets.sh
#
# Needs ffmpeg, cwebp and npx. The renders sit on a teal ground (#252e30). The
# device stills keep their colour but get their dark tones shifted onto the page
# ground (LUT); the sensor turntable, whose halo stayed green under that, is
# desaturated and its ground pulled down to the page's instead (GRADE).
set -eu
cd "$(dirname "$0")/.."
RAW=raw/hardware
OUT=src/hardware/media
GRADE="hue=s=0.12,curves=m='0/0 0.10/0.08 0.19/0.125 0.30/0.27 1/1',colorbalance=bs=0.03:bm=0.01"
LUT="lutrgb=r='val-8*clip(1-val/150\,0\,1)':g='val-17*clip(1-val/150\,0\,1)':b='val-16*clip(1-val/150\,0\,1)'"
TMP="$(mktemp -d)"

# the device: meshopt + webp, parts kept as separate named nodes for the
# exploded view (--join/--flatten off). The two sheet-metal parts barely
# simplify, so this stays ~2.1 MB.
npx -y @gltf-transform/cli@4 optimize "$RAW/Mainobjeto3dlanding.glb" "$OUT/device.glb" \
  --compress meshopt --texture-compress webp --texture-size 1024 \
  --simplify-ratio 0.2 --simplify-error 0.0008 \
  --join false --flatten false --instance false --palette false

# the sensor turntable, framed 3:4 on the sensor, every 3rd frame a keyframe so
# scrubbing by scroll seeks instantly in both directions
ffmpeg -v error -y -i "$RAW/SENSOR THC.mp4" -an \
  -vf "fps=30,crop=600:800:660:0,scale=600:800,$GRADE" \
  -c:v libx264 -preset slow -crf 26 -g 3 -keyint_min 3 -sc_threshold 0 \
  -pix_fmt yuv420p -movflags +faststart "$OUT/sensor-thc.mp4"

# stills for the equipment cards
ffmpeg -v error -y -ss 7.5 -i "$RAW/MAIN DOMÉSTICO.mp4" -frames:v 1 -vf "crop=1080:1080:420:0,scale=720:-2,$LUT" "$TMP/main.png"
ffmpeg -v error -y -ss 15 -i "$RAW/SALIDAS.mp4" -frames:v 1 -vf "crop=1080:1080:420:0,scale=720:-2,$LUT" "$TMP/salidas.png"
ffmpeg -v error -y -ss 0 -i "$RAW/SENSOR THC.mp4" -frames:v 1 -vf "crop=600:800:660:0,$GRADE" "$TMP/sensor.png"
for f in main salidas sensor; do cwebp -quiet -q 82 "$TMP/$f.png" -o "$OUT/$f.webp"; done
rm -rf "$TMP"
ls -la "$OUT"
