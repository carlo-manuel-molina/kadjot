#!/bin/bash

# Kadjot Fitness App Launcher
# Simple script to start the localhost server and open the app

echo "🏋️  Starting Kadjot Fitness Web App..."
echo ""

# Check if port 8080 is already in use
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️  Port 8080 is already in use!"
    echo "   Trying port 8081 instead..."
    PORT=8081
else
    PORT=8080
fi

# Start the server in background
cd ~/Sites/kadjot
echo "🚀 Starting server on port $PORT..."
python3 -m http.server $PORT > /dev/null 2>&1 &
SERVER_PID=$!

# Wait a moment for server to start
sleep 2

# Open in Safari
echo "🌐 Opening in Safari..."
open -a Safari "http://localhost:$PORT/app/dashboard.html"

echo ""
echo "✅ Kadjot Fitness App is running!"
echo ""
echo "   📱 Dashboard: http://localhost:$PORT/app/dashboard.html"
echo "   📖 Instructions: http://localhost:$PORT/DETAILED_CORE_PROGRAM.html"
echo ""
echo "   Server PID: $SERVER_PID"
echo ""
echo "🛑 To stop the server:"
echo "   pkill -f 'python3 -m http.server $PORT'"
echo ""
echo "Press Ctrl+C to exit this script (server will keep running)"
echo ""

# Keep script alive so user sees the message
read -p "Press Enter to close this message (server continues running)..."
