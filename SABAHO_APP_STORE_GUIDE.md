# Sabaho Canada - App Store Deployment Guide

## App Information
- **App Name**: Sabaho Canada
- **Developer**: Original Media Production
- **Website**: www.originalmultimedia.com
- **App URL**: https://sabaho.ca
- **Category**: Entertainment, News, Productivity
- **Color Scheme**: Tech Yellow (#FFD700), Cyan (#00FFFF), White, Dark Grey (#1a1a1a)

## 1. Chrome Web Store (PWA)

### Prerequisites
- Google Developer Account ($5 one-time fee)
- Chrome Web Store Developer Dashboard access

### Steps to Publish

1. **Create App Package**
```bash
cd /app/frontend
npm run build
```

2. **Create manifest.json** (Already configured)
   - Location: `/app/frontend/public/manifest.json`
   - Theme color: #FFD700 (Yellow)
   - Background: #1a1a1a (Dark Grey)

3. **Create Icons**
Required sizes:
- 16x16, 48x48, 128x128 (Chrome Web Store)
- 192x192, 512x512 (PWA)

4. **Package for Chrome Web Store**
```bash
# Create zip of build folder
cd build
zip -r sabaho-canada.zip *
```

5. **Upload to Chrome Web Store**
   - Go to: https://chrome.google.com/webstore/devconsole
   - Click "New Item"
   - Upload `sabaho-canada.zip`
   - Fill in details (see App Store Listing below)

### Chrome Web Store Listing

**App Title**: Sabaho Canada - Media & Podcast Hub

**Short Description** (132 chars max):
Official Sabaho Canada app - Stream podcasts, radio, access digital marketing services & magazines.

**Detailed Description** (16,000 chars max):
```
🌟 Sabaho Canada - Where Innovations Become Reality 🌟

The official Progressive Web App for Sabaho Canada brings you the complete Original Media Production experience right to your device. Stream, engage, and connect with Canadian content like never before.

✨ KEY FEATURES:

📻 RADIO STATIONS
• 6 live streaming radio stations
• Canada Cafe Radio - Talk & Entertainment
• CBC Radio One - News & Current Affairs
• Indie Canadian Music, Jazz Manitoba, Rock Canada & Urban Beats
• High-quality audio streaming
• Interactive player controls

🎙️ CANADA CAFE PODCAST
• Full episode library
• Embedded audio player
• Season and episode management
• Download episodes for offline listening
• Behind-the-scenes content

📰 DIGITAL MAGAZINE
• Latest issues of Sabaho Canada Magazine
• Industry insights and creative stories
• Photography, film, marketing content
• Downloadable PDF issues
• Archive access

🎯 DIGITAL MARKETING SERVICES
• Social Media Marketing
• Brand Development
• SEO & Content Marketing
• Video Marketing
• Analytics & Insights
• Influencer Marketing

📺 MEDIA PRODUCTIONS
• Portfolio of award-winning work
• Documentaries, commercials, music videos
• Behind-the-scenes footage
• Project showcases

📬 DIRECT SUBMISSION
• Submit your project ideas
• Book services directly
• Fast response time
• Integrated contact forms

🎨 BEAUTIFUL DESIGN
• Sleek dark theme with tech yellow accents
• Smooth animations and transitions
• Fully responsive mobile-first design
• Works offline after installation

🚀 INSTANT ACCESS
• No download required (works in browser)
• Install as standalone app
• Fast loading times
• Secure and private

📍 PROUDLY CANADIAN
Based in Winnipeg, Manitoba, Sabaho Canada serves media production clients across the country while showcasing the best of Canadian creativity and innovation.

💼 ABOUT ORIGINAL MEDIA PRODUCTION
With 15+ years of combined experience, Original Media Production brings together expert storytellers, filmmakers, and digital marketers to create content that matters.

🔔 STAY CONNECTED
• Latest news and updates
• Exclusive content
• Event notifications
• New podcast episodes

Download Sabaho Canada today and experience the future of Canadian media!

Keywords: podcast, radio, streaming, media production, digital marketing, Canadian content, entertainment, news, magazine
```

**Category**: Entertainment > Media & Video

**Language**: English

**Screenshots Required**: 1280x800 or 640x400 (5 required)
1. Homepage with Sabaho hero
2. Podcast player
3. Radio stations
4. Magazine library
5. Digital marketing services

---

## 2. Google Play Store (TWA - Trusted Web Activity)

### Prerequisites
- Google Play Console Account ($25 one-time fee)
- Android Studio
- Signing key

### Steps to Create TWA App

1. **Install Bubblewrap**
```bash
npm install -g @bubblewrap/cli
```

2. **Initialize TWA Project**
```bash
bubblewrap init --manifest=https://sabaho.ca/manifest.json
```

3. **Configure TWA**
```
App name: Sabaho Canada
Package name: ca.sabaho.app
Host: sabaho.ca
Start URL: https://sabaho.ca
Theme color: #FFD700
Background color: #1a1a1a
Navigation color: #FFD700
Icon URL: https://sabaho.ca/logo512.png
```

4. **Build APK**
```bash
bubblewrap build
```

5. **Upload to Google Play Console**
   - Go to: https://play.google.com/console
   - Create new app
   - Upload AAB/APK
   - Fill in store listing

### Google Play Store Listing

**App Title**: Sabaho Canada - Media Hub

**Short Description** (80 chars max):
Stream podcasts, radio, magazines & more. Official Sabaho Canada app.

**Full Description** (4,000 chars max):
[Use same description as Chrome Web Store, condensed]

**Category**: Entertainment > Music & Audio

**Content Rating**: Everyone

**Screenshots Required**: 
- Phone: 1080x1920 (2-8 required)
- Tablet: 1024x768 or 768x1024 (optional)

**Feature Graphic**: 1024x500

---

## 3. Apple App Store (iOS)

### Prerequisites
- Apple Developer Account ($99/year)
- macOS with Xcode
- App Store Connect access

### Steps to Create iOS App

1. **Use Capacitor to Convert PWA**
```bash
npm install @capacitor/core @capacitor/cli
npx cap init "Sabaho Canada" "ca.sabaho.app"
```

2. **Add iOS Platform**
```bash
npx cap add ios
npm run build
npx cap sync
```

3. **Open in Xcode**
```bash
npx cap open ios
```

4. **Configure App in Xcode**
   - Set bundle identifier: ca.sabaho.app
   - Set version: 1.0.0
   - Configure signing
   - Add app icons (all required sizes)

5. **Submit to App Store Connect**
   - Archive app in Xcode
   - Upload to App Store Connect
   - Fill in metadata

### App Store Listing

**App Name**: Sabaho Canada

**Subtitle**: Media, Podcast & Radio Hub

**Description** (4,000 chars max):
[Use same description as Chrome Web Store]

**Category**: Primary: Entertainment, Secondary: News

**Keywords** (100 chars max):
podcast,radio,canada,media,marketing,magazine,streaming,entertainment

**Screenshots Required**:
- 6.5" iPhone: 1284x2778 (3-10 required)
- 5.5" iPhone: 1242x2208 (if supporting older devices)
- iPad Pro: 2048x2732 (if universal app)

**App Preview Video** (Optional but recommended):
- 15-30 seconds
- Show key features

---

## 4. Microsoft Store (Windows 11)

### Prerequisites
- Microsoft Partner Center Account (Free)
- PWA Builder

### Steps

1. **Use PWA Builder**
   - Go to: https://www.pwabuilder.com
   - Enter: https://sabaho.ca
   - Click "Build My PWA"
   - Download Windows package

2. **Upload to Microsoft Store**
   - Go to Partner Center
   - Create new app
   - Upload package
   - Fill in listing

---

## Required Assets Checklist

### Icons
- [ ] 16x16 (favicon)
- [ ] 48x48 (Chrome extension)
- [ ] 128x128 (Chrome Web Store)
- [ ] 192x192 (PWA)
- [ ] 512x512 (PWA)
- [ ] 1024x1024 (iOS App Store)

### Screenshots
- [ ] Desktop/Web (1280x800) x 5
- [ ] Android Phone (1080x1920) x 3
- [ ] iPhone (1284x2778) x 3
- [ ] Tablet (optional)

### Graphics
- [ ] Feature Graphic (1024x500) for Google Play
- [ ] App Preview Video (optional)
- [ ] Promotional images

### Text Content
- [ ] App descriptions (all stores)
- [ ] Keywords
- [ ] Privacy policy URL
- [ ] Terms of service URL

---

## Privacy Policy & Terms

**Privacy Policy URL**: https://sabaho.ca/privacy
**Terms of Service URL**: https://sabaho.ca/terms

### Required Information
- Data collection practices
- How data is used
- Third-party services
- Contact information
- GDPR compliance (if applicable)

---

## Launch Checklist

### Pre-Launch
- [ ] Test on multiple devices
- [ ] Verify all links work
- [ ] Check offline functionality
- [ ] Test app installation
- [ ] Verify push notifications (if implemented)
- [ ] Security audit
- [ ] Performance optimization
- [ ] Analytics integration

### Post-Launch
- [ ] Monitor crash reports
- [ ] Track user feedback
- [ ] Update regularly
- [ ] Respond to reviews
- [ ] Marketing campaign
- [ ] Social media announcement

---

## App Store Optimization (ASO)

### Keywords to Target
- Sabaho Canada
- Canadian podcast
- Media production Canada
- Digital marketing app
- Radio streaming Canada
- Canadian entertainment
- Winnipeg media
- Canada Cafe Podcast

### Tips
1. Update regularly (shows app is maintained)
2. Respond to all reviews
3. Encourage users to rate/review
4. Share app on social media
5. Create promotional materials
6. Track analytics and iterate

---

## Support & Contact

**Developer Support**: john@originalmultimedia.com
**Website**: https://sabaho.ca
**Support URL**: https://sabaho.ca/submit-now

---

## Estimated Timeline

- Chrome Web Store: 1-3 days review
- Google Play Store: 1-7 days review
- Apple App Store: 1-3 weeks review
- Microsoft Store: 1-3 days review

**Total Time to All Stores**: 2-4 weeks

---

## Cost Summary

- Google Play Developer: $25 (one-time)
- Apple Developer: $99 (annual)
- Microsoft Developer: Free
- Chrome Web Store: $5 (one-time)

**Total Initial Cost**: ~$129
**Annual Renewal**: $99 (Apple only)
