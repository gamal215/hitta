#!/usr/bin/env bash
# فحص قبل النشر: بيفتح اللعبة في كروم هيدلس ويشوف كل فريم سليم.
# بيفشل (كود ١) لو أي وقت أو أي سايل رمى خطأ في أي فريم، أو لو الحلقة وقفت
# وحرّكت أقل من المتوقّع. الاستخدام:
#   ./check.sh                          # على السيرفر المحلي (بورت 8914)
#   ./check.sh https://gamal215.github.io/hitta/
set -u

URL="${1:-http://localhost:8914/}"
FRAMES="${2:-300}"
CHROME="${CHROME:-google-chrome}"
EXPECT=$(awk -v f="$FRAMES" 'BEGIN { printf "%.2f", f / 60 }')
fail=0

title_of() {
  "$CHROME" --headless=new --disable-gpu --no-sandbox \
    --virtual-time-budget="${BUDGET:-8000}" --dump-dom "$1" 2>/dev/null |
    grep -o "<title>[^<]*</title>" | head -1
}

check_one() {
  local label="$1"
  local url="$2"
  local want_t="$3"
  local title err ferr t
  title=$(title_of "$url")
  body=${title#<title>}
  body=${body%</title>}
  err=$(printf '%s' "$body" | sed -n 's/^err=\([^ ]*\).*/\1/p')
  ferr=$(printf '%s' "$body" | sed -n 's/.* ferr=\([0-9]*\).*/\1/p')
  t=$(printf '%s' "$body" | sed -n 's/.* t=\([0-9.]*\).*/\1/p')
  ferr=${ferr:-0}
  if [ -z "$err" ]; then
    printf 'FAIL %-26s ما فيش عنوان تشخيص — الصفحة ما اشتغلتش\n' "$label"
    fail=1
    return
  fi
  if [ "$err" != "none" ] || [ "$ferr" != "0" ]; then
    printf 'FAIL %-26s err=%s ferr=%s\n' "$label" "$err" "$ferr"
    fail=1
    return
  fi
  if [ -n "$want_t" ]; then
    if awk -v got="$t" -v want="$want_t" 'BEGIN { exit !(got + 0 >= want + 0 - 0.05) }'; then
      printf 'ok   %-26s t=%s (متوقّع %s)\n' "$label" "$t" "$want_t"
    else
      printf 'FAIL %-26s الحلقة وقفت: t=%s والمتوقّع %s\n' "$label" "$t" "$want_t"
      fail=1
    fi
  else
    printf 'ok   %-26s t=%s\n' "$label" "$t"
  fi
}

# كل وقت وكل سايل، مع ٣٠٠ فريم متسلسلة: أي خطأ في أي فريم بيظهر هنا
for q in "" "time=dawn" "time=dusk" "time=night" "fluid=lava" "fluid=honey" "fluid=oil" "brush=w&hue=170&dens=0.9" "brush=w&hue=30&dens=0.2" "postcard=1" "postcard=1&time=night"; do
  label=${q:-default}
  check_one "$label" "${URL}?debug=1&frames=${FRAMES}&${q}" "$EXPECT"
done

# وبعدين تشغيل حقيقي بالوقت (من غير frames): بيتأكد إن حلقة الحركة نفسها
# مكمّلة بعد ثواني، مش واقفة على أول فريم
# التحميل البارد على اللايف بياخد وقت، فبنعيد المحاولة بدل ما نعلن
# فشل كاذب — ولو الحلقة واقفة فعلاً كل المحاولات بتفشل، فالبوابة لسه بتمسك.
BUDGET=15000
rt_ok=0
rt_t=0
for attempt in 1 2 3; do
  rt=$(title_of "${URL}?debug=1")
  rt_body=${rt#<title>}
  rt_body=${rt_body%</title>}
  rt_t=$(printf %s "$rt_body" | sed -n "s/.* t=\([0-9.]*\).*/\1/p")
  rt_err=$(printf %s "$rt_body" | sed -n "s/^err=\([^ ]*\).*/\1/p")
  if [ "$rt_err" = "none" ] && awk -v got="${rt_t:-0}" "BEGIN { exit !(got + 0 >= 0.02) }"; then
    printf "ok   %-26s t=%s (متوقّع 0.02)\n" "realtime" "$rt_t"
    rt_ok=1
    break
  fi
  sleep 2
done
BUDGET=8000
if [ "$rt_ok" -ne 1 ]; then
  printf "FAIL %-26s الحلقة وقفت: t=%s والمتوقّع 0.02 بعد ٣ محاولات\n" "realtime" "$rt_t"
  fail=1
fi

if [ "$fail" -ne 0 ]; then
  echo
  echo "الفحص فشل — ما تنشرش."
  exit 1
fi
echo
echo "الفحص عدّى: كل الأوقات والسوايل، و${FRAMES} فريم، والحلقة شغالة."
