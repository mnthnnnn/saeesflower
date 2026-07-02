import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, useCallback } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

type Phase = "seed" | "blooming" | "bloomed";
type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

const PETAL_MESSAGES = [
  "There is a quiet, rare magic in the simple fact that you exist, Saee.",
  "You carry a universe of warmth within you.",
  "Even the sun takes a moment to admire your light.",
  "Your presence feels like a deep, calming breath after a long day.",
  "You do not have to be perfect to be a masterpiece.",
  "The gentleness you show the world does not go unnoticed, Saee.",
  "You are allowed to take up space and bloom entirely at your own pace.",
  "There is an effortless elegance in the way you navigate life.",
  "Your smile has the power to shift the gravity of a room.",
  "You are a living, breathing work of art.",
  "I hope you see the same breathtaking beauty in the mirror that the world sees in you.",
  "Saee, you are made of stardust and golden hour light.",
  "Your kindness leaves quiet, beautiful echoes wherever you go.",
  "You bring a sense of peace that is incredibly hard to find.",
  "May your days be as warm and inviting as your energy.",
  "You are entirely unforgettable, in the best possible way.",
  "The way you care for others is a rare and beautiful superpower.",
  "If joy had a physical form, I am certain it would look like you.",
  "You don't need to earn rest, Saee. You are worthy of peace right now.",
  "Your laughter is the kind of sound that makes the world feel right.",
  "Even on your quietest days, your light shines incredibly bright.",
  "You make the ordinary moments feel strangely extraordinary.",
  "The world is infinitely softer simply because you are here.",
  "There is no one else quite like you, Saee. And that is your greatest power.",
  "You are deeply appreciated, more than words could ever capture.",
  "You have this incredible ability to make people feel seen and safe.",
  "Never forget how much color you bring into the lives of others.",
  "Your heart is as wide and beautiful as an open sky.",
  "Saee, your resilience is as awe-inspiring as your grace.",
  "You are a gentle breeze on a midsummer afternoon.",
  "The universe spent billions of years creating the elements that made you.",
  "You deserve the very same love and patience you so freely give.",
  "To know you is to understand what true warmth feels like.",
  "Your thoughts, your feelings, and your dreams matter deeply.",
  "You are the human equivalent of a perfectly peaceful morning.",
  "I hope you are fiercely proud of the person you are becoming.",
  "There is a quiet strength in your softness, Saee.",
  "You make existing look like a beautiful, poetic experience.",
  "Everything you touch seems to grow a little brighter.",
  "You are the kind of rare soul that people write stories about.",
  "May you always find the beauty that you so naturally create.",
  "Your spirit is as boundless and brilliant as a sunflower field.",
  "You have an energy that simply cannot be replicated.",
  "Saee, you are doing beautifully, even on the days you feel you aren't.",
  "You are a quiet comfort in a loud, chaotic world.",
  "I hope you always protect the beautiful gentleness of your heart.",
  "You are an absolute joy to be around.",
  "Your perspective on life is uniquely and wonderfully yours.",
  "You deserve a life full of the same joy you bring to others.",
  "Even the stars could learn a thing or two from your glow.",
  "You are incredibly special, Saee. Don't let anyone tell you otherwise.",
  "The way you exist is a gift to everyone who crosses your path.",
  "Your mind is a beautiful, endlessly fascinating place.",
  "You have a soul that feels like a safe haven.",
  "May you always walk through life knowing you are enough.",
  "Saee, you are a melody that stays in the heart long after the song ends.",
  "You make the world better, just by waking up every day.",
  "Your grace under pressure is something truly remarkable.",
  "There is a brilliant, undeniable spark in your eyes.",
  "You are deeply, profoundly, and undeniably cherished.",
  "I hope the world is always as kind to you as you are to it.",
  "Your existence is a beautiful reminder that good things are real.",
  "You are a brilliant splash of color on a grey canvas.",
  "Saee, you are entirely, wonderfully, perfectly yourself."
];

