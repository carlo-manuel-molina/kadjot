#!/bin/bash

# Stop Kadjot Fitness App Server

echo "🛑 Stopping Kadjot Fitness Web App..."
echo ""

# Find and kill the server process
PIDS=$(pgrep -f "python3 -m http.server 808")

if [ -z "$PIDS" ]; then
    echo "ℹ️  No server found running on port 8080/8081"
else
    echo "📋 Found server process(es): $PIDS"
    pkill -f "python3 -m http.server 808"
    sleep 1
    echo "✅ Server stopped!"
fi

echo ""
