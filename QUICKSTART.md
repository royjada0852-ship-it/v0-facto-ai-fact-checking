# Facto - Quick Start Guide

Welcome to Facto! An advanced AI-powered fact-checking assistant with Siri-like voice commands.

## 🚀 Getting Started

### 1. **Explore the App**
- Visit the home page to see trending misinformation
- Check out the **Explore** page to browse news articles
- Try the **Demo** page to see all features in action

### 2. **Use Voice Commands**
Click the floating Siri button (bottom-right) and say:
- "Check facts"
- "Verify this claim"
- "Check news"
- "Check video"
- "Check link"

### 3. **Analyze Content**
- **Screenshot**: Click "Analyze Current Screen" button
- **Voice**: Use the floating Siri assistant
- **Direct**: Click buttons on articles to analyze

## 🎯 Key Features

### Voice-Activated Fact-Checking
Say "check facts" and the app will:
1. Capture your screen
2. Lock scrolling (prevents distractions)
3. Analyze content with AI
4. Show fact-check results
5. Unlock scrolling when done

### Real-Time Processing
- See live progress (0-100%)
- Watch each processing step
- Beautiful animated UI
- Automatic scroll unlock

### Beautiful Animations
- Floating motion effects
- Smooth transitions
- Glassmorphism design
- Dark mode support

## 🔧 Integration Setup

### Add API Keys (Optional)

To use real AI services instead of placeholders:

1. **Get API Keys**
   - Choose a service (OpenAI, Claude, Groq, etc.)
   - Sign up and get your API key

2. **Add to Project**
   - Click **Settings** (top-right)
   - Select **Vars**
   - Add your API keys:
     ```
     VOICE_AI_API_KEY=your_key
     VISION_AI_API_KEY=your_key
     ```

3. **Start Using**
   - The system automatically uses your API keys
   - No code changes needed!

## 📄 Pages Overview

| Page | URL | Purpose |
|------|-----|---------|
| Home Dashboard | `/` | Main dashboard with search & trending |
| Explore News | `/explore` | Browse articles with voice commands |
| Feature Demo | `/demo` | Interactive feature demonstrations |
| How It Works | `/how-it-works` | Educational guide |
| API Docs | `/api-integrations` | Integration setup & documentation |

## 🎤 Voice Commands Examples

```
"Check facts" → Analyzes current screen
"Verify this" → Checks article/claim
"Is this true?" → Performs fact-check
"Check news" → Analyzes news article
"Check video" → Analyzes video frame
"Check link" → Verifies linked content
```

## 🎨 Design Features

- **Dark Theme** with glassmorphism
- **Smooth Animations** on all interactions
- **Responsive Design** for mobile/desktop
- **Real-time Progress** during analysis
- **Color-Coded Results**:
  - ✅ Green = Verified True
  - ❌ Red = False
  - ⚠️ Yellow = Misleading
  - ❓ Gray = Unverified

## 📊 Processing Flow

```
User Action
    ↓
Content Capture (screenshot/voice)
    ↓
Scroll Lock (prevent distraction)
    ↓
Progress Display (0% → 100%)
    ↓
AI Analysis (verify claims)
    ↓
Show Results (verdict + confidence)
    ↓
Scroll Unlock (ready to continue)
```

## ⚙️ Supported AI Services

### Voice Recognition
- Web Speech API (built-in, works immediately)
- Groq Whisper API
- OpenAI Audio
- Google Cloud Speech

### Visual Analysis
- OpenAI GPT-4 Vision
- Claude Vision (Anthropic)
- Google Gemini Vision
- LLaVA (open-source)

## 🆘 Troubleshooting

### Voice Commands Not Working
- Check browser supports Web Speech API (Chrome, Edge, Safari)
- Allow microphone permissions
- Make sure audio is working

### Screenshot Analysis Not Working
- Try analyzing manually on Demo page
- Check if you have API keys configured
- Try refreshing the page

### Scroll Lock Issues
- Scroll will auto-unlock after analysis
- Click "Done" to manually unlock
- Refresh page if stuck

## 📚 Learn More

- **Full Documentation**: See `FACTO_FEATURES.md`
- **API Integration**: Visit `/api-integrations` page
- **Step-by-Step Guide**: Check `/how-it-works` page

## 🎯 Pro Tips

1. **Best Results**: Use on news articles and social media posts
2. **Voice Accuracy**: Speak clearly for better recognition
3. **Multiple Sources**: Check results from different timestamps
4. **Share Results**: Report misinformation for community safety
5. **Regular Updates**: System learns from feedback

## 🔐 Privacy & Security

- All voice data processed locally when possible
- Screenshots analyzed immediately and discarded
- API keys stored securely in environment variables
- No personal data stored without permission
- GDPR & CCPA compliant

## 💡 Use Cases

### Individual Users
- Verify news before sharing
- Check claims on social media
- Analyze articles before reading
- Confirm video content authenticity

### Teams
- Content verification workflows
- Misinformation detection
- Research assistance
- Fact-checking at scale

### Organizations
- Media verification
- Content moderation
- Research support
- Education & training

## 🚀 Next Steps

1. ✅ Explore the demo page
2. ✅ Try voice commands
3. ✅ Add API keys (optional)
4. ✅ Start fact-checking!

## 🤝 Support

Need help? Check:
- `/api-integrations` for setup questions
- `/demo` for feature walkthroughs
- `/how-it-works` for detailed guides
- Browser console for error messages

## 📱 Mobile Ready

Facto works great on mobile:
- Touch-friendly interface
- Voice commands on mobile browsers
- Responsive layout
- Optimized performance

---

**Happy Fact-Checking! 🎉**

Start using voice commands now to verify claims instantly!
