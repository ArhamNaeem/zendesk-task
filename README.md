# ZenYC Public API Mini

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Zendesk instance (for production deployment)

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:3000
# The app will automatically use mock data for testing
```

### Production Deployment
```bash
# 1. Build for production
npm run build

# 2. Create ZIP file of entire project folder
# 3. Upload to Zendesk Admin → Apps → Upload private app
# 4. Install and test with real tickets
```

## 🧪 Testing Instructions

### Local Testing (Development Mode)
When you run `npm run dev`, the app automatically:
- ✅ Uses **mock ticket data** (no Zendesk required)
- ✅ Makes **real API calls** to JSONPlaceholder
- ✅ Tests **all features** with randomized scenarios
- ✅ Shows **4 different test cases** on each page refresh

**Test Scenarios:**
1. **Customer Found** - `Sincere@april.biz` → Shows Leanne Graham's profile
2. **Different Customer** - `Shanna@melissa.tv` → Shows Ervin Howell's profile  
3. **Another Customer** - `Nathan@yesenia.net` → Shows Clementine Bauch's profile
4. **Customer Not Found** - `notfound@test.com` → Shows "Customer not found" state

**What to Test:**
- 📋 Ticket information display
- 👤 Customer profile lookup
- 📝 Recent posts loading
- 🤖 Smart reply generation
- 📋 Copy to clipboard functionality
- 🔄 Refresh and regenerate buttons
- 🎨 Tone selection (Friendly/Concise)

### Zendesk Testing (Production Mode)
1. **Deploy the app** to your Zendesk instance
2. **Create test tickets** with these emails:
   ```
   Sincere@april.biz
   Shanna@melissa.tv
   Nathan@yesenia.net
   notfound@test.com
   ```
3. **Open tickets** and verify the app appears in the right sidebar
4. **Test all features** with real Zendesk data

## ✨ Features

### Core Functionality
- 📧 **Zendesk Integration** - Reads ticket requester email, subject, and description
- 👤 **Customer Lookup** - Fetches profile from JSONPlaceholder API
- 📝 **Recent Activity** - Shows customer's last 3 posts
- 🤖 **Smart Replies** - Generates contextual response drafts
- 📋 **Copy to Clipboard** - One-click copying with fallbacks
- 🔄 **Data Refresh** - Manual refresh capability

### Advanced Features
- 🎨 **Tone Selection** - Choose between Friendly and Concise styles
- ⚡ **Error Handling** - Comprehensive error states with retry options
- 💀 **Loading Animations** - Beautiful skeleton loaders with shimmer
- 📱 **Responsive Design** - Optimized for Zendesk sidebar constraints
- 🔧 **Development Mode** - Automatic fallback with mock data

## 🛠️ Available Commands

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production (outputs to assets/)
npm run preview      # Preview production build
npm run lint         # Check code quality (optional)
npm run lint:fix     # Fix linting issues (optional)
```

## 📁 Project Structure

```
zaf-v2-react-app/
├── assets/                    # 📦 Production build files
│   ├── index.html            # Main HTML file
│   ├── index.js             # Compiled JavaScript bundle  
│   └── main.css             # Compiled CSS styles
├── src/
│   ├── components/           # 🎨 React UI components
│   ├── hooks/               # 🔗 Custom React hooks
│   ├── services/            # 🔧 API and business logic
│   ├── types/               # 📝 TypeScript definitions
│   ├── App.tsx              # 🏠 Main application component
│   └── main.tsx             # 🚀 React entry point
├── manifest.json            # ⚙️ Zendesk app configuration
├── package.json             # 📦 Dependencies and scripts
└── README.md               # 📚 This documentation
```

## 🎯 How It Works

### Development Mode (Local)
```mermaid
graph LR
    A[npm run dev] --> B[Mock Ticket Data]
    B --> C[Real API Calls]
    C --> D[Full App Functionality]
```

### Production Mode (Zendesk)
```mermaid
graph LR
    A[Zendesk Ticket] --> B[ZAF Client]
    B --> C[Real Ticket Data]
    C --> D[API Lookup]
    D --> E[Smart Reply]
```

## 🔌 API Integration

### JSONPlaceholder API (No Authentication)
- **Users**: `GET https://jsonplaceholder.typicode.com/users?email={email}`
- **Posts**: `GET https://jsonplaceholder.typicode.com/posts?userId={userId}`

### Zendesk Integration
- **Framework**: ZAF (Zendesk App Framework) v2
- **Location**: Ticket sidebar
- **Data Access**: `ticket.requester.email`, `ticket.subject`, `ticket.description`

## 🚀 Deployment Guide

### Step 1: Build the App
```bash
npm run build
```

### Step 2: Create Deployment Package
1. **ZIP the entire project folder** (not just the assets)
2. **Include**: `manifest.json`, `assets/` folder, and all source files
3. **Name**: `zenyc-app.zip` (or any name you prefer)

### Step 3: Upload to Zendesk
1. **Login** to your Zendesk instance
2. **Navigate** to Admin → Apps and integrations → Apps → Zendesk Support apps
3. **Click** "Upload private app"
4. **Upload** your ZIP file
5. **Install** the app after upload completes

### Step 4: Test in Production
1. **Create a test ticket** with email: `Sincere@april.biz`
2. **Open the ticket** in Zendesk
3. **Check the right sidebar** for "ZenYC Assistant"
4. **Verify** all features work with real data

## 🧪 Testing Checklist

### ✅ Local Development
- [ ] App loads at `http://localhost:3000`
- [ ] Shows mock ticket data
- [ ] Customer profile loads (Leanne Graham, etc.)
- [ ] Recent posts display
- [ ] Reply draft generates
- [ ] Copy button works
- [ ] Refresh button works
- [ ] Tone selector changes reply style
- [ ] Different scenarios on page refresh

### ✅ Zendesk Production  
- [ ] App appears in ticket sidebar
- [ ] Real ticket data displays
- [ ] Customer lookup works with real emails
- [ ] "Customer not found" handles unknown emails
- [ ] Copy functionality works in Zendesk
- [ ] All buttons function properly
- [ ] Error handling works gracefully

## 🛡️ Error Handling

The app handles various error scenarios:

- **ZAF Client Unavailable** → Falls back to development mode
- **Customer Not Found** → Shows appropriate message with fallback reply
- **Network Issues** → Retry mechanisms with user feedback
- **Copy Failures** → Multiple clipboard methods attempted
- **API Errors** → Graceful degradation with error messages

## 🔧 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite (fast builds and HMR)
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Zendesk**: ZAF v2 Framework


## 🆘 Troubleshooting

### "Unable to Load App" Error
- **Cause**: Normal in development mode (ZAF client not available)
- **Solution**: Expected behavior - app uses mock data automatically
- **In Zendesk**: Will use real ticket data

### "Customer not found"
- **Cause**: Email not in JSONPlaceholder database
- **Solution**: Use provided test emails
- **Fallback**: App generates reply without customer data

### Build Issues
- **Solution**: Run `npm install` then `npm run build`
- **Common Fix**: Delete `node_modules` and reinstall

### Copy Button Not Working
- **Cause**: Browser security restrictions
- **Solution**: Zendesk uses HTTPS so clipboard API works
- **Fallback**: Manual text selection instructions provided

**Ready to deploy?** Just run `npm run build`, ZIP the folder, and upload to Zendesk! 🚀

