@font-face {
  font-family: "Almoneda Bold";
  src: url("fonts/Almoneda-Bold.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
}

@font-face {
  font-family: "Swinger";
  src: url("fonts/Swinger.woff2") format("woff2");
  font-weight: 400 900;
  font-display: swap;
}

:root {
  --black: #050505;
  --panel: #101012;
  --panel-border: #232329;
  --white: #f5f5f5;
  --muted: #b9b9c2;
  --purple: #a855f7;
  --lime: #b6ff3c;
  --gradient: linear-gradient(90deg, #a855f7, #b6ff3c);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--black);
  color: var(--white);
  font-family: "Almoneda Bold", "Segoe UI", sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

/* Moving neon background */
body::before,
body::after {
  content: "";
  position: fixed;
  width: 45vw;
  height: 45vw;
  border-radius: 50%;
  filter: blur(130px);
  opacity: 0.16;
  z-index: -1;
  pointer-events: none;
}

body::before {
  background: var(--purple);
  top: -12vw;
  left: -10vw;
  animation: floatPurple 18s ease-in-out infinite alternate;
}

body::after {
  background: var(--lime);
  bottom: -15vw;
  right: -10vw;
  animation: floatLime 22s ease-in-out infinite alternate;
}

@keyframes floatPurple {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(8vw, 6vw) scale(1.15); }
}

@keyframes floatLime {
  from { transform: translate(0, 0) scale(1.1); }
  to { transform: translate(-7vw, -5vw) scale(0.95); }
}

/* Navigation */
.nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px clamp(20px, 5vw, 70px);
  background: rgba(5, 5, 5, 0.82);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(168, 85, 247, 0.2);
}

.brand {
  font-family: "Swinger", Impact, sans-serif;
  font-size: clamp(1.3rem, 3vw, 2rem);
  text-decoration: none;
  color: var(--white);
  letter-spacing: 1px;
}

.brand span {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(10px, 2vw, 26px);
  flex-wrap: wrap;
}

.nav-links a {
  position: relative;
  color: var(--white);
  text-decoration: none;
  font-size: 0.95rem;
  letter-spacing: 0.4px;
  transition: color 0.35s ease;
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -7px;
  width: 0;
  height: 2px;
  background: var(--gradient);
  transition: width 0.35s ease;
}

.nav-links a:hover {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-links .reach {
  padding: 9px 18px;
  border: 1px solid rgba(182, 255, 60, 0.45);
  border-radius: 999px;
  background: rgba(168, 85, 247, 0.08);
}

.nav-links .reach:hover {
  box-shadow: 0 0 24px rgba(168, 85, 247, 0.5), 0 0 18px rgba(182, 255, 60, 0.3);
}

/* Hero */
.hero {
  min-height: calc(100vh - 80px);
  display: grid;
  place-items: center;
  padding: clamp(30px, 6vw, 80px);
  text-align: center;
}

.hero h1 {
  font-family: "Swinger", Impact, sans-serif;
  font-size: clamp(4rem, 16vw, 13rem);
  line-height: 0.9;
  letter-spacing: 2px;
  background: var(--gradient);
  background-size: 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: titleFlow 6s ease-in-out infinite alternate;
  text-shadow: 0 0 45px rgba(168, 85, 247, 0.25);
}

@keyframes titleFlow {
  from { background-position: 0% 50%; }
  to { background-position: 100% 50%; }
}

.hero p {
  margin-top: 16px;
  color: var(--muted);
  font-size: clamp(1rem, 2.4vw, 1.35rem);
}

.hero-buttons {
  margin-top: 34px;
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-block;
  padding: 15px 30px;
  border-radius: 999px;
  text-decoration: none;
  font-family: "Swinger", Impact, sans-serif;
  letter-spacing: 1px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.btn-primary {
  color: #050505;
  background: var(--gradient);
}

.btn-outline {
  color: var(--white);
  border: 1px solid rgba(168, 85, 247, 0.55);
}

.btn:hover {
  transform: translateY(-4px) scale(1.04);
  box-shadow: 0 0 28px rgba(168, 85, 247, 0.45), 0 0 22px rgba(182, 255, 60, 0.28);
}

/* Homepage cards */
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(18px, 3vw, 38px);
  padding: clamp(30px, 6vw, 80px);
  max-width: 1500px;
  margin: 0 auto;
}

@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 620px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.card {
  position: relative;
  min-height: 250px;
  padding: 32px 26px;
  border-radius: 28px;
  background: var(--panel);
  border: 1px solid var(--panel-border);
  overflow: hidden;
  text-decoration: none;
  color: var(--white);
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.45s ease, box-shadow 0.45s ease, background 0.45s ease;
}

.card::before {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 30px;
  padding: 2px;
  background: var(--gradient);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.45s ease;
}

.card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 15%, rgba(168, 85, 247, 0.25), transparent 45%),
              radial-gradient(circle at 85% 85%, rgba(182, 255, 60, 0.18), transparent 45%);
  opacity: 0;
  transition: opacity 0.45s ease;
}

