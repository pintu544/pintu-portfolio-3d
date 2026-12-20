# DESIGN
Audience: recruiters/founders scanning fast + judges who love motion. Reference feel: Jopolo/Sprig live 3D hero, giant type, flood switch (original build).
Palette: ink #0E0E0C, paper #F2EFE6, taxi yellow #F5C518, monsoon teal #1F6F6A, signal red #E5412D. Type: Archivo (900, tight) + IBM Plex Sans + JetBrains Mono labels.
Hero: Three.js agent-graph — instanced nodes + edges around a wireframe core, orbiting rings, pointer scatter/parallax, drag spin, scroll morphs colour/scale. DOM text over canvas.
Sections: hero → marquee status → selected work (flood cards, 3D tilt) → how I build (spec→tools→evals→ship) → experience timeline → stack orbit chips → about → contact giant type.
Stack: vanilla HTML/CSS/JS + Three.js CDN module, zero deps. Deploy personal Vercel only (owner check), repo metadata+topics.
Risks: WebGL fail → fallback gradient; mobile GPU → fewer nodes; motion sickness → reduced-motion still.