const DAILY_SURPRISES = [
  "Sunflowers can grow up to 12 feet tall. 🌻",
  "You are allowed to rest without earning it.",
  "Why did the sunflower go to school? To grow smarter.",
  '"Keep your face always toward the sunshine." — Walt Whitman',
  "A sunflower has thousands of tiny flowers inside its face.",
  "Today is a soft place to land.",
  "Fun fact: young sunflowers actually follow the sun across the sky.",
];

const TIME_THEMES: Record<TimeOfDay, { sky: string; glow: string; accent: string }> = {
  morning: {
    sky: "radial-gradient(ellipse at 30% 90%, #f7d5b5 0%, #e8b892 25%, #a89285 55%, #4a4458 100%)",
    glow: "#fce4c4",
    accent: "#f4a261",
  },
  afternoon: {
    sky: "radial-gradient(ellipse at 50% 100%, #d4b896 0%, #a89b8a 30%, #6b7591 65%, #2d3548 100%)",
    glow: "#f5deb3",
    accent: "#e9c46a",
  },
  evening: {
    sky: "radial-gradient(ellipse at 60% 100%, #e8a97e 0%, #c67f5a 25%, #7d5a75 55%, #2a1f3d 100%)",
    glow: "#f4c095",
    accent: "#e76f51",
  },
  night: {
    sky: "radial-gradient(ellipse at 50% 100%, #2a3555 0%, #1a1f3a 40%, #0d0f1f 100%)",
    glow: "#c9b6f0",
    accent: "#e0c97a",
  },
};

