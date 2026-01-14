# Installation Instructions

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher

### Check Your Versions

```bash
node --version
# Should output: v18.x.x or higher

npm --version
# Should output: 9.x.x or higher
```

### Installing Node.js

If you don't have Node.js installed or need to upgrade:

**Option 1: Official Website**
- Visit https://nodejs.org/
- Download the LTS version
- Run the installer

**Option 2: Using nvm (Recommended for developers)**
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node.js 18
nvm install 18
nvm use 18
```

---

## Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /projects/sandbox/smart-cody-ai
```

### Step 2: Install Dependencies

This will install all required packages including Next.js, React, TypeScript, and Tailwind CSS:

```bash
npm install
```

**Expected output:**
```
added 324 packages, and audited 325 packages in 45s
```

**Note**: The installation may take 1-3 minutes depending on your internet connection.

---

## Running the Application

### Development Mode (Recommended for Testing)

```bash
npm run dev
```

**Expected output:**
```
▲ Next.js 14.2.8
- Local:        http://localhost:3000
- Environments: .env.local

✓ Ready in 2.5s
```

**What this does:**
- Starts the development server
- Enables hot reloading (changes update instantly)
- Shows detailed error messages
- Runs on http://localhost:3000

### Production Mode

If you want to test the production build:

```bash
# Build the application
npm run build

# Start production server
npm start
```

**Expected output from build:**
```
▲ Next.js 14.2.8

Creating an optimized production build ...
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (3/3)
✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB          87 kB
├ ○ /appointment/[id]                    8.5 kB          90 kB
└ ○ /favicon.ico                         0 B              0 B
```

---

## Accessing the Application

### On Your Computer

Once the development server is running, open your browser and go to:

```
http://localhost:3000
```

### On Mobile Devices (Same Network)

1. Find your computer's IP address:

**Windows:**
```bash
ipconfig
# Look for IPv4 Address (e.g., 192.168.1.100)
```

**Mac/Linux:**
```bash
ifconfig
# or
ip addr show
# Look for inet address (e.g., 192.168.1.100)
```

2. On your mobile device, open the browser and go to:
```
http://[YOUR_IP_ADDRESS]:3000
```

Example: `http://192.168.1.100:3000`

---

## Troubleshooting

### Issue 1: Port 3000 Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
Run on a different port:
```bash
PORT=3001 npm run dev
```

Then access at: http://localhost:3001

### Issue 2: Module Not Found

**Error:**
```
Error: Cannot find module 'next'
```

**Solution:**
Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue 3: TypeScript Errors

**Error:**
```
Type error: Cannot find module '@/lib/types'
```

**Solution:**
Ensure all TypeScript files are in place and run:
```bash
npm run build
```

### Issue 4: CSS Not Loading

**Error:**
Styles don't appear or page looks broken

**Solution:**
1. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
2. Delete `.next` folder and rebuild:
```bash
rm -rf .next
npm run dev
```

### Issue 5: Voice Recording Not Working

**Issue:**
Microphone access denied

**Solution:**
1. Browser must be accessed via HTTPS or localhost
2. Grant microphone permissions when prompted
3. Check browser console for errors (F12)

---

## Browser Compatibility

### Supported Browsers

✅ **Chrome/Edge**: Version 90+  
✅ **Firefox**: Version 88+  
✅ **Safari**: Version 14+  
✅ **Mobile Safari (iOS)**: Version 14+  
✅ **Chrome Mobile (Android)**: Latest version  

### Voice Recording Support

Voice-to-text requires browsers with Web Speech API support:
- ✅ Chrome/Edge (Best support)
- ✅ Safari (iOS 14.5+)
- ⚠️ Firefox (Limited support)

---

## Testing the Application

### Quick Test Checklist

After installation, verify these features work:

1. **Homepage Loads**
   - [ ] Dashboard displays
   - [ ] Statistics show (Today/Tomorrow/Upcoming)
   - [ ] Appointment cards visible

2. **Customer Detail Page**
   - [ ] Click on customer appointment
   - [ ] Customer info displays
   - [ ] Tabs work (Overview, AI Analysis, History, Work)

3. **AI Features**
   - [ ] AI Analysis tab shows predictions
   - [ ] Recommendations display
   - [ ] Consultation script appears

4. **Voice Recording** (Desktop only)
   - [ ] Click microphone button
   - [ ] Browser asks for permission
   - [ ] Recording status shows
   - [ ] Transcription appears after stopping

5. **Mobile Responsiveness**
   - [ ] Open DevTools (F12)
   - [ ] Toggle device toolbar (Ctrl+Shift+M)
   - [ ] Test iPhone/Android views

---

## Development Tools

### Recommended VS Code Extensions

If you plan to modify the code:

1. **ESLint** - Code linting
2. **Prettier** - Code formatting
3. **Tailwind CSS IntelliSense** - Tailwind autocomplete
4. **TypeScript Vue Plugin (Volar)** - Better TypeScript support

### Useful Commands

```bash
# Run linting
npm run lint

# Check TypeScript types (no build)
npx tsc --noEmit

# Clear all caches and reinstall
rm -rf node_modules .next package-lock.json
npm install
```

---

## Performance Tips

### For Best Performance

1. **Use Production Build for Demos**
   ```bash
   npm run build
   npm start
   ```

2. **Close Other Applications**
   - Close unnecessary browser tabs
   - Free up system resources

3. **Use Modern Browser**
   - Chrome/Edge recommended
   - Keep browser updated

4. **Fast Internet Connection**
   - Required for initial install
   - Not needed after installation

---

## Environment Variables (Optional)

For advanced configuration, create a `.env.local` file:

```bash
# Copy example file
cp .env.example .env.local

# Edit with your values
nano .env.local
```

**Note**: Environment variables are NOT required for the demo to work.

---

## Next Steps

After successful installation:

1. ✅ Read [QUICK_START.md](docs/QUICK_START.md) for demo scenarios
2. ✅ Review [README.md](README.md) for feature overview
3. ✅ Check [PRESENTATION_GUIDE.md](docs/PRESENTATION_GUIDE.md) for demo tips
4. ✅ Explore the application features

---

## Getting Help

### Documentation

- **Quick Start**: `docs/QUICK_START.md`
- **Full README**: `README.md`
- **API Docs**: `docs/API_DOCUMENTATION.md`
- **Database Schema**: `docs/DATABASE_SCHEMA.md`

### Common Issues

Check the troubleshooting section above for solutions to common problems.

### Technical Support

For technical issues or questions, refer to:
- Next.js Documentation: https://nextjs.org/docs
- React Documentation: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs

---

## System Requirements

### Minimum Requirements

- **OS**: Windows 10, macOS 10.15, or Linux
- **RAM**: 4 GB
- **Storage**: 500 MB free space
- **Internet**: Required for installation

### Recommended Requirements

- **OS**: Windows 11, macOS 12+, or Ubuntu 20.04+
- **RAM**: 8 GB or more
- **Storage**: 1 GB free space
- **Internet**: Broadband connection

---

**Installation Complete!** 🎉

You're now ready to explore the Smart Cody AI Assistant demo application.

For questions or issues, please refer to the documentation or contact the development team.

**Happy Testing!** 🚀
