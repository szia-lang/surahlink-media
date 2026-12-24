#!/bin/bash
# splice.sh master first last framesdir out : swap frames first..last for re-rendered jpegs, by exact frame number
M=$1 A=$2 B=$3 D=$4 O=$5
ffmpeg -v error -y -i "$M" -framerate 60 -start_number $A -i "$D/%05d.jpeg" -filter_complex "[0:v]split[x][y];[x]trim=end_frame=$A,setpts=N/60/TB,fps=60,format=yuv420p,setsar=1[a];[1:v]trim=end_frame=$((B - A + 1)),scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,setpts=N/60/TB,fps=60[b];[y]trim=start_frame=$((B+1)),setpts=N/60/TB,fps=60,format=yuv420p,setsar=1[c];[a][b][c]concat=n=3:v=1[v]" -map "[v]" -map 0:a -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy "$O"
