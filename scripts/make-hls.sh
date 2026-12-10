#!/bin/bash
# Turn every web mp4 master (media-src/) into HLS under public/media/hls (fMP4, ~4 s segments, stream copy).
# Plain static hosting then serves small segment files, so seeking never depends on byte ranges.
# Web mp4 masters live in media-src/ (not deployed). Usage: scripts/make-hls.sh [path/in/media-src.mp4 ...]
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT/media-src"
files=("$@"); [ ${#files[@]} -eq 0 ] && mapfile -t files < <(find . -name '*.mp4' | sort)
for f in "${files[@]}"; do
  f=${f#./}; out=hls/${f%.mp4}
  out=$ROOT/public/media/$out; rm -rf "$out"; mkdir -p "$out"
  ffmpeg -nostdin -v error -y -i "$f" -map 0:v:0 -c copy -f hls -hls_time 4 -hls_playlist_type vod \
    -hls_segment_type fmp4 -hls_fmp4_init_filename init.mp4 -hls_segment_filename "$out/s%03d.m4s" "$out/index.m3u8"
  # Short, small loop for the hover preview on project cards (first 4 s, 640 px wide).
  pv=$ROOT/public/media/preview/$f; mkdir -p "$(dirname "$pv")"
  ffmpeg -nostdin -v error -y -t 4 -i "$f" -an -vf "scale='min(640,iw)':-2" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$pv"
  echo "$out $(ls "$out" | wc -l) files"
done
