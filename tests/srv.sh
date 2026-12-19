cd /tmp/rt5; pkill -f "node server/server.js"; sleep .3; echo '{"users":{},"rec":{},"worlds":{}}' > server/data.json; (PORT=10559 nohup node server/server.js > log 2>&1 &); sleep 1.2