function Index() {
  const [phase, setPhase] = useState<Phase>("seed");
  const [watered, setWatered] = useState(false);
  const [petalTaken, setPetalTaken] = useState(false);
  const [revealedPetals, setRevealedPetals] = useState<number[]>([]);
  
  const [petalMsg, setPetalMsg] = useState<string | null>(null);
  const [waterMsg, setWaterMsg] = useState<string | null>(null);
  const [takenMsg, setTakenMsg] = useState<string | null>(null);
  const [secretMsg, setSecretMsg] = useState<string | null>(null);
  const [welcomeBack, setWelcomeBack] = useState<string | null>(null);
  
  // Magical wish states
  const [wishingState, setWishingState] = useState(false);
  const [wishedOnce, setWishedOnce] = useState(false);
  const [wishMsg, setWishMsg] = useState<string | null>(null);
  const wishingRef = useRef(false);

  const [centerTaps, setCenterTaps] = useState(0);
  const [dailySurprise, setDailySurprise] = useState<string | null>(null);
  const [audioOn, setAudioOn] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [flowerTurn, setFlowerTurn] = useState(0);
  const [finalMsg, setFinalMsg] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  
  const isWateringRef = useRef(false);

  const theme = TIME_THEMES["afternoon"]; // Permanently beautiful daytime!

  useEffect(() => {
    try {
      const lastSurprise = localStorage.getItem("saee-surprise-ts");
      const now = Date.now();
      if (!lastSurprise || now - Number(lastSurprise) > 24 * 60 * 60 * 1000) {
        const pick = DAILY_SURPRISES[Math.floor(Math.random() * DAILY_SURPRISES.length)];
        setTimeout(() => setDailySurprise(pick), 6000);
        localStorage.setItem("saee-surprise-ts", String(now));
      }
    } catch {}
  }, []);

  useEffect(() => {
    let hidden = false;
    const onVis = () => {
      if (document.hidden) {
        hidden = true;
      } else if (hidden) {
        hidden = false;
        setFlowerTurn((t) => t + 1);
        setWelcomeBack(`Welcome back. ${Date.now()}`);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Final beautiful message when all available petals are collected
  useEffect(() => {
    // If the user used the 'Take one petal' button, petal 0 is removed without clicking.
    // So there are only 63 clickable petals left.
    const required = petalTaken && !revealedPetals.includes(0) ? 63 : 64;
    if (revealedPetals.length >= required && phase === "bloomed") {
      setPetalMsg(null); // Clear the last persistent message
      setTimeout(() => setFinalMsg(true), 2500);
    }
  }, [revealedPetals.length, phase, petalTaken]);

  useEffect(() => {
    if (phase !== "bloomed") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    const isMobile = window.innerWidth < 640;
    const COUNT = isMobile ? 30 : 70;

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.4 - 0.1,
      a: Math.random() * 0.6 + 0.2,
    }));

    const stars = Array.from({ length: isMobile ? 40 : 90 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.7,
      r: Math.random() * 1.2,
      tw: Math.random() * Math.PI * 2,
    }));

    const raindrops: {x: number, y: number, l: number, v: number, a: number}[] = [];
    const shootingStars: { x: number, y: number, l: number, vx: number, vy: number, a: number, life: number }[] = [];

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // regular stars (only visible when wishing)
      if (wishingRef.current) {
        stars.forEach((s) => {
          s.tw += 0.02;
          const a = 0.4 + Math.sin(s.tw) * 0.3;
          ctx.beginPath();
          ctx.fillStyle = `rgba(255,255,240,${a})`;
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // pollen
      particles.forEach((p) => {
        p.x += p.vx + Math.sin((p.y + p.x) * 0.005) * 0.2;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = window.innerHeight + 10;
          p.x = Math.random() * window.innerWidth;
        }
        if (p.x < -10) p.x = window.innerWidth + 10;
        if (p.x > window.innerWidth + 10) p.x = -10;
        ctx.beginPath();
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        grad.addColorStop(0, `rgba(255, 232, 178, ${p.a})`);
        grad.addColorStop(1, "rgba(255,232,178,0)");
        ctx.fillStyle = grad;
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // watering raindrops
      if (isWateringRef.current) {
        for(let i=0; i<4; i++) {
          raindrops.push({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 300,
            y: -20,
            l: Math.random() * 25 + 10,
            v: Math.random() * 10 + 15,
            a: Math.random() * 0.5 + 0.3
          });
        }
      }
      for (let i = raindrops.length - 1; i >= 0; i--) {
        const r = raindrops[i];
        r.y += r.v;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(180, 230, 255, ${r.a})`;
        ctx.lineWidth = 1.5;
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - 2, r.y + r.l);
        ctx.stroke();
        if (r.y > window.innerHeight) raindrops.splice(i, 1);
      }

      // Shooting stars
      if (wishingRef.current && Math.random() < 0.08) {
        shootingStars.push({
          x: window.innerWidth + Math.random() * 200,
          y: Math.random() * -100,
          l: Math.random() * 80 + 60,
          vx: -15 - Math.random() * 15,
          vy: 10 + Math.random() * 10,
          a: 1,
          life: 1
        });
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
         const s = shootingStars[i];
         s.x += s.vx;
         s.y += s.vy;
         s.life -= 0.015;
         s.a = Math.max(0, s.life);

         ctx.beginPath();
         const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 4, s.y - s.vy * 4);
         grad.addColorStop(0, `rgba(255, 255, 255, ${s.a})`);
         grad.addColorStop(1, `rgba(255, 255, 255, 0)`);
         ctx.strokeStyle = grad;
         ctx.lineWidth = 2;
         ctx.moveTo(s.x, s.y);
         ctx.lineTo(s.x - s.vx * 4, s.y - s.vy * 4);
         ctx.stroke();

         ctx.beginPath();
         ctx.fillStyle = `rgba(255, 255, 255, ${s.a})`;
         ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
         ctx.fill();
         
         if (s.life <= 0 || s.y > window.innerHeight) shootingStars.splice(i, 1);
      }

      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = cursorCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    const dots: { x: number; y: number; life: number; r: number }[] = [];
    const ripples: { x: number; y: number; r: number; a: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      if (Math.random() > 0.4) {
        dots.push({ x: e.clientX + (Math.random() - 0.5) * 8, y: e.clientY + (Math.random() - 0.5) * 8, life: 1, r: Math.random() * 2 + 1 });
      }
    };
    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 0, a: 0.5 });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.life -= 0.02;
        d.y -= 0.3;
        if (d.life <= 0) dots.splice(i, 1);
        else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 224, 160, ${d.life * 0.7})`;
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.r += 2;
        r.a -= 0.015;
        if (r.a <= 0) ripples.splice(i, 1);
        else {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 220, 170, ${r.a})`;
          ctx.lineWidth = 1;
          ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  const startBloom = () => {
    if (phase !== "seed") return;
    setPhase("blooming");
    setTimeout(() => {
      setPhase("bloomed");
      setTimeout(() => setReveal(true), 800);
    }, 4200);
  };

  const water = () => {
    setWatered(true);
    setWaterMsg("Thanks. I was waiting.");
    isWateringRef.current = true;
    
    // Restore the water button after the rain finishes so she can do it again!
    setTimeout(() => {
      isWateringRef.current = false;
      setWatered(false);
    }, 3500);
  };

  const takePetal = () => {
    if (petalTaken) return;
    setPetalTaken(true);
    setTakenMsg("Don't worry. It'll grow back the next time you visit.");
  };

  const clickPetal = (id: number) => {
    if (revealedPetals.includes(id)) return;
    
    let msg = PETAL_MESSAGES[id];
    
    // Inside joke for the very first petal she clicks!
    if (revealedPetals.length === 0) {
      msg = "This particular petal is holding a tiny grudge... it hasn't forgotten being left all alone on the bike while you carried all the others into the mall with you! So it refuses to give you a sweet message today. 😤🌻\n\n(Click another petal to try again!)";
    } else if (revealedPetals.length === 1) {
      // Second petal clicked
      msg = "Look closely... we are all safely kept in the bottle now! We just wanted to peek out and say thank you—the gentle, beautiful way you care for us means absolutely everything. ✨";
    }

    setPetalMsg(`${msg}__${Date.now()}`);
    setRevealedPetals([...revealedPetals, id]);
  };

  const clickCenter = () => {
    const next = centerTaps + 1;
    setCenterTaps(next);
    if (next >= 7) {
      setSecretMsg(`🌻 Secret Found. I knew you'd be curious, Saee.__${Date.now()}`);
      setCenterTaps(0);
    }
  };

  const makeWish = () => {
    if (wishingState) return;

    if (wishedOnce) {
      setSecretMsg(`Only one wish is allowed... because yours is already coming true. 💫__${Date.now()}`);
      return;
    }

    wishingRef.current = true;
    setWishingState(true);
    setWishedOnce(true);
    
    let count = 15;
    setWishMsg(`Quick, make a wish! You have ${count} seconds... ✨`);
    
    const interval = setInterval(() => {
      count--;
      if (count > 0) {
        setWishMsg(`Quick, make a wish! You have ${count} second${count === 1 ? "" : "s"}... ✨`);
      } else {
        clearInterval(interval);
        setWishMsg("I hope whatever you just wished for comes true, Saee.");
      }
    }, 1000);

    setTimeout(() => {
      wishingRef.current = false;
      setWishingState(false);
      setWishMsg(null);
    }, 22000);
  };

  const toggleAudio = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3");
      a.loop = true;
      a.volume = 0.4;
      audioRef.current = a;
    }
    if (audioOn) {
      audioRef.current.pause();
      setAudioOn(false);
    } else {
      audioRef.current.play().then(() => {
        setAudioOn(true);
      }).catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
  }, [audioOn]);

  const petals = useMemo(() => {
    const p = [];
    for (let i = 0; i < 24; i++) p.push({ id: i, angle: (i / 24) * 360, layer: 1 });
    for (let i = 0; i < 24; i++) p.push({ id: i + 24, angle: (i / 24) * 360 + 7.5, layer: 2 });
    for (let i = 0; i < 16; i++) p.push({ id: i + 48, angle: (i / 16) * 360 + 11.25, layer: 3 });
    return p;
  }, []);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden select-none"
      style={{
        background: theme.sky,
        transition: "background 3s ease",
        fontFamily: '"Metropolis", "Inter", -apple-system, sans-serif',
        color: "#f4ecd8",
      }}
    >
      {/* Wishing Dark Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-[3000ms] z-[5]"
        style={{
           background: "linear-gradient(to bottom, rgba(8, 12, 35, 0.9), rgba(15, 20, 50, 0.7))",
           opacity: wishingState ? 1 : 0,
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-[6]"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${theme.glow}22 0%, transparent 55%)`,
          opacity: phase === "bloomed" && !wishingState ? 1 : 0.2,
          transition: "opacity 3s ease",
        }}
      />

      {phase === "bloomed" && !wishingState && (
        <>
          <div className="cloud cloud-1" />
          <div className="cloud cloud-2" />
          <div className="bird bird-1">✦</div>
        </>
      )}

      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10" />
      <canvas ref={cursorCanvasRef} className="pointer-events-none fixed inset-0 z-50 hidden md:block" />

      {phase === "seed" && (
        <button
          onClick={startBloom}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-8 focus:outline-none z-20"
          aria-label="Tap the seed"
        >
          <span className="seed-glow" />
          <span className="text-sm tracking-[0.3em] uppercase opacity-70 font-light">Tap the seed</span>
        </button>
      )}

      {phase !== "seed" && (
        <div
          className="absolute left-1/2 bottom-0 -translate-x-1/2 z-20"
          style={{
            transform: `translateX(calc(-50% + ${Math.sin(flowerTurn) * 6}px))`,
            transition: "transform 2s ease",
          }}
        >
          <div className="stem" />
          <div className={`leaf leaf-l ${watered ? "leaf-bright" : ""}`} />
          <div className={`leaf leaf-r ${watered ? "leaf-bright" : ""}`} />

          <div className={`flower ${phase === "bloomed" ? "flower-open" : ""}`}>
            {petals.map((p) => {
              const taken = petalTaken && p.id === 0;
              const isRevealed = revealedPetals.includes(p.id);
              return (
                <button
                  key={p.id}
                  onClick={(e) => { e.stopPropagation(); clickPetal(p.id); }}
                  className={`petal petal-l${p.layer} ${taken || isRevealed ? "petal-gone" : ""}`}
                  style={{ transform: `rotate(${p.angle}deg)` }}
                  aria-label="petal"
                />
              );
            })}
            <button onClick={clickCenter} className="center" aria-label="flower center" />

            {/* Glowing Fireflies around the flower only when wishing */}
            {wishingState && Array.from({ length: 8 }).map((_, i) => (
              <div 
                key={`ff-${i}`}
                className="firefly"
                style={{
                  left: `${(Math.random() - 0.5) * 300}px`,
                  bottom: `${Math.random() * 200}px`,
                  animationDelay: `${Math.random() * 5}s`
                }}
              />
            ))}

          </div>
        </div>
      )}

      {reveal && !finalMsg && (
        <div className="absolute top-[12%] md:top-[16%] left-0 w-full flex justify-center z-40 pointer-events-none">
          <div className="w-[90%] max-w-md text-center px-8 py-7 rounded-3xl glass fade-in-slow">
            <h1 className="text-4xl md:text-5xl font-light tracking-wide text-[#fff0d4] drop-shadow-md">Hi Saee 🌻</h1>
            <p className="mt-4 text-sm md:text-base opacity-90 leading-relaxed font-light">
              Some flowers follow the sun. This one simply smiles whenever you visit.
            </p>
            <p className="mt-4 text-xs md:text-sm opacity-70 leading-relaxed font-light italic tracking-wider">
              Take out each petal carefully, one by one.
            </p>
          </div>
        </div>
      )}

      {finalMsg && (
        <div className="absolute top-1/4 left-0 w-full flex justify-center z-[100] pointer-events-none">
          <div className="w-[90%] max-w-md text-center px-8 py-7 rounded-3xl glass fade-in-slow">
            <h1 className="text-3xl md:text-4xl font-light tracking-wide text-[#fff0d4] drop-shadow-md">You are stunning.</h1>
            <p className="mt-4 text-sm md:text-base opacity-90 leading-relaxed font-light">
              Every petal was a gentle reminder, but the truth is... you are far more beautiful than any flower could ever be, Saee.
            </p>
          </div>
        </div>
      )}

      {/* Floating messages */}
      {petalMsg && <FloatingMsg key={petalMsg} msg={petalMsg.split("__")[0]} onComplete={() => setPetalMsg(null)} randomPos persist />}
      {waterMsg && <FloatingMsg key={waterMsg} msg={waterMsg.split("__")[0]} onComplete={() => setWaterMsg(null)} top />}
      {takenMsg && <FloatingMsg key={takenMsg} msg={takenMsg.split("__")[0]} onComplete={() => setTakenMsg(null)} top />}
      {secretMsg && <FloatingMsg key={secretMsg} msg={secretMsg.split("__")[0]} onComplete={() => setSecretMsg(null)} sparkle top />}
      {welcomeBack && <FloatingMsg key={welcomeBack} msg={welcomeBack.split("__")[0]} onComplete={() => setWelcomeBack(null)} top />}

      {wishMsg && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 px-6 py-3 rounded-2xl glass text-center max-w-[85%] min-w-[280px] z-[80] pointer-events-none fade-in-slow">
          <p className="text-sm md:text-base font-light tracking-wide">{wishMsg}</p>
        </div>
      )}
      
      {dailySurprise && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm text-center px-5 py-4 rounded-2xl glass fade-in-slow z-[60]">
          <p className="text-sm opacity-85 font-light leading-relaxed">{dailySurprise}</p>
          <button onClick={() => setDailySurprise(null)} className="mt-2 text-[10px] opacity-50 tracking-widest uppercase">close</button>
        </div>
      )}

      {/* Controls */}
      {phase === "bloomed" && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 flex-wrap justify-center px-4 z-[70]">
          {!watered && <ControlBtn onClick={water}>💧 Water</ControlBtn>}
          {!wishingState && <ControlBtn onClick={makeWish}>✨ Make a wish</ControlBtn>}
          {!petalTaken && <ControlBtn onClick={takePetal}>Take one petal</ControlBtn>}
          <ControlBtn onClick={toggleAudio}>🎵 {audioOn ? "Pause" : "Play"} Ambience</ControlBtn>
        </div>
      )}

      <style>{css}</style>
    </div>
  );
}

