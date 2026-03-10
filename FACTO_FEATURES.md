# Facto - Advanced AI Fact-Checking Assistant

## 🎯 Latest Features (Advanced Interactive System)

### 1. **Siri-Like Voice Assistant** 🎤
- **Native Web Speech API** for local voice recognition
- Say "check facts", "verify claim", "check news" to trigger analysis
- **Production-ready placeholders** for external AI services:
  - Groq Whisper API
  - OpenAI GPT-4 Audio
  - Google Cloud Speech-to-Text
- **Smart command parsing** understands various voice queries

**Implementation Details:**
- Location: `/lib/voiceRecognition.ts`
- API Endpoint: `/api/voice-command`
- Environment Variables: `VOICE_AI_API_KEY`, `VOICE_AI_MODEL`

### 2. **Real-Time Screen Analysis** 📸
- **Dual capture methods** with intelligent fallback:
  - Screenshots of visible viewport
  - Video frame capture from screen recording
  - Automatic fallback if one method fails
- **Background processing** - AI analyzes content without blocking interface
- **Zero latency** - captures happen instantly

**Implementation Details:**
- Location: `/lib/screenCapture.ts`
- API Endpoint: `/api/analyze-visual-content`
- Environment Variables: `VISION_AI_API_KEY`, `VISION_MODEL`

### 3. **Smart Scroll Locking** 🔒
- **Prevents scrolling during analysis** to ensure content integrity
- **Visual feedback** shows processing progress
- **Auto-unlock** when analysis completes
- **Smooth transitions** with backdrop blur

**Implementation Details:**
- Location: `/lib/processingManager.ts`
- State Management: Global processing manager with subscribers
- Lock automatically managed by processing pipeline

### 4. **Interactive Processing UI** ⚡
- **Real-time progress tracking** (0-100%)
- **Step-by-step status updates**:
  - Initializing analysis
  - Extracting content
  - Analyzing claims
  - Cross-referencing facts
  - Verifying sources
- **Animated modal** with glassmorphism design
- **Auto-lock/unlock** mechanism

**Visual Features:**
- Animated blob backgrounds
- Smooth progress bar animation
- Spinning loader icons
- Glowing borders and shadows

### 5. **Advanced Animations** ✨

#### CSS Animations Added:
```css
- pulse-glow: Pulsing shadow effect
- float: Smooth floating motion
- slide-up/down: Entrance animations
- scale-in: Pop-in effect
- shimmer: Shimmer loading effect
- rotate-slow: Continuous rotation
- bounce-soft: Gentle bouncing
```

#### Utility Classes:
- `.animate-pulse-glow` - Glowing pulse effect
- `.animate-float` - Floating animation
- `.animate-slide-up` - Slides in from bottom
- `.animate-scale-in` - Scales from small to full
- `.animate-shimmer` - Loading shimmer effect

### 6. **Multi-Page Experience**

#### Home Dashboard (`/`)
- Search functionality
- Trending misinformation alerts
- Category filters
- Real-time news feed
- Floating Siri assistant

#### Explore/News Feed (`/explore`)
- Scrollable news articles
- Voice command integration
- Real-time scroll locking
- Credibility scores
- Interactive cards with hover effects

#### Feature Demo (`/demo`)
- Interactive demo scenarios
- Sample fact-check results
- Step-by-step workflow display
- Feature breakdown
- API integration info

#### API Integrations (`/api-integrations`)
- Complete API documentation
- Environment variable setup guide
- Integration examples
- Quick setup wizard
- Status tracking for each API

#### How It Works (`/how-it-works`)
- Educational content
- Process explanation
- FAQ section
- Use case examples

## 🔌 API Integration System

### Ready-to-Integrate APIs with Placeholders

#### 1. Voice Command Processing
```
Endpoint: POST /api/voice-command
Status: Placeholder Ready
Service Options:
- Groq Whisper API
- OpenAI GPT-4 Audio
- Google Cloud Speech-to-Text
- Azure Speech Services

Env Variables:
- VOICE_AI_API_KEY
- VOICE_AI_MODEL
```

#### 2. Visual Content Analysis
```
Endpoint: POST /api/analyze-visual-content
Status: Placeholder Ready
Service Options:
- OpenAI GPT-4 Vision
- Claude 3.5 Vision (Anthropic)
- Google Gemini Vision
- LLaVA (Open Source)

Env Variables:
- VISION_AI_API_KEY
- VISION_MODEL
- VISION_API_ENDPOINT
```

#### 3. Fact-Check Verification
```
Endpoint: POST /api/fact-check
Status: Configured
Features:
- Cross-reference against databases
- Source verification
- Claim extraction
```

#### 4. News Feed
```
Endpoint: GET /api/get-news
Status: Configured
Features:
- Category filtering
- Credibility scoring
- Real-time updates
```

