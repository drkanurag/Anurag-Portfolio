import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "newsmag-intelligence",
  "order": 11,
  "featured": false,
  "title": "NewsMag — Fault-Isolated Real-Time News & Macro Intelligence Platform",
  "shortTitle": "NewsMag Intelligence",
  "subtitle": "Microservice News Engine · Sub-2ms Edge Cache · AI Executive Briefs & Audio Anchor",
  "tagline": "Real-time news and macro intelligence platform delivering 80% India coverage + 20% strictly filtered global macro news, 60-word executive briefs, live market pulse strip, and Web Speech audio briefings.",
  "primaryDomain": "Backend & Microservices",
  "domains": [
    "Backend & Microservices",
    "Full-Stack Development",
    "Data Engineering & Analytics"
  ],
  "tags": [
    "JavaScript ES6+",
    "Python Edge Server",
    "SSE Live Stream",
    "NLP Sentiment Lens",
    "Web Speech Synthesis",
    "Fault Isolation",
    "HTML5 / CSS3"
  ],
  "statusBadge": "< 2ms L1/L2 Cache · Live Wire",
  "accentColor": "cyan",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/News_Application",
    "liveDemo": "https://news-application-rust.vercel.app/",
    "secondaryDemo": "https://raw.githack.com/drkanurag/News_Application/main/launch.html",
    "secondaryDemoLabel": "Instant Cloud Launch"
  },
  "heroMetrics": [
    {
      "label": "Editorial Mix",
      "value": "80% IN / 20% Global",
      "detail": "India national/tech/economy wires + macro global filter",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Hydration Latency",
      "value": "< 2 ms Edge",
      "detail": "Instant L1/L2 cache hydration with 8s SSE live stream updates",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Standard RSS readers drown users in noisy foreign local news and fail when a single upstream publisher wire times out.",
      "context": "Decision-makers in India need high-signal domestic coverage (RBI, Sensex, policy, ISRO, tech) paired only with macro-scale international developments (Fed, ECB, BRICS, Brent Crude, semiconductors), without single-feed outages breaking the interface.",
      "painPoints": [
        "Unfiltered global feeds mix municipal noise with genuine macro-economic events.",
        "Slow upstream RSS endpoints block page rendering without L1/L2 cache isolation."
      ]
    },
    "solution": {
      "headline": "A fault-isolated microservice news engine with an 80/20 India-Macro filter, 3-bullet executive synthesizer, and hands-free audio briefing.",
      "summary": "Ingests live wires from The Hindu, Indian Express, NDTV, Times of India, BBC World, Al Jazeera, and CNBC Macro, filtering global stories through `is_macro_global_story()` and generating 3-bullet executive takeaways, domain sentiment badges, and Top-5 Web Speech radio briefings.",
      "keyCapabilities": [
        "Interactive 80% India / 20% Macro World coverage toggle across 7 editorial desks.",
        "AI 60-word Executive Brief & \"Why It Matters\" lens explaining impact on Indian markets or global supply chains.",
        "Hands-free Top 5 Audio News Anchor (`audioBriefingService.js`) and live NIFTY 50 / SENSEX / Brent / Gold pulse filter strip."
      ]
    },
    "architecture": {
      "patternName": "Fault-Isolated Wire Ingestion + L1/L2 Edge Cache",
      "summary": "Decouples per-publisher wire fetchers with circuit breakers so slow feeds never block instant L1/L2 UI hydration.",
      "nodes": [
        {
          "id": "nm-ui",
          "label": "NewsMag Intelligence UI",
          "sublabel": "Market Strip · Brief Modal · Audio Reader",
          "layer": "client"
        },
        {
          "id": "nm-edge",
          "label": "Sub-2ms Edge Cache & SSE",
          "sublabel": "L1 Memory + L2 Storage + /api/live-stream",
          "layer": "gateway"
        },
        {
          "id": "nm-nlp",
          "label": "Macro & Sentiment Classifier",
          "sublabel": "is_macro_global_story() · 3-Bullet Brief",
          "layer": "service"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "NewsMag Intelligence UI",
          "to": "Sub-2ms Edge Cache & SSE",
          "protocol": "0ms L1/L2 Hydration",
          "description": "Renders cached wire snapshot immediately while refreshing upstream feeds asynchronously."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Rule-Guided Macro Classifier + NLP Summarizer",
        "category": "Content Intelligence",
        "rationale": "Filters international noise deterministically in sub-millisecond time without requiring external paid LLM tokens."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Preventing Upstream RSS Timeouts from Blocking UI Load",
        "symptomOrConstraint": "Public RSS feeds exhibit unpredictable 2–8 second latency spikes.",
        "engineeringSolution": "Implemented per-publisher fault isolation and two-tier client/edge caching with background SSE delta updates.",
        "outcome": "Instantaneous initial render with continuous non-blocking live wire updates."
      }
    ],
    "results": {
      "summary": "Live fault-isolated news intelligence platform across 7 desks with audio briefing and market benchmark filtering.",
      "metrics": [
        {
          "label": "Cache Hydration",
          "value": "< 2 ms",
          "detail": "Zero-blocking initial render",
          "evidenceStatus": "unverified"
        },
        {
          "label": "Editorial Desks",
          "value": "7 Desks",
          "detail": "Top, Tech, Business, Science, Health, Sports, Entertainment",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Summarization uses deterministic extractive scoring rather than abstractive neural generation to maintain zero latency."
      ],
      "roadmap": [
        {
          "feature": "80/20 India-Macro Engine, Market Pulse Strip & Audio Anchor",
          "status": "Implemented",
          "notes": "Live on GitHub Pages."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-30"
};

export default project;
