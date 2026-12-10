#!/bin/bash
# seg <name> <start> <dur> <speed> <cropW> <cropX> <extra_bg_filter>
set -e
SRC=/home/user/video/raw.mp4
seg(){ n=$1; ss=$2; d=$3; sp=$4; cw=$5; cx=$6; dim=$7
 ch=$(( cw * 1216 / 1400 ))
 ffmpeg -v error -y -ss $ss -t $d -i $SRC -filter_complex "
 [0:v]split[a][b];
 [a]crop=1216*9/16*1.0:1216:(iw-1216*9/16)/2:0,scale=1080:1920,boxblur=30:3,eq=brightness=-0.18:saturation=1.2[bg];
 [b]crop=$cw:$ch:$cx:0,scale=1080:938,setsar=1[fg];
 [bg][fg]overlay=0:491,${dim}setpts=PTS/$sp,fps=60[v];
 [0:a]atempo=$sp,aresample=48000[a1]" -map "[v]" -map "[a1]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k $n.mp4
 ffprobe -v error -show_entries format=duration -of csv=p=0 $n.mp4
}
seg s1 0.0 17.9 1.25 1400 644 ""
seg s2 17.9 1.05 1.0 1100 794 ""
seg s3 30.0 21.6 2.0 1400 644 ""
seg s4 51.6 3.4 1.0 1100 794 ""
seg s5 55.0 3.0 1.0 1400 644 "eq=brightness=-0.35,boxblur=6:1,"
