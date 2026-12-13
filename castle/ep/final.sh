#!/bin/bash
# Castle Heroes episode: compositor in 4 chunks -> concat -> mux audio
set -e
cd /home/user/castle/ep
python3 audio.py
for k in 0 1 2 3; do python3 comp.py $k 4 > cam_$k.log 2>&1 & done; wait
printf "file 'cam/00.mkv'\nfile 'cam/01.mkv'\nfile 'cam/02.mkv'\nfile 'cam/03.mkv'\n" > cam/list.txt
ffmpeg -v error -y -f concat -safe 0 -i cam/list.txt -i mix.wav -map 0:v -map 1:a -c:v copy -af "volume=2.4dB,alimiter=limit=0.95" -c:a aac -b:a 192k -shortest -movflags +faststart /home/user/castle/castle_knight_full.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 /home/user/castle/castle_knight_full.mp4
