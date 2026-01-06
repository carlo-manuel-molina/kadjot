# 🏋️‍♂️ Kadjot Fitness

**A progressive core strength training and fitness tracking application with localhost deployment.**

## 📋 Overview

Kadjot Fitness is a comprehensive fitness management system designed for tracking and managing a progressive 12-week core strength program. The app includes:

- **Dynamic Daily Schedule**: Activities adjust based on your program start date
- **Progress Tracking**: Monitor daily, weekly, and overall progress
- **Calendar Integration**: Export activities to Google Calendar (.ics files)
- **Flexible Scheduling**: Accommodates missed activities and late starts
- **Comprehensive Exercise Library**: Detailed instructions with reference images
- **Mobile-Friendly**: Works on desktop, tablet, and mobile devices

## 🎯 Features

### Core Functionality
- ✅ **Progressive Program**: 12-week core strength training program with increasing difficulty
- 📅 **Smart Scheduling**: Dynamic 7-day activity cycle that aligns with your start date
- ✔️ **Activity Tracking**: Check off completed activities, mark missed ones as done
- 📊 **Progress Dashboard**: Visual progress bars for daily, weekly, and overall completion
- 🔔 **Calendar Events**: Generate Google Calendar events for your daily schedule
- 🔄 **Fresh Start**: Reset program with double confirmation
- 📱 **Responsive Design**: Works seamlessly across all devices

### Exercise Categories
- 🏃‍♂️ Beach/Sand Running
- 💪 Core Strength Training
- 🧘 Mobility & Stretching
- 🪑 Desk Reset Exercises
- 🌅 Morning/Evening Routines

## 🚀 Quick Start

### Prerequisites
- Python 3.x (for static file server)
- Modern web browser (Chrome, Safari, Firefox, Edge)
- MySQL (optional, for future API integration)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/kadjot-fitness.git
cd kadjot-fitness
```

2. **Start the localhost server:**
```bash
chmod +x start.sh
./start.sh
```

3. **Open in your browser:**
```
http://localhost:8080/app/dashboard.html
```

4. **Stop the server when done:**
```bash
./stop.sh
```

## 📁 Project Structure

```
kadjot-fitness/
├── app/
│   ├── dashboard.html          # Main dashboard
│   ├── api-service.js          # API integration layer (future)
│   ├── daily_progress/         # Generated daily plans
│   └── README.txt
├── backend/                    # Node.js/Express backend (optional)
│   ├── server.js
│   ├── schema.sql
│   ├── config.example.js       # Database config template
│   └── package.json
├── images/
│   └── ref/                    # Exercise reference images
├── DETAILED_CORE_PROGRAM.html  # Full exercise instructions
├── BEACH_RUNNING_TIPS.html
├── DYNAMIC_SCHEDULE_EXPLAINED.html
├── IPHONE_ALARMS_SETUP.html
├── PACKAGE_INDEX.html
├── start.sh                    # Start localhost server
├── stop.sh                     # Stop localhost server
└── README.md
```

## 💾 Data Storage

Currently using **localStorage** (browser-based storage):
- ✅ No server required
- ✅ Works offline
- ⚠️ Data is device-specific
- ⚠️ Clearing browser data deletes progress

**Future Enhancement**: MySQL backend with REST API (in development)

## 🔧 Advanced Setup (Optional Backend)

### MySQL Backend Setup

1. **Install dependencies:**
```bash
cd backend
npm install
```

2. **Configure database:**
```bash
# Copy config template
cp config.example.js config.js

# Edit config.js with your MySQL credentials
nano config.js
```

3. **Create database:**
```bash
mysql -u root -p -e "CREATE DATABASE kadjot_fitness;"
mysql -u root -p kadjot_fitness < schema.sql
```

4. **Start backend server:**
```bash
npm start
```

Backend API will be available at `http://localhost:3000`

## 📖 Usage Guide

### First Time Setup

1. **Open Dashboard**: Navigate to `http://localhost:8080/app/dashboard.html`
2. **Set Program Start Date**: Choose when you want to begin the program
3. **Set Day Start Time**: Your typical wake-up time (default: 05:00)
4. **Click "Update Program"**

### Daily Workflow

1. **View Today's Activities**: Automatically displays based on program day
2. **Check Off Completed**: Click checkboxes as you complete activities
3. **Generate Daily Plan**: Download a detailed HTML schedule
4. **Export Calendar Events**: Import .ics file into Google Calendar

### Managing Missed Activities

- **Missed activities** show a "Missed" badge in red
- **Checkboxes remain enabled** - you can mark them complete anytime
- **Progress updates automatically** when you check them off

### Resetting the Program

1. Click **"🔄 Fresh Start"** button
2. Confirm **twice** (safety measure)
3. All progress data is cleared
4. Set new start date and begin again

## 🎨 Customization

### Modifying Activities

Edit the `weekActivities` object in `dashboard.html`:

```javascript
var weekActivities = {
    'monday': [
        { id: 'morning-routine-mon', name: 'Morning Routine', time: '05:00', ... }
    ],
    // ... more days
};
```

### Changing Colors/Styles

All styles are embedded in `dashboard.html`:
- Search for `<style>` tag
- Modify CSS variables and classes
- Refresh browser to see changes

## 🐛 Troubleshooting

### Checkboxes Not Clickable
- Open browser console (Cmd+Option+J on Mac, F12 on Windows)
- Check for JavaScript errors
- Ensure program start date is not in the future

### Activities Not Showing
- Verify program start date is set
- Check console for "Checkbox Logic" debug info
- Ensure browser localStorage is enabled

### Calendar Events Not Working
- Generate events after setting start date
- Import .ics file directly into Google Calendar
- Check that file downloaded successfully

### Server Won't Start
```bash
# Kill any existing process on port 8080
lsof -ti:8080 | xargs kill -9

# Start server again
./start.sh
```

## 📱 Mobile Access

### Option 1: Local Network Access
1. Find your computer's IP address:
```bash
ifconfig | grep "inet "
```
2. On mobile device, navigate to:
```
http://YOUR_IP_ADDRESS:8080/app/dashboard.html
```

### Option 2: Deploy to Web Server
- Deploy to GitHub Pages, Netlify, or Vercel
- No backend required for basic functionality
- See deployment guides in `/backend/README.md`

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use and modify for personal use.

## 👤 Author

**Carlo Manuel Molina**
- Project: Kadjot Fitness
- Location: Philippines 🇵🇭

## 🙏 Acknowledgments

- Exercise references from various fitness resources
- Built with vanilla JavaScript (no frameworks!)
- Progressive enhancement approach

## 📞 Support

Having issues? Check:
1. Browser console for errors
2. Troubleshooting section above
3. Open an issue on GitHub

---

**Start your fitness journey today! 💪**

Visit: `http://localhost:8080/app/dashboard.html`
