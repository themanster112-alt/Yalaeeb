set -e
# piece name src ss dur zoom_end
piece(){ n=$1; src=$2; ss=$3; d=$4; z=$5
 ffmpeg -v error -y -ss $ss -t $d -i $src -filter_complex "
 [0:v]crop=1216:2488:0:100,setsar=1,fps=60,split[a][b];
 [a]scale=1080:-2,crop=1080:1920,boxblur=28:3,eq=brightness=-0.22:saturation=1.1[bg];
 [b]scale=w='trunc(802*(1+($z-1)*t/$d)/2)*2':h=-2:eval=frame,crop=802:1640[fg];
 [bg][fg]overlay=(W-w)/2:250[v];
 [0:a]aresample=48000,apad[a1]" -map "[v]" -map "[a1]" -t $d -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r 60 -c:a aac -b:a 192k -ar 48000 -ac 2 seg/$n.mp4
}
M=../multi
piece p1 $M/m4.mp4 2.0 3.3 1.12
piece p2 $M/m1.mp4 5.5 2.0 1.06
piece p3 $M/m1.mp4 13.2 2.8 1.08
piece p4 $M/m3.mp4 0.0 2.4 1.10
piece p5 $M/m3.mp4 2.2 1.0 1.05
piece p6 $M/m3.mp4 9.6 2.4 1.12
piece p7 $M/m2.mp4 7.5 3.0 1.12
piece p8 $M/m4.mp4 0.3 8.2 1.15
for f in seg/p*.mp4; do echo "file '$PWD/$f'"; done > list.txt
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 joined.mp4
