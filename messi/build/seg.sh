set -e
SRC=/home/user/messi/raw.mp4
seg(){ n=$1; ss=$2; d=$3; sp=$4; post=$5; fz=${6:-0}
 ffmpeg -nostdin -v error -y -ss $ss -t $d -i $SRC -filter_complex "
 [0:v]split[a][b];
 [a]crop=684:1216:(iw-684)/2:0,scale=1080:1920,boxblur=30:3,eq=brightness=-0.18:saturation=1.2[bg];
 [b]crop=1400:1216:644:0,scale=1080:-2,setsar=1[fg];
 [bg][fg]overlay=0:(H-h)/2,${post}setpts=PTS/$sp,fps=60,tpad=stop_mode=clone:stop_duration=$fz[v];
 [0:a]atempo=$sp,aresample=48000,apad[a1]" -map "[v]" -map "[a1]" -t $(python3 -c "print(round($d/$sp+$fz,3))") -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -ac 2 $n.mp4
 echo $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 $n.mp4)
}
seg s1 15.6 3.0 1.0 ""
seg s2 0.5 8.8 1.75 ""
seg s3 9.3 2.9 1.0 ""
seg s4 12.2 5.4 1.25 ""
seg s5 17.5 3.7 0.87 ""
seg s6 21.2 1.4 1.0 ""
seg s7 22.6 4.4 1.0 "eq=brightness=-0.35,boxblur=6:1," 1.3
seg s8 30.0 3.2 1.0 "eq=brightness=-0.45,boxblur=10:2,"
for f in s1 s2 s3 s4 s5 s6 s7 s8; do echo "file '$PWD/$f.mp4'"; done > list.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4
