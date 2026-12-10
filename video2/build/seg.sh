set -e
SRC=/home/user/video2/raw.mp4
seg(){ n=$1; ss=$2; d=$3; sp=$4; cw=$5; cx=$6; post=$7
 ffmpeg -v error -y -ss $ss -t $d -i $SRC -filter_complex "
 [0:v]split[a][b];
 [a]crop=684:1216:(iw-684)/2:0,scale=1080:1920,boxblur=30:3,eq=brightness=-0.18:saturation=1.2[bg];
 [b]crop=$cw:1216:$cx:0,scale=1080:-2,setsar=1[fg];
 [bg][fg]overlay=0:(H-h)/2,${post}setpts=PTS/$sp,fps=60[v];
 [0:a]atempo=$sp,aresample=48000[a1]" -map "[v]" -map "[a1]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k $n.mp4
 echo $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 $n.mp4)
}
seg F 53.6 6.3 1.0 1560 564 ""
seg G 60.0 2.6 1.0 1560 564 ""
seg I 68.6 3.3 1.0 1400 644 "eq=brightness=-0.35,boxblur=6:1,tpad=stop_mode=clone:stop_duration=2.1,"
