import test from "node:test"; import assert from "node:assert"; import {readFileSync} from "node:fs";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("../app.js",import.meta.url),"utf8");
test("identity + contact present",()=>{for(const s of ["PINTU","KUMAR","pksharmagh4@gmail.com","github.com/pintu544","linkedin.com/in/pintukumar12","Jan 2027"])assert.ok(html.includes(s),s)});
test("no phone published",()=>assert.ok(!/\+91[\s\d]{8,}/.test(html+js)));
test("projects have live+repo",()=>{assert.equal((js.match(/live: "https:/g)||[]).length,6);assert.equal((js.match(/repo: "https:\/\/github/g)||[]).length,6)});
test("a11y hooks",()=>{for(const s of ["Skip to work","prefers-reduced-motion","aria-hidden"])assert.ok((html+readFileSync(new URL("../styles.css",import.meta.url),"utf8")).includes(s),s)});
test("share metadata + static cards",()=>{for(const s of ["og:image","canonical","twitter:card","application/ld+json","TriageDesk","Context War"])assert.ok(html.includes(s),s);assert.equal((html.match(/class="card reveal"/g)||[]).length,6)});

test("research pass: case studies, faq, self-hosted resume",()=>{assert.equal((html.match(/class="case"/g)||[]).length,6);for(const s of ["Recruiter answers","resume.pdf","Proof in 10 seconds","Full-Stack Developer · AI Agent Builder"])assert.ok(html.includes(s),s);assert.ok(!html.includes("295 public repos"))});
