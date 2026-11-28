#!/bin/sh
# Сваля снимките на машините от altinmakina.net (има съгласие от производителя)
# в public/machines. Пуска се от главната папка на проекта:
#   sh scripts/fetch-images.sh
# Скриптът може да се пуска многократно: вече свалените файлове се прескачат.

set -u
BASE="https://altinmakina.net/img"
DEST="public/machines"
mkdir -p "$DEST"

get() {
  name="$1"; path="$2"
  if [ -s "$DEST/$name" ]; then
    echo "има  $name"
    return
  fi
  if curl -fsSL --retry 2 -m 60 -o "$DEST/$name" "$BASE/$path"; then
    echo "ок   $name"
  else
    rm -f "$DEST/$name"
    echo "ГРЕШКА $name  ($BASE/$path)"
  fi
}

get tk-2516.png          yeni_resim/resim2.png
get tk-2516-2.png        products/cnc2.png
get tk-2516-3.png        products/cnc3.png
get tk-2516-new.png      news/1.png
get leather-1625.png     golden_tk/gboslu.png
get ck9-1670.png         golden_ck/2.png
get sponge-2516.jpg      sunger_kesim/sunger6.jpg
get spreader.png         products/serim1.png
get shaker.png           yeni_resim/resim6.png
get plotter-icon.png     yeni_resim/resim10.png
get plotter-smart.png    yeni_resim/resim13.png
get design-cad.png       yeni_resim/resim12.png
get fabric-check-woven.png yeni_resim/resim5.png
get fabric-check-knit.png  yeni_resim/resim4.png
get sewing.png           products/dikis2.png
