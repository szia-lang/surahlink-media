#!/bin/bash
# finish-cine.sh <master.mp4> <out.mp4> [bad frame numbers...]: upload-size copy; each bad single frame is replaced by the one before it.
set -e
IN=$1 OUT=$2; shift 2; F="[0:v]null[v0]"; i=0
for b in "$@"; do F="$F;[v$i]split[a$i][b$i];[a$i][b$i]freezeframes=first=$b:last=$b:replace=$((b - 1))[v$((i + 1))]"; i=$((i + 1)); done
nice ffmpeg -v error -y -i "$IN" -filter_complex "$F" -map "[v$i]" -map 0:a -c:v libx264 -preset medium -crf 19 -maxrate 20M -bufsize 40M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$OUT"
