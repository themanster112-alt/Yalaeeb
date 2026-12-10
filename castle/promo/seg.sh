set -e
# seg <name> <src> <ss> <dur> <speed> <freeze_sec> [post]
seg(){ n=$1; src=$2; ss=$3; d=$4; sp=$5; fz=$6; post=$7
 ffmpeg -v error -y -ss $ss -t $d -i $src -filter_complex "
 [0:v]crop=1216:2488:0:100,setsar=1,split[a][b];
 [a]scale=1080:-2,crop=1080:1920,boxblur=28:3,eq=brightness=-0.22:saturation=1.1[bg];
 [b]scale=802:1640[fg];
 [bg][fg]overlay=(W-w)/2:250,${post}setpts=PTS/$sp,fps=60,tpad=stop_mode=clone:stop_duration=$fz[v];
 [0:a]atempo=$sp,aresample=48000,apad[a1]" -map "[v]" -map "[a1]" -t $(python3 -c "print(round($d/$sp+$fz,3))") -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k seg/$n.mp4
 printf "%s %.3f\n" $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 seg/$n.mp4)
}
S=../solo; M=../multi
seg s01 $S/part1.mp4 0.0 2.0 1.0 1.2
seg s02 $S/part1.mp4 2.0 1.9 1.0 0
seg s03 $S/part2.mp4 0.9 5.7 1.0 0
seg s04 $S/part1.mp4 12.0 7.0 2.3 0.3
seg s05 $S/part3.mp4 1.0 6.6 2.0 0
seg s06 $S/part4.mp4 1.0 5.0 1.5 0
seg s07 $S/part5.mp4 3.0 13.0 4.0 0
seg s08 $S/part6.mp4 1.5 4.0 1.2 0
seg s09 $S/part7.mp4 3.0 5.0 1.5 0
seg s10 $M/m1.mp4 0.5 7.5 1.6 0
seg s11 $M/m1.mp4 11.5 4.5 1.0 1.2
seg s12 $M/m1.mp4 16.9 2.0 1.0 0
seg s13 $M/m2.mp4 3.0 9.0 1.6 0
seg s14 $M/m3.mp4 0.0 1.5 1.0 0
seg s15 $M/m3.mp4 10.0 3.5 1.0 0
seg s16 $M/m4.mp4 0.0 4.0 1.0 0
seg s17 $S/part1.mp4 0.0 1.0 1.0 5.2 "eq=brightness=-0.3,boxblur=4:1,"
