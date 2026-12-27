---
date: '2026-01-01'
title: 'Sightline'
tech:
  - Next.js
  - TypeScript
  - React Three Fiber
  - Gemini API
showInProjects: true
---

**Hackathon project**

A camera-first room editor combines image-based room modeling with fit-checked furniture recommendations.

- Developed a guided workflow using 6–12 room photographs and Gemini-assisted room geometry extraction; deterministic validation uses 12 spatial principles and five Neufert clearance rules to generate three fit-checked layouts with a four-state verdict per piece.
- Built a parallel furniture recommendation pipeline across eight retailers, ranking up to 34 listings per category using price, aesthetic preferences, and parsed product dimensions.
- Implemented dimensional validation that never places products with unverified dimensions and rejects items over 45% of room area or within one foot of a wall.
- Developed 2D planning, 3D block visualization, and rendered room views that can show actual product photos at measured sizes, with generated furniture models as a fallback.
- Implemented optional Gemini photoreal room renders using room dimensions, placement measurements, and product photos, plus localStorage persistence and shareable room plans encoded in the URL.
