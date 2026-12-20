import test from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("../app.js",import.meta.url),"utf8");
test("identity + contact present",()=>{for(const s of ["PINTU","KUMAR","pksharmagh4@gmail.com","github.com/pintu544","linkedin.com/in/pintukumar12","January 2027"])assert.ok(html.includes(s),s)});
test("no phone published",()=>assert.ok(!/\+91[\s\d]{8,}/.test(html+js)));
test("projects have live+repo",()=>{assert.equal((html.match(/aria-label="(?:Enter|HandoverCheck on Devpost)[^"]*"/g)||[]).length,6);assert.equal((html.match(/code on GitHub \(new tab\)"/g)||[]).length,6)});

test("ai seats pass: scroll-driven + fixes",()=>{const css=readFileSync(new URL("../styles.css",import.meta.url),"utf8");for(const s of ["--sp","--p","card.lit","scroll-snap-type:x mandatory",".section>.mega-num{position:absolute"])assert.ok(css.includes(s),s);for(const s of ["paintScroll","litIO","aria-current"])assert.ok(js.includes(s),s);assert.ok(!html.includes('L540 240Z"/></g>'));assert.ok(html.includes("🏍️"))});
test("a11y hooks",()=>{for(const s of ["Skip to the journey","prefers-reduced-motion","aria-hidden"])assert.ok((html+readFileSync(new URL("../styles.css",import.meta.url),"utf8")).includes(s),s)});
test("share metadata + static cards",()=>{for(const s of ["og:image","canonical","twitter:card","application/ld+json","TriageDesk","Context War"])assert.ok(html.includes(s),s);assert.equal((html.match(/class="card reveal"/g)||[]).length,6)});

test("journey storytelling, not recruiter",()=>{for(const s of ["Chapter 01","Chapter 06","SCHOOLBAG","Kurukshetra University","traveller-vehicle","scene-school","scene-night","Bihar","Kurukshetra","THE ROAD","resume.pdf","rail","progress-bar"])assert.ok(html.includes(s),s);for(const s of ["Hire me","Recruiter answers","Proof in 10 seconds","mobile-hire","class=\"case\""])assert.ok(!html.includes(s),s)});

test("visual-first, less text",()=>{for(const s of ["mega-num","icon-tiles","city-grid","card-media art","sunrise-visual","route-big","one-line"])assert.ok(html.includes(s),s);assert.ok(!html.includes("story-lede"));assert.ok(html.split(/\s+/).length<1750)});
