#!/bin/bash

# Script để test upload video lên Dailymotion với channel tùy chỉnh
# Sử dụng: ./test-dailymotion-upload.sh

# Lấy các biến môi trường
DAILYMOTION_CHANNEL=${DAILYMOTION_CHANNEL:-"trand.kby31"}
ACCESS_TOKEN=${ACCESS_TOKEN:-"c21ZSlcNTEQEPQBDKQBKIGQyTB14fDNxGFwVWVAwK1ks"}
UPLOAD_URL=${UPLOAD_URL:-"https://upload-001.dmcdn.net/files/ea8c7d9a7fa254f0797907aa3fc0e77f.mp4#YWNvZGVjPUFBQyZiaXRyYXRlPTExMTkwNTkmZGltZW5zaW9uPTU3NngxMDI0JmR1cmF0aW9uPTE1MDAwJmZvcm1hdD1NUEVHLTQmaGFzaD1lYmNiOGQxMGNmZGI2YjVmN2UyMDJiNGJiMmEzMDk0Nzc2ODllYzdiJm5hbWU9dmlkZW8xJnNlYWw9OTczNGMzMDVjMjZiNWFjNDE2MmJhYzQ2YmZkZDg1NmImc2l6ZT0yMDk4MjM2JnN0cmVhbWFibGU9WWVzJnZjb2RlYz1BVkM="}

echo "🎬 Testing Dailymotion upload với channel: $DAILYMOTION_CHANNEL"
echo "📤 Upload URL: $UPLOAD_URL"
echo "🔑 Access Token: ${ACCESS_TOKEN:0:20}..."

# Test curl command
curl -X POST \
  -H 'Content-Type: application/x-www-form-urlencoded' \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -d "url=$UPLOAD_URL" \
  "https://api.dailymotion.com/user/$DAILYMOTION_CHANNEL/videos"

echo ""
echo "✅ Test completed!"
