#!/bin/bash
# full pipeline after base.mkv exists: pass1 -> 4 cam chunks in parallel -> concat + audio
set -e
cd /home/user/morocco/build
python3 build1.py
rm -rf cam; mkdir -p cam
for k in 0 1 2 3; do python3 cam.py $k 4 > cam/log$k.txt 2>&1 & done; wait
grep -h "chunk done" cam/log*.txt
printf "file '%02d.mkv'\n" 0 1 2 3 > cam/list.txt
ffmpeg -nostdin -v error -y -f concat -safe 0 -i cam/list.txt -i pass1.mkv -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart /home/user/morocco/ya_laeeb_morocco_full.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 /home/user/morocco/ya_laeeb_morocco_full.mp4
