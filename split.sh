#!/bin/bash
# usage: split.sh <video.mp4>  — if larger than 400 MB, split losslessly into _part1/_part2 at the middle keyframe
set -e
f="$1"; lim=$((400*1024*1024)); sz=$(stat -c %s "$f")
if [ "$sz" -le "$lim" ]; then echo "under 400MB: $f"; exit 0; fi
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); half=$(python3 -c "print($d/2)")
b="${f%.mp4}"
ffmpeg -nostdin -v error -y -i "$f" -map 0 -c copy -f segment -segment_times "$half" -reset_timestamps 1 -movflags +faststart "${b}_part%d.mp4"
mv "${b}_part1.mp4" "${b}_part2.mp4"; mv "${b}_part0.mp4" "${b}_part1.mp4"
ls -la "${b}"_part*.mp4
