#!/bin/bash
# render-cine.sh <CompositionId> <frames> <audio file> <out.mp4>
# CINE (3D) renders: 3 separate browsers with ONE tab each. A normal `remotion render --concurrency=3` scrambles about 1 in 3 frames here.
set -e
ID=$1 N=$2 AUDIO=$3 OUT=$4; cd "$(dirname "$0")/.."
W=$(mktemp -d); npx remotion bundle src/index.ts --out-dir="$W/bundle" --log=error
K=$(( (N + 2) / 3 )); pids=()
for i in 0 1 2; do
  a=$(( i * K )); b=$(( a + K - 1 )); [ $b -ge $N ] && b=$(( N - 1 ))
  npx remotion render "$W/bundle" "$ID" "$W/p$i" --sequence --image-format=jpeg --jpeg-quality=97 --frames=$a-$b --concurrency=1 --timeout=120000 --log=error & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
mkdir "$W/all"; for f in "$W"/p?/*.jpeg; do n=$(basename "$f" .jpeg); n=${n#element-}; mv "$f" "$W/all/$(printf %05d $((10#$n))).jpeg"; done
[ "$(ls "$W/all" | wc -l)" = "$N" ] || { echo "missing frames in $W/all"; exit 1; }
D=$(python3 -c "print($N/60)")
ffmpeg -v error -y -framerate 60 -i "$W/all/%05d.jpeg" -i "$AUDIO" -t "$D" -c:v libx264 -preset veryfast -crf 12 -pix_fmt yuv420p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart "$OUT"
rm -rf "$W"; echo "OK $OUT"
