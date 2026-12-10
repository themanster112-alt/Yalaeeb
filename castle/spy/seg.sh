set -e
seg(){ n=$1; src=$2; ss=$3; d=$4; sp=$5; fz=$6
 ffmpeg -v error -y -ss $ss -t $d -i $src -filter_complex "
 [0:v]crop=1216:2488:0:100,setsar=1,split[a][b];
 [a]scale=1080:-2,crop=1080:1920,boxblur=28:3,eq=brightness=-0.22:saturation=1.1[bg];
 [b]scale=802:1640[fg];
 [bg][fg]overlay=(W-w)/2:250,setpts=PTS/$sp,fps=60,tpad=stop_mode=clone:stop_duration=$fz[v];
 [0:a]atempo=$sp,aresample=48000,apad[a1]" -map "[v]" -map "[a1]" -t $(python3 -c "print(round($d/$sp+$fz,3))") -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k seg/$n.mp4
 printf "%s %.3f\n" $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 seg/$n.mp4)
}
P=../solo/part6.mp4
seg A $P 1.5 2.4 1.0 10.73
seg B $P 3.9 2.1 1.0 2.28
seg C $P 6.4 3.95 1.0 5.45
seg D $P 10.35 2.0 1.0 2.13
seg E $P 12.5 1.7 1.0 11.76
