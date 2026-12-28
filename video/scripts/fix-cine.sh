#!/bin/bash
# S=<scratchpad> bash scripts/fix-cine.sh <Name> a-b [a-b ...]: one bundle, re-render each range with 2 browsers, splice all into final/<Name>.fix.mp4
set -e
cd "$(dirname "$0")/.."; S=${S:?set S to the scratchpad that holds final/<Name>.mp4}; v=$1; shift
W=$(mktemp -d $S/fix.XXXX); npx remotion bundle src/index.ts --out-dir=$W/b --log=error
cp $S/final/$v.mp4 $W/cur.mp4
for r in "$@"; do a=${r%-*} b=${r#*-}; m=$(( (a+b)/2 )); rm -rf $W/f0 $W/f1 $W/f
 npx remotion render $W/b Cine$v $W/f0 --sequence --image-format=jpeg --jpeg-quality=97 --frames=$a-$m --concurrency=1 --timeout=120000 --log=error & p=$!
 npx remotion render $W/b Cine$v $W/f1 --sequence --image-format=jpeg --jpeg-quality=97 --frames=$((m+1))-$b --concurrency=1 --timeout=120000 --log=error; wait $p
 mkdir $W/f; for x in $W/f0/*.jpeg $W/f1/*.jpeg; do n=$(basename $x .jpeg); n=${n#element-}; mv $x $W/f/$(printf %05d $((10#$n))).jpeg; done
 [ $(ls $W/f | wc -l) = $((b-a+1)) ]; bash scripts/splice-cine.sh $W/cur.mp4 $a $b $W/f $W/nxt.mp4; mv $W/nxt.mp4 $W/cur.mp4; echo "spliced $r"
done
mv $W/cur.mp4 $S/final/$v.fix.mp4; rm -rf $W
for q in $v $v.fix; do ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $S/final/$q.mp4; done