#### 5. Content Reporting
```
Endpoint: POST /api/report-content
Status: Configured
Features:
- Misinformation reporting
- Moderation workflow
```

## 🚀 How to Add APIs

### Step 1: Get API Keys
Choose your preferred AI service and obtain API keys:
- Visit the service provider's website
- Create an account
- Generate API keys

### Step 2: Add Environment Variables
1. Go to **Project Settings** → **Vars**
2. Add the required environment variables:
   - `VOICE_AI_API_KEY` - Your voice service API key
   - `VISION_AI_API_KEY` - Your vision service API key
   - Other service-specific variables

### Step 3: Update API Routes
Uncomment and modify the API integration code:

**Example: Adding OpenAI GPT-4 Vision**
```typescript
// In /app/api/analyze-visual-content/route.ts
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.VISION_AI_API_KEY
});

// Replace mock analysis with:
const response = await client.vision.analyze({
  model: "gpt-4-vision-preview",
  messages: [{ ... }]
});
```

### Step 4: Test Integration
- Use the Demo page (`/demo`)
- Try voice commands
- Analyze screenshots
- Check results

## 🎨 Design System

### Glassmorphism Effects
- `.glass-panel` - Light frosted glass
- `.glass-card` - Darker glass with backdrop blur

### Color Palette
- Primary: Blue (`--accent: #60a5fa`)
- Success: Green
- Warning: Yellow/Orange
- Error: Red
- Neutral: Gray shades

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Glassmorphism adapts to screen size

## 📝 Component Architecture

### Core Components
- **SiriAssistant** - Main floating assistant with expanded panel
- **FactCheckCard** - Displays fact-check results with animations
- **NewsCard** - Article card with credibility indicator
- **ScanPanel** - Multi-input scanning interface
- **ReportModal** - Content reporting dialog
- **VoicePlayer** - Audio playback UI

### Utility Classes
- **ScreenCaptureManager** - Handles screenshots and video frames
- **FactoVoiceRecognition** - Voice command processing
- **FactoProcessingManager** - Manages background processing state

## 🔧 Configuration

### Environment Variables
```
# Voice Processing
VOICE_AI_API_KEY=your_key_here
VOICE_AI_MODEL=model_name

# Vision/Image Analysis
VISION_AI_API_KEY=your_key_here
VISION_MODEL=model_name
VISION_API_ENDPOINT=endpoint_url

# Fact Checking
FACTCHECK_API_KEY=your_key_here
FACTCHECK_DATABASE_URL=db_url

# News Feed
NEWS_API_KEY=your_key_here

# Moderation
MODERATION_EMAIL=email@example.com
```

## 🎯 Key Features Summary

✅ **Voice Commands** - Say "check facts" to analyze content
✅ **Screen Analysis** - Captures and analyzes any visible content
✅ **Scroll Locking** - Prevents scrolling during processing
✅ **Real-time Progress** - Live updates during analysis
✅ **Beautiful Animations** - Smooth, engaging UI interactions
✅ **Production-Ready APIs** - All endpoints ready for integration
✅ **Easy Setup** - Just add environment variables
✅ **Mobile Responsive** - Works perfectly on all devices
✅ **Dark Mode Support** - System preference aware
✅ **Accessibility** - WCAG compliant components

## 📚 Usage Examples

### Voice Command
```
User: "Check facts about this article"
System: Captures screen → Analyzes content → Shows results
```

### Screenshot Analysis
```
User: Clicks "Analyze Current Screen" button
System: Takes screenshot → Analyzes → Displays verdict
```

### News Feed Scrolling
```
User: Scrolling through news + says "verify this"
System: Locks scroll → Analyzes → Shows results → Unlocks
```

## 🚦 Processing Flow

1. **User Action** → Voice command or button click
2. **Content Capture** → Screenshot/video frame
3. **Scroll Lock** → Prevents content changes
4. **Progress Update** → Shows steps (0-20-40-60-80-100%)
5. **AI Analysis** → Process with configured service
6. **Results Display** → Shows verdict with confidence
7. **Scroll Unlock** → User can scroll again

## 🔐 Security Considerations

- All API keys stored in environment variables
- No sensitive data exposed in client code
- Voice data only processed when user commands
- Screenshot data processed immediately and discarded
- HTTPS enforced for all API calls
- Input validation on all endpoints

## 📈 Future Enhancements

- [ ] Multi-language support for voice commands
- [ ] Custom confidence thresholds
- [ ] Historical analysis tracking
- [ ] Team collaboration features
- [ ] Advanced reporting dashboard
- [ ] Browser extension integration
- [ ] Mobile app deployment
- [ ] Real-time social media monitoring

## 🤝 Contributing

To add new features:
1. Create feature branch
2. Update relevant components
3. Add environment variables if needed
4. Test with real APIs
5. Submit pull request

## 📄 License

MIT License - Free for personal and commercial use

---

**Happy Fact-Checking! 🎉**
