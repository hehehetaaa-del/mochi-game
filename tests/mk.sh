# 테스트용 페이지: 서버 주소를 바꾸고, ?upd 가 없으면 업데이트 알림을 본 걸로 해 둬요
sed "s#'https://mochi-g1l3.onrender.com'#'http://localhost:10559'#" ${SRC:-../src/index.html} | python3 -c "
import sys;s=sys.stdin.read();v=__import__('re').search(r\"const UPD=\{v:'([^']+)'\",s).group(1)
s=s.replace('<script>','<script>try{if(!/upd/.test(location.search))localStorage.setItem(\"mochi_upd\",\"'+v+'\")}catch(e){}</script><script>',1);sys.stdout.write(s)" > /tmp/rt5/index.html
cp ../server/server.js /tmp/rt5/server/
