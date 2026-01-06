# ⚡ Quick Start - Kadjot Fitness

**Get up and running in under 5 minutes!**

---

## 🚀 Super Fast Setup

### 1. Clone the Repo
```bash
git clone https://github.com/YOUR_USERNAME/kadjot-fitness.git
cd kadjot-fitness
```

### 2. Start the Server
```bash
./start.sh
```

### 3. You're Done! 🎉
The app will open automatically in Safari at:
```
http://localhost:8080/app/dashboard.html
```

---

## 📋 First Time Use

### Step 1: Set Your Program Start Date
1. Look for **"Program Configuration"** card
2. Click the date picker
3. Choose when you want to start (today or any future date)
4. Set your day start time (default: 05:00)
5. Click **"Update Program"**

### Step 2: View Today's Activities
The **"Today's Activities"** card will show:
- 🟢 **NOW!** - Activities happening within 30 minutes
- 🔴 **Missed** - Activities you've passed (but can still check off!)
- 🔵 **Upcoming** - Activities scheduled for later

### Step 3: Check Off Activities
- Click the checkbox when you complete an activity
- Progress bars update automatically
- You can mark missed activities as done anytime

### Step 4: Download Your Schedule (Optional)
- **Generate Today's Plan** → Downloads an HTML file with full schedule
- **📅 Calendar Events** → Downloads .ics file for Google Calendar

---

## 📱 Mobile Access

### Same Device:
Already works! Just open the URL in your mobile browser.

### Different Device (Same Network):
1. Find your computer's IP:
```bash
ipconfig getifaddr en0
```
2. On your phone, go to:
```
http://YOUR_IP_ADDRESS:8080/app/dashboard.html
```

---

## 💪 Your 7-Day Activity Cycle

**The program follows a 7-day cycle that starts on YOUR chosen date:**

| Program Day | Main Activity | Duration |
|-------------|---------------|----------|
| Day 1 | Core Strength | 25 min |
| Day 2 | Beach/Sand Running | 30 min |
| Day 3 | Core Strength | 25 min |
| Day 4 | Mobility & Stretching | 30 min |
| Day 5 | Core Strength | 25 min |
| Day 6 | Beach/Sand Running (Flexible) | 30 min |
| Day 7 | Mobility & Stretching (Optional) | 20 min |

**Plus daily activities:**
- 🌅 Morning routine
- 🪑 Desk resets (3x per day)
- 🧘 Evening stretching

---

## 🎯 Quick Tips

### ✅ DO:
- ✅ Check off activities as you complete them
- ✅ Mark missed activities as done if you do them late
- ✅ Export calendar events to get reminders
- ✅ Click activity names to see detailed instructions
- ✅ Use on mobile for on-the-go tracking

### ❌ DON'T:
- ❌ Clear your browser data (you'll lose progress)
- ❌ Forget to set your program start date
- ❌ Skip the warm-up exercises
- ❌ Feel bad about missed activities - just check them off when you do them!

---

## 🔄 Common Actions

### Reset Your Program
1. Scroll to **"Quick Actions"** card
2. Click **"🔄 Fresh Start"**
3. Confirm **twice** (safety feature)
4. Set new start date
5. Begin again!

### View Exercise Instructions
1. Click any **activity name** (blue underlined text)
2. Opens in new tab with detailed instructions
3. Includes reference images and form tips

### Generate Calendar Events
1. Click **"📅 Calendar Events"** button
2. Downloads `.ics` file
3. Import into Google Calendar:
   - Open Google Calendar
   - Click ⚙️ Settings
   - Click "Import & Export"
   - Choose the downloaded `.ics` file

---

## 📚 Learn More

- **Full Documentation**: See [README.md](README.md)
- **Deployment Options**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Exercise Details**: Open `DETAILED_CORE_PROGRAM.html`
- **Version History**: See [CHANGELOG.md](CHANGELOG.md)

---

## 🆘 Troubleshooting

### Server Won't Start
```bash
# Kill existing server
lsof -ti:8080 | xargs kill -9

# Try again
./start.sh
```

### Page is Blank
1. Open browser console (Cmd+Option+J)
2. Check for errors
3. Try hard refresh (Cmd+Shift+R)

### Checkboxes Don't Work
1. Check console for errors
2. Verify program start date is set
3. Make sure the activity isn't in the future

### Progress Not Saving
- Check browser allows localStorage
- Don't use Private/Incognito mode
- Don't clear browser data

---

## 🎉 You're All Set!

**Bookmark this page**: `http://localhost:8080/app/dashboard.html`

**Remember to:**
1. ✅ Run `./start.sh` each time you restart your computer
2. ✅ Check off activities daily
3. ✅ Review your progress weekly
4. ✅ Adjust intensity as you improve

---

**Questions?** Check [README.md](README.md) or open an issue on GitHub.

**Ready to transform your fitness? Let's go! 💪**
