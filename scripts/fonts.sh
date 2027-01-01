#!/bin/sh
# 원고에 쓰인 글자만 담아 글꼴 크기를 줄입니다. 원고를 바꾸면 다시 실행합니다. (pip install fonttools brotli)
cd "$(dirname "$0")/.." && mkdir -p public/qt/fonts
for w in Regular Bold; do [ -f fonts/GowunBatang-$w.ttf ] || curl -sSfL -o fonts/GowunBatang-$w.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/gowunbatang/GowunBatang-$w.ttf; done
cat public/qt/data.js public/qt/q[1-4].js public/qt/app.js > /tmp/qt-chars.txt
for w in Regular Bold; do l=$(echo $w|tr A-Z a-z); python3 -m fontTools.subset fonts/GowunBatang-$w.ttf  --unicodes=U+20-7E,U+B7,U+2013,U+2018-201D,U+2026 --text-file=/tmp/qt-chars.txt --flavor=woff2 --output-file=public/qt/fonts/qt-$l.woff2; done
