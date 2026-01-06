# Kadjot Fitness Web App 💪

Your progressive 12-week fitness program running on localhost!

## 🚀 Quick Start

### Start the Server:
```bash
cd ~/Sites/kadjot
python3 -m http.server 8080
```

### Access the App:
Open in browser: **http://localhost:8080/app/dashboard.html**

## 📱 Bookmarks for Easy Access

Add these to your Safari bookmarks:

- **Dashboard**: `http://localhost:8080/app/dashboard.html`
- **Instructions**: `http://localhost:8080/DETAILED_CORE_PROGRAM.html`
- **Package Index**: `http://localhost:8080/PACKAGE_INDEX.html`

## ✅ Benefits of Localhost

1. **✅ Links work perfectly** - Anchor links (#section) work over HTTP
2. **✅ No Safari security restrictions** - HTTP protocol, not file://
3. **✅ Fast** - All files served locally
4. **✅ Works on all devices** - Access from iPhone on same network

## 🌐 Access from iPhone (Same WiFi)

1. Find your Mac's IP address:
```bash
ipconfig getifaddr en0
```

2. On iPhone Safari, go to:
```
http://YOUR_MAC_IP:8080/app/dashboard.html
```

Example: `http://192.168.1.100:8080/app/dashboard.html`

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal running the server

Or kill it:
```bash
pkill -f "python3 -m http.server 8080"
```

## 🔄 Auto-Start on Login (Optional)

Create a LaunchAgent to start automatically:

1. Create file: `~/Library/LaunchAgents/com.kadjot.fitness.plist`
2. Add server configuration
3. Load: `launchctl load ~/Library/LaunchAgents/com.kadjot.fitness.plist`

## 📂 File Structure

```
~/Sites/kadjot/
├── app/
│   ├── dashboard.html          ← Main app
│   ├── daily_progress/
│   └── ...
├── images/
├── md/
├── DETAILED_CORE_PROGRAM.html
└── README_LOCALHOST.md         ← This file
```

## 🎯 Features That Now Work

- ✅ **Clickable activity links** - Opens instructions in new tab
- ✅ **Anchor links** - Jumps to exact exercise section
- ✅ **Calendar events** - Download .ics files
- ✅ **Data persistence** - localStorage works
- ✅ **Fresh Start** - Reset button works
- ✅ **Progressive tracking** - 12-week program

## 🔧 Troubleshooting

**Port 8080 already in use?**
```bash
python3 -m http.server 8081
# Then use http://localhost:8081/app/dashboard.html
```

**Can't access from iPhone?**
- Make sure both devices on same WiFi
- Check Mac firewall settings
- Try: System Settings → Network → Firewall → Allow incoming connections

**Links still not working?**
- Hard refresh: Cmd + Shift + R
- Clear Safari cache
- Make sure using http://localhost, not file://

---

**Server Status:** Running on port 8080  
**Access URL:** http://localhost:8080/app/dashboard.html  
**Created:** January 5, 2026
