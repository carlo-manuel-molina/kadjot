# Changelog

All notable changes to the Kadjot Fitness project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-01-06

### 🎉 Initial Release

#### Added
- **Progressive Core Fitness Program**: Complete 12-week training system
- **Dynamic Dashboard**: Real-time activity tracking with progress visualization
- **Flexible Scheduling**: Program adapts to any start date and day cycle
- **Activity Tracking**: 
  - Check off completed activities
  - Manually mark missed activities as done
  - Disabled checkboxes for future activities
- **Progress Metrics**:
  - Daily completion percentage
  - Weekly progress tracking
  - Overall program progress
  - Training history log
- **Calendar Integration**: Export daily schedule to Google Calendar (.ics format)
- **Exercise Library**: 
  - Detailed instructions with reference images
  - Cat-Cow stretches with warm-up guide
  - Standing torso rotations
  - Standing knee raises
  - Core strength exercises
  - Beach/sand running tips
- **Smart Features**:
  - Real-time activity status (Upcoming, NOW!, Missed)
  - Automatic late-activity detection
  - Countdown for programs starting in future
  - Clickable activity links to detailed instructions
- **Data Management**:
  - localStorage-based persistence
  - Double-confirmation program reset
  - Automatic cleanup of old progress data
  - Export/import functionality (planned)
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Localhost Deployment**: Simple Python-based web server

#### Technical Features
- Vanilla JavaScript (no frameworks)
- CSS Grid and Flexbox layouts
- Progressive enhancement approach
- Console debugging tools
- Cache-busting for updates
- Mobile-friendly touch interactions

#### Documentation
- Comprehensive README with setup instructions
- Deployment guide for multiple platforms
- Troubleshooting section
- API documentation (for future backend)
- Exercise instruction HTML files
- iPhone alarm setup guide

#### Backend (Optional)
- Node.js/Express API server
- MySQL database schema
- User authentication structure (planned)
- RESTful API endpoints (in development)
- CORS-enabled for frontend integration

### 🐛 Bug Fixes
- Fixed checkbox click issues with missed activities
- Resolved displayDate vs today date confusion in toggle logic
- Fixed calendar events downloading for wrong date
- Corrected week calculation to align with program start date
- Fixed history showing activities before program start
- Resolved progress showing percentages before program starts
- Fixed activity links not opening in new tabs
- Resolved Safari file:// protocol restrictions with localhost

### 🔧 Technical Improvements
- Migrated from file:// to http://localhost for proper link anchors
- Added extensive console logging for debugging
- Implemented date-aware checkbox enabling/disabling
- Enhanced progress calculation accuracy
- Improved data cleanup on program reset
- Added toast notifications for user feedback

### 📚 Documentation
- Added DEPLOYMENT.md with 5 deployment options
- Created comprehensive README.md
- Added inline code documentation
- Created BEACH_RUNNING_TIPS.html
- Created DYNAMIC_SCHEDULE_EXPLAINED.html
- Added exercise warm-up instructions

### 🎨 UI/UX
- Modern gradient color scheme
- Smooth animations and transitions
- Clear visual hierarchy
- Activity status badges (NOW!, Missed, Upcoming)
- Progress bars with percentage display
- Responsive card-based layout
- Mobile-optimized touch targets

---

## [Future Releases]

### Planned Features (v1.1.0)
- [ ] MySQL backend integration
- [ ] User authentication
- [ ] Multi-device sync
- [ ] Progressive Web App (PWA) support
- [ ] Offline mode
- [ ] Custom exercise templates
- [ ] Workout intensity tracking
- [ ] Rest timer functionality
- [ ] Exercise video tutorials
- [ ] Social sharing features

### Under Consideration (v2.0.0)
- [ ] Mobile native apps (iOS/Android)
- [ ] Apple Health integration
- [ ] Google Fit integration
- [ ] Nutrition tracking
- [ ] Sleep tracking
- [ ] AI-powered recommendations
- [ ] Community challenges
- [ ] Coach/trainer accounts
- [ ] Custom program builder
- [ ] Export to PDF

---

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 1.0.0 | 2026-01-06 | Initial release with core functionality |

---

## Contributors

- **Carlo Manuel Molina** - Initial development and design

---

## License

MIT License - See LICENSE file for details
