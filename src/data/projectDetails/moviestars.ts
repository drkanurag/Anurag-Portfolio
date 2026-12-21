import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "moviestars",
  "order": 10,
  "featured": false,
  "title": "MovieStars — Cinema Discovery & Bayesian Rating Web App",
  "shortTitle": "MovieStars",
  "subtitle": "Next.js 14 (App Router) · TypeScript · Tailwind CSS · Live on Vercel",
  "tagline": "Ad-free cinema discovery platform built with Next.js 14, TypeScript, and Tailwind CSS using Bayesian weighted ratings to avoid small-sample ranking distortions.",
  "primaryDomain": "Full-Stack Development",
  "domains": [
    "Full-Stack Development",
    "Data Engineering & Analytics"
  ],
  "tags": [
    "Next.js 14",
    "TypeScript",
    "Tailwind CSS",
    "Bayesian Ratings",
    "Vercel"
  ],
  "statusBadge": "Live Web App",
  "maturity": "Deployed",
  "lastUpdated": "2026-10-31",
  "accentColor": "amber",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/MovieStars",
    "liveDemo": "https://movie-stars-kappa.vercel.app/"
  },
  "heroMetrics": [
    {
      "label": "Deployment",
      "value": "Live (Vercel)",
      "detail": "Accessible publicly at movie-stars-kappa.vercel.app",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://movie-stars-kappa.vercel.app/"
    },
    {
      "label": "Ranking Formula",
      "value": "Bayesian",
      "detail": "Weights average scores by vote count to reduce small-sample bias",
      "evidenceStatus": "documented"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Simple arithmetic rating averages let obscure titles with a handful of votes outrank widely reviewed films.",
      "context": "Users also experience ad-heavy, cluttered interfaces on legacy movie databases.",
      "painPoints": [
        "Unweighted averages distort top-rated movie lists.",
        "Cluttered UIs distract from quick discovery."
      ]
    },
    "solution": {
      "headline": "Clean Next.js 14 cinema interface ranked with Bayesian weighted averages.",
      "summary": "Delivers a focused discovery experience deployed on Vercel with TypeScript and Tailwind CSS.",
      "keyCapabilities": [
        "Bayesian rating calculation balancing mean rating and minimum vote threshold.",
        "Clean, ad-free Next.js App Router UI deployed to Vercel."
      ]
    },
    "architecture": {
      "patternName": "Next.js 14 App Router Web Application",
      "summary": "Typed React/Next.js frontend styled with Tailwind CSS and deployed on Vercel.",
      "nodes": [
        {
          "id": "ms-ui",
          "label": "MovieStars Next.js App",
          "sublabel": "TypeScript · Tailwind · App Router",
          "layer": "client"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "User",
          "to": "MovieStars UI",
          "protocol": "HTTPS",
          "description": "Explores ranked cinema catalog and title details."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Next.js 14 + TypeScript",
        "category": "Frontend",
        "rationale": "Structured App Router pages with strong type safety and simple Vercel deployment."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Mitigating Small-Sample Rating Bias",
        "symptomOrConstraint": "A film with 2 five-star ratings outranks established classics under raw averages.",
        "engineeringSolution": "Applied Bayesian weighted rating smoothing toward the global mean.",
        "outcome": "More balanced rankings across titles with uneven vote counts."
      }
    ],
    "results": {
      "summary": "Deployed live on Vercel with Bayesian rating sorting and responsive layout.",
      "metrics": [
        {
          "label": "Live URL",
          "value": "HTTP 200",
          "detail": "Verified reachable on Vercel",
          "evidenceStatus": "measured",
          "measuredAt": "2026-12-21",
          "methodology": "Direct HTTP HEAD check returning status 200 on 2026-12-21 (verifies reachability only, not full runtime correctness)."
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Catalog scale claims in the repo README describe target architecture rather than live-indexed rows on the hosted demo."
      ],
      "roadmap": [
        {
          "feature": "Next.js discovery UI & Bayesian ratings",
          "status": "Implemented",
          "notes": "Live on Vercel."
        }
      ]
    }
  }
};

export default project;