function ControlBtn({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="glass px-4 py-2 rounded-full text-xs tracking-wider font-light transition-all hover:scale-[1.05] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}

function FloatingMsg({ msg, onComplete, top, sparkle, randomPos, persist }: { msg: string; onComplete: () => void; top?: boolean; sparkle?: boolean; randomPos?: boolean; persist?: boolean }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (persist) return;
    const t1 = setTimeout(() => setExiting(true), 3800);
    const t2 = setTimeout(() => onComplete(), 3800 + 1400); 
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete, persist]);

  const posStyle = useMemo(() => {
    if (!randomPos) return {};
    // Centers horizontally but adds a random vertical offset and a playful tilt.
    // This strictly prevents the box from ever bleeding off the sides of a small screen!
    return {
      top: '35%',
      left: '50%',
      transform: `translate(-50%, calc(-50% + ${(Math.random() - 0.5) * 35}vh)) rotate(${(Math.random() - 0.5) * 6}deg)`
    };
  }, [randomPos]);

  return (
    <div
      style={posStyle}
      className={`absolute ${!randomPos ? "left-1/2 -translate-x-1/2" : ""} ${!randomPos ? (top ? "top-10" : "top-1/2 -translate-y-1/2 mt-16") : ""} px-6 py-3 rounded-2xl glass text-center max-w-[85%] min-w-[280px] z-[80] pointer-events-none ${exiting ? "fade-out-slow" : "fade-in-slow"}`}
    >
      {sparkle && <div className="sparkle" />}
      <p className="text-sm md:text-base font-light tracking-wide whitespace-pre-wrap">{msg}</p>
    </div>
  );
}

