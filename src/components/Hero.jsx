import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [framesLoaded, setFramesLoaded] = useState(0);
  const totalFrames = 150;
  const frames = useRef([]);
  const requestRef = useRef();
  const currentFrameRef = useRef(-1);

  // Virtual scroll state
  const virtualScrollRef = useRef(0);
  const isHijackingRef = useRef(true); // start locked on load
  const cooldownRef = useRef(false);   // prevents instant re-hijack after exit

  // Total virtual scroll distance for the video animation (3× viewport height)
  const getScrollTravel = () => window.innerHeight * 3;

  // ---------- size the canvas to fill the viewport ----------
  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
  }, []);

  // ---------- draw a single frame ----------
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0) return;
    const ctx = canvas.getContext('2d');
    const img = frames.current[index];
    if (!img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    // Cover-fit for the full screen background
    const imgRatio = img.width / img.height;
    const canvasRatio = cw / ch;
    let drawW, drawH, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
    } else {
      drawH = ch;
      drawW = ch * imgRatio;
    }
    drawX = (cw - drawW) / 2;
    drawY = (ch - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // ---------- render the frame matching current virtualScroll ----------
  const getFrameIndex = useCallback(() => {
    const travel = getScrollTravel();
    const progress = Math.max(0, Math.min(1, virtualScrollRef.current / travel));
    return Math.min(totalFrames - 1, Math.floor(progress * totalFrames));
  }, []);

  const renderFrame = useCallback((force = false) => {
    const frameIndex = getFrameIndex();
    if (force || frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      requestRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
    }
  }, [drawFrame, getFrameIndex]);

  // ---------- frame loading ----------
  useEffect(() => {
    let loadedCount = 0;
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${String(i).padStart(4, '0')}.jpg`;
      img.onload = () => {
        loadedCount++;
        // For frame 1: size canvas and paint it BEFORE updating state
        // This ensures the canvas has content before the loading overlay is removed
        if (i === 1) {
          sizeCanvas();
          drawFrame(0);
          currentFrameRef.current = 0;
        }
        setFramesLoaded(loadedCount);
      };
      frames.current.push(img);
    }
  }, [sizeCanvas, drawFrame]);


  // ---------- lock / unlock body scroll ----------
  const lockBody = useCallback(() => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
  }, []);

  const unlockBody = useCallback(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, []);

  // ---------- main effect ----------
  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;

    // Canvas resize — must force-redraw because sizeCanvas() clears the canvas
    const handleResize = () => {
      sizeCanvas();
      renderFrame(true); // force redraw after canvas is cleared by resize
    };
    window.addEventListener('resize', handleResize);
    setTimeout(handleResize, 50);

    // Lock body on load if at top
    if (window.scrollY < 10) {
      virtualScrollRef.current = 0;
      isHijackingRef.current = true;
      lockBody();
      renderFrame();
    } else {
      // Page was refreshed while scrolled past hero — mark video as complete
      virtualScrollRef.current = getScrollTravel();
      isHijackingRef.current = false;
    }

    // --- Wheel handler ---
    const onWheel = (e) => {
      if (!isHijackingRef.current) return;

      e.preventDefault();

      const travel = getScrollTravel();
      virtualScrollRef.current = Math.max(0, Math.min(travel, virtualScrollRef.current + e.deltaY));
      renderFrame();

      // Exit DOWN: video reached last frame → unlock body, let natural scroll take over
      if (e.deltaY > 0 && virtualScrollRef.current >= travel) {
        isHijackingRef.current = false;
        cooldownRef.current = true;
        unlockBody();
        // DON'T jump the page — just unlock. The hero stays at scrollY=0.
        // The user's NEXT wheel event will naturally scroll the page down,
        // smoothly pushing the hero up and revealing the next section.
        setTimeout(() => { cooldownRef.current = false; }, 500);
        return;
      }

      // At the very top with first frame — just stay locked, nothing to do
      // (user can't scroll above frame 0)
    };

    // --- Touch handlers ---
    let lastTouchY = 0;

    const onTouchStart = (e) => {
      lastTouchY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (!isHijackingRef.current) return;

      e.preventDefault();

      const currentY = e.touches[0].clientY;
      const delta = (lastTouchY - currentY) * 2; // multiply for responsiveness
      lastTouchY = currentY;

      const travel = getScrollTravel();
      virtualScrollRef.current = Math.max(0, Math.min(travel, virtualScrollRef.current + delta));
      renderFrame();

      // Exit DOWN
      if (delta > 0 && virtualScrollRef.current >= travel) {
        isHijackingRef.current = false;
        cooldownRef.current = true;
        unlockBody();
        setTimeout(() => { cooldownRef.current = false; }, 500);
        return;
      }
    };

    // --- Scroll listener: re-engage hijack when user scrolls back to the hero ---
    const onScroll = () => {
      if (isHijackingRef.current || cooldownRef.current) return;

      // When the user scrolls all the way back to the top, re-engage
      // with the video at the LAST frame so it can rewind
      if (window.scrollY <= 2) {
        virtualScrollRef.current = getScrollTravel(); // last frame
        isHijackingRef.current = true;
        cooldownRef.current = true;
        lockBody();
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderFrame();
        // Short cooldown so the lock settles before processing wheel events
        setTimeout(() => { cooldownRef.current = false; }, 100);
        return;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', handleResize);
      unlockBody();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [framesLoaded, renderFrame, lockBody, unlockBody, sizeCanvas]);

  // ---------- GSAP text entrance ----------
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".hero-element",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "power3.out", delay: 0.2 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100vh] bg-dark">
      <div
        ref={heroRef}
        className="relative w-full h-[100dvh] overflow-hidden flex flex-col justify-end pb-24 px-6 md:px-16"
      >
        {/* Full Screen 3D SCROLL ASSET / VIDEO CANVAS as Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-0 pointer-events-none"
        />

        {/* Loading Indicator — only shown until the first frame loads */}
        {framesLoaded < 1 && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-dark pointer-events-none transition-opacity duration-500">
            <p className="text-accent/50 font-data text-sm tracking-widest uppercase">
              Loading 3D Engine…
            </p>
          </div>
        )}

        {/* Gradient Overlay for Text Readability — only covers the bottom portion */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 z-[1] bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-70 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl w-full md:w-2/3 pointer-events-auto">
          <div className="mb-8">
            <h1 className="flex flex-col">
              <span className="hero-element font-sans font-bold text-background text-4xl md:text-6xl tracking-tight leading-none mb-2 drop-shadow-lg">
                Deep rest meets
              </span>
              <span className="hero-element font-drama italic text-accent text-[3.5rem] sm:text-6xl md:text-[8rem] leading-[0.8] pr-4 drop-shadow-2xl">
                extreme heat.
              </span>
            </h1>
          </div>

          <p className="hero-element text-background/90 font-sans text-lg md:text-xl max-w-lg mb-10 leading-relaxed drop-shadow-md">
            Your neighbourhood sanctuary. A spacious, high-heat Finnish sauna and dual icy plunges in the heart of South London.
          </p>

          <div className="hero-element">
            <a
              href="#memberships"
              className="inline-block btn-hover-slide bg-accent text-background px-8 py-4 rounded-[2rem] font-sans font-semibold text-lg overflow-hidden transition-transform hover:scale-[1.03] active:scale-[0.97]"
            >
              <span>Book a Session</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