.card:hover {
  transform: translateY(-12px) scale(1.045);
  border-color: transparent;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.55), 0 0 35px rgba(168, 85, 247, 0.22);
}

.card:hover::before,
.card:hover::after {
  opacity: 1;
}

.card h2 {
  font-family: "Swinger", Impact, sans-serif;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  line-height: 1.1;
  transition: color 0.4s ease;
}

.card:hover h2 {
  background: var(--gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.card p {
  margin-top: 14px;
  color: var(--muted);
  font-size: 0.98rem;
}

/* Stickers */
.sticker {
  position: absolute;
  font-size: 2rem;
  opacity: 0;
  transform: scale(0.4) rotate(-15deg);
  transition: opacity 0.4s ease, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.65));
}

.card:hover .sticker {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}

.sticker.one { top: 12px; left: 18px; transition-delay: 0.05s; }
.sticker.two { top: 18px; right: 20px; transition-delay: 0.12s; }
.sticker.three { bottom: 16px; left: 22px; transition-delay: 0.18s; }
.sticker.four { bottom: 20px; right: 18px; transition-delay: 0.24s; }

/* Inner pages */
.page {
  max-width: 1150px;
  margin: 0 auto;
  padding: clamp(35px, 7vw, 85px) clamp(20px, 5vw, 60px);
}

.page-title {
  font-family: "Swinger", Impact, sans-serif;
  font-size: clamp(2.6rem, 8vw, 5.5rem);
  line-height: 1;
  background: var(--gradient);
  background-size: 220% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: titleFlow 7s ease-in-out infinite alternate;
}

.page-intro {
  margin: 18px 0 40px;
  max-width: 720px;
  color: var(--muted);
  font-size: 1.05rem;
  line-height: 1.7;
}

.panel {
  position: relative;
  padding: clamp(24px, 4vw, 42px);
  border-radius: 26px;
  background: var(--panel);
  border: 1px solid var(--panel-border);
  margin-bottom: 26px;
  overflow: hidden;
  transition: transform 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease;
}

.panel:hover {
  transform: translateY(-6px);
  border-color: rgba(168, 85, 247, 0.55);
  box-shadow: 0 0 35px rgba(168, 85, 247, 0.16), 0 0 25px rgba(182, 255, 60, 0.1);
}

.panel::before {
  content: "";
  position: absolute;
  top: 0;
  left: -60%;
  width: 45%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.14), rgba(182, 255, 60, 0.12), transparent);
  transform: skewX(-18deg);
  animation: shine 6s linear infinite;
}

@keyframes shine {
  from { left: -60%; }
  to { left: 130%; }
}

.panel h3 {
  font-family: "Swinger", Impact, sans-serif;
  font-size: clamp(1.4rem, 3vw, 2rem);
  margin-bottom: 14px;
}

.panel p,
.panel li {
  color: var(--muted);
  line-height: 1.75;
}

.panel ul {
  padding-left: 22px;
}

.panel strong {
  color: var(--white);
}

.tag {
  display: inline-block;
  margin: 6px 8px 6px 0;
  padding: 8px 15px;
  border-radius: 999px;
  border: 1px solid rgba(182, 255, 60, 0.35);
  color: var(--white);
  font-size: 0.9rem;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.tag:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.4);
}

/* Contact */
.contact-links {
  display: grid;
  gap: 18px;
  margin-top: 30px;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 26px;
  border-radius: 22px;
  background: var(--panel);
  border: 1px solid var(--panel-border);
  color: var(--white);
  text-decoration: none;
  transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
}

.contact-link:hover {
  transform: translateY(-5px);
  border-color: rgba(182, 255, 60, 0.55);
  box-shadow: 0 0 28px rgba(182, 255, 60, 0.18), 0 0 22px rgba(168, 85, 247, 0.2);
}

.contact-link span {
  font-size: 1.6rem;
}

footer {
  padding: 35px 20px 45px;
  text-align: center;
  color: #6d6d77;
  font-size: 0.9rem;
}

.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}