const css = `
  .glass {
    background: rgba(255, 245, 220, 0.08);
    backdrop-filter: blur(18px) saturate(140%);
    border: 1px solid rgba(255, 240, 210, 0.15);
    box-shadow: 0 8px 40px -12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05);
    color: #f6ecd6;
  }

  .fade-in-slow { animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
  .fade-out-slow { animation: fadeOut 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 1; }
  
  @keyframes fadeIn { to { opacity: 1; transform: translate(-50%, -50%) translateY(0); } from { opacity: 0; transform: translate(-50%, -50%) translateY(10px); } }
  @keyframes fadeOut { to { opacity: 0; transform: translate(-50%, -50%) translateY(-10px); } from { opacity: 1; transform: translate(-50%, -50%) translateY(0); } }

  .seed-glow {
    width: 16px; height: 22px; border-radius: 50% 50% 45% 45%;
    background: linear-gradient(160deg, #6b5033, #2d1f14);
    box-shadow: 0 0 30px 8px rgba(255, 220, 150, 0.25), 0 0 60px 20px rgba(255, 200, 120, 0.08);
    animation: pulse 3.2s ease-in-out infinite;
  }
  @keyframes pulse {
    0%,100% { box-shadow: 0 0 30px 8px rgba(255,220,150,0.2), 0 0 60px 20px rgba(255,200,120,0.06); transform: scale(1); }
    50% { box-shadow: 0 0 45px 14px rgba(255,220,150,0.4), 0 0 90px 30px rgba(255,200,120,0.14); transform: scale(1.08); }
  }

  .stem {
    position: absolute; left: 50%; bottom: 0; transform: translateX(-50%);
    width: 14px; height: 0; background: linear-gradient(90deg, #2b4515 0%, #486e24 30%, #5d8a2f 70%, #2b4515 100%);
    border-radius: 7px;
    box-shadow: inset 2px 0 5px rgba(255,255,255,0.1), inset -2px 0 8px rgba(0,0,0,0.3);
    animation: grow-stem 2.2s cubic-bezier(.4,.1,.3,1) forwards;
    animation-delay: 0.6s;
  }
  @keyframes grow-stem { to { height: 42vh; max-height: 380px; } }

  .leaf {
    position: absolute; bottom: 18vh; width: 140px; height: 50px;
    background: linear-gradient(135deg, #6c9e36, #3a5c1a);
    border-radius: 80% 20% 80% 20%;
    box-shadow: inset 0 2px 4px rgba(255,255,255,0.15), 0 6px 12px rgba(0,0,0,0.25);
    opacity: 0;
    animation: leaf-in 1.6s ease forwards;
    transition: filter 1s ease;
  }
  .leaf::after {
    content: ''; position: absolute; left: 10%; top: 48%; width: 80%; height: 2px;
    background: rgba(0,0,0,0.15); transform: rotate(-8deg); border-radius: 1px;
  }
  .leaf-l { left: calc(50% - 140px); transform-origin: 100% 50%; animation-delay: 1.6s; transform: rotate(-25deg); border-radius: 20% 80% 20% 80%; }
  .leaf-l::after { left: 10%; transform: rotate(8deg); }
  .leaf-r { left: 50%; transform-origin: 0% 50%; animation-delay: 2s; transform: rotate(25deg); }
  .leaf-bright { filter: brightness(1.2) saturate(1.15); }
  @keyframes leaf-in { to { opacity: 1; } }

  .flower {
    position: absolute; left: 50%; bottom: calc(42vh - 10px);
    max-bottom: 370px;
    transform: translateX(-50%) scale(0);
    width: 0; height: 0;
    animation: flower-in 2s cubic-bezier(.34,1.5,.64,1) forwards;
    animation-delay: 2.6s;
    z-index: 10;
  }
  @keyframes flower-in { to { transform: translateX(-50%) scale(1); } }

  .petal {
    position: absolute; left: -10px; top: -140px;
    width: 20px; height: 140px;
    background: linear-gradient(180deg, #ffd900 0%, #ffaa00 60%, #c45500 100%);
    border-radius: 50% 50% 20% 20% / 80% 80% 20% 20%;
    transform-origin: 50% 100%;
    box-shadow: 0 4px 10px rgba(0,0,0,0.15), inset 0 -15px 15px rgba(200, 80, 0, 0.4), inset 0 0 3px rgba(255,255,255,0.3);
    border: 1px solid rgba(255,215,0,0.2);
    cursor: pointer;
    transition: filter 0.4s ease, opacity 1s ease, transform 0.6s ease;
    padding: 0;
  }
  .petal-l1 { z-index: 1; height: 140px; top: -140px; background: linear-gradient(180deg, #ffc800 0%, #e68a00 65%, #a33b00 100%); }
  .petal-l2 { z-index: 2; height: 130px; top: -130px; width: 18px; left: -9px; background: linear-gradient(180deg, #ffdd00 0%, #ffaa00 60%, #bd4c00 100%); }
  .petal-l3 { z-index: 3; height: 110px; top: -110px; width: 16px; left: -8px; background: linear-gradient(180deg, #ffe600 0%, #ffb700 55%, #d15d00 100%); }

  .petal:hover { filter: brightness(1.2); z-index: 5; }
  .petal-dim { filter: brightness(0.85) saturate(0.8); }
  .petal-gone { opacity: 0; animation: petal-fly 2.5s ease forwards; pointer-events: none; }
  @keyframes petal-fly {
    to { transform: rotate(0deg) translate(150px, -250px) rotate(120deg); opacity: 0; }
  }

  .center {
    position: absolute; left: -50px; top: -50px;
    width: 100px; height: 100px; border-radius: 50%;
    background: radial-gradient(circle at center, #351f0b 0%, #1e1106 50%, #170d05 90%, #0d0702 100%);
    box-shadow: 0 0 10px 4px rgba(0,0,0,0.6), inset 0 0 20px 10px rgba(0,0,0,0.8);
    background-image: 
      repeating-radial-gradient(circle at center, transparent 0, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 3.5px),
      repeating-conic-gradient(from 0deg, transparent 0deg, transparent 2deg, rgba(0,0,0,0.3) 2deg, rgba(0,0,0,0.3) 4deg),
      radial-gradient(circle at center, #351f0b, #1e1106);
    cursor: pointer; border: none; z-index: 10;
  }

  .firefly {
    position: absolute;
    width: 5px;
    height: 5px;
    background: #ffeb99;
    border-radius: 50%;
    box-shadow: 0 0 12px 6px rgba(255, 235, 150, 0.4);
    pointer-events: none;
    z-index: 15;
    animation: drift-fly 20s ease-in-out infinite alternate, blink 4s ease-in-out infinite alternate;
  }
  @keyframes drift-fly {
    0% { transform: translate(0, 0); }
    100% { transform: translate(60px, -200px); }
  }
  @keyframes blink {
    0%, 100% { opacity: 0.1; }
    50% { opacity: 1; }
  }

  .cloud {
    position: absolute; width: 160px; height: 40px;
    background: rgba(255, 245, 230, 0.08);
    border-radius: 40px;
    filter: blur(12px);
  }
  .cloud-1 { top: 12%; left: -20%; animation: drift 90s linear infinite; }
  .cloud-2 { top: 22%; left: -30%; width: 220px; animation: drift 130s linear infinite; animation-delay: -40s; }
  @keyframes drift { to { transform: translateX(140vw); } }

  .bird { position: absolute; top: 25%; left: -5%; opacity: 0.4; font-size: 10px;
    animation: fly 60s linear infinite; }
  @keyframes fly { to { transform: translateX(110vw) translateY(-40px); } }

  .sparkle {
    position: absolute; inset: -20px;
    background: radial-gradient(circle, rgba(255,230,160,0.6), transparent 60%);
    animation: sparkle 1.5s ease-out;
    pointer-events: none;
  }
  @keyframes sparkle { from { opacity: 1; transform: scale(0.5); } to { opacity: 0; transform: scale(2); } }

  @media (max-width: 640px) {
    .stem { animation-duration: 2s; height: 38vh; }
    .leaf { bottom: 15vh; width: 100px; height: 35px; }
    .leaf-l { left: calc(50% - 100px); }
    .flower { bottom: calc(38vh - 10px); }
    .center { width: 80px; height: 80px; left: -40px; top: -40px; }
    .petal-l1 { height: 110px; top: -110px; width: 16px; left: -8px; }
    .petal-l2 { height: 100px; top: -100px; width: 14px; left: -7px; }
    .petal-l3 { height: 85px; top: -85px; width: 12px; left: -6px; }
  }
`;
