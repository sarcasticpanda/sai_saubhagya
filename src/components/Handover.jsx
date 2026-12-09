import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import { handover, waMessages } from '../content';
import { wa } from '../lib/links';

const SCENE_W = 900;
const SCENE_H = 490;
const FRAME_COUNT = 70;
const REPLAY_SECONDS = 3.2;

const frameUrl = (number, compact = false) =>
  `/handover-trimmed/${compact ? 'mobile/' : ''}frame_${String(number).padStart(3, '0')}.webp`;

export default function Handover() {
  const root = useRef(null);
  const scene = useRef(null);
  const canvas = useRef(null);
  const poster = useRef(null);
  const replay = useRef(null);

  useEffect(() => {
    const context = canvas.current?.getContext('2d', { alpha: true });
    if (!context) return undefined;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 639px)').matches;
    let disposed = false;
    let loadPromise;
    let allAttempted = false;
    let lastFrame = 0;
    const images = Array(FRAME_COUNT).fill(null);
    let loadingController;
    let replayTween;
    let scrollTrigger;

    const drawFrame = (requestedFrame) => {
      // A slow connection should still show the closest decoded pose. The
      // first and final poses load first, so scrolling past always completes.
      let frame = requestedFrame;
      if (!images[frame - 1]) {
        let distance = FRAME_COUNT;
        images.forEach((candidate, index) => {
          if (candidate && Math.abs(index + 1 - requestedFrame) < distance) {
            frame = index + 1;
            distance = Math.abs(frame - requestedFrame);
          }
        });
      }
      const image = images[frame - 1];
      if (!image?.width) return;
      if (frame !== lastFrame) {
        context.clearRect(0, 0, SCENE_W, SCENE_H);
        context.drawImage(image, 0, 0, SCENE_W, SCENE_H);
        lastFrame = frame;
        canvas.current.dataset.frame = String(frame);
      }
      canvas.current.style.opacity = '1';
      poster.current.style.opacity = '0';
    };

    const frameForProgress = (progress) =>
      1 + Math.round(Math.max(0, Math.min(1, progress)) * (FRAME_COUNT - 1));

    const stopReplay = () => {
      replayTween?.kill();
      replayTween = null;
    };

    const syncToScroll = () => {
      if (disposed || motion.matches) return;
      drawFrame(frameForProgress(scrollTrigger?.progress ?? 0));
    };

    // Use the whole section for progress so the final pose arrives before the
    // section leaves view. Native scrolling remains free in both directions.
    scrollTrigger = ScrollTrigger.create({
      trigger: root.current,
      start: 'top 82%',
      end: 'bottom 22%',
      onUpdate: () => {
        stopReplay();
        syncToScroll();
      },
    });

    const load = () => {
      if (loadPromise || motion.matches) return loadPromise ?? Promise.resolve();
      const controller = new AbortController();
      loadingController = controller;
      const priority = [1, FRAME_COUNT, 35, 18, 52];
      const order = [...priority, ...Array.from({ length: FRAME_COUNT }, (_, index) => index + 1).filter((number) => !priority.includes(number))];
      let cursor = 0;
      const worker = async () => {
        while (cursor < order.length && !controller.signal.aborted) {
          const number = order[cursor++];
          try {
            const response = await fetch(frameUrl(number, compact), { signal: controller.signal });
            if (!response.ok) continue;
            const image = await createImageBitmap(await response.blob());
            if (disposed || controller.signal.aborted) image.close();
            else {
              images[number - 1] = image;
              syncToScroll();
            }
          } catch { /* Keep the nearest available frame if one request fails. */ }
        }
      };
      loadPromise = Promise.all(Array.from({ length: 8 }, worker)).then(() => {
        if (!disposed && !controller.signal.aborted) {
          allAttempted = true;
          syncToScroll();
        }
      });
      return loadPromise;
    };

    replay.current = () => {
      if (motion.matches) return;
      if (!allAttempted) {
        load().then(() => { if (!disposed && !motion.matches) replay.current?.(); });
        return;
      }
      stopReplay();
      const cursor = { frame: 1 };
      drawFrame(1);
      replayTween = gsap.to(cursor, {
        frame: FRAME_COUNT,
        duration: REPLAY_SECONDS,
        ease: 'none',
        onUpdate: () => drawFrame(Math.round(cursor.frame)),
        onComplete: () => { replayTween = null; },
      });
    };

    const onMotionChange = () => {
      if (motion.matches) {
        stopReplay();
        canvas.current.style.opacity = '0';
        poster.current.style.opacity = '1';
      } else if (allAttempted) {
        syncToScroll();
      } else {
        load();
      }
    };

    const preloadObserver = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { load(); preloadObserver.disconnect(); } },
      { rootMargin: '1600px 0px' }
    );
    const onVisibility = () => { if (document.hidden) stopReplay(); };

    preloadObserver.observe(root.current);
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotionChange);

    return () => {
      disposed = true;
      stopReplay();
      scrollTrigger.kill();
      loadingController?.abort();
      images.forEach((image) => image?.close());
      replay.current = null;
      preloadObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <section id="handover" ref={root} className="handover-section relative overflow-hidden bg-paper2">
      <div className="wrap grid w-full grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-[0.94fr_1.06fr]">
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="eyebrow">{handover.kicker}</p>
          <h2 className="mt-3 display text-[11vw] leading-[0.92] text-ink sm:text-[7vw] lg:text-[3.2vw]">
            <span className="block">{handover.from}</span>
            <span className="block italic text-marigold">{handover.to}</span>
          </h2>
        </div>

        <div
          ref={scene}
          className="ho-scene relative mx-auto w-full max-w-[570px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          style={{ aspectRatio: `${SCENE_W} / ${SCENE_H}` }}
          role="img"
          aria-label="One illustrated hand passes a green tiffin by its handle to another hand"
        >
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={frameUrl(35)} />
            <source media="(max-width: 639px)" srcSet={frameUrl(1, true)} />
            <img
              ref={poster}
              src={frameUrl(1)}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-150"
            />
          </picture>
          <canvas
            ref={canvas}
            width={SCENE_W}
            height={SCENE_H}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </div>

        <button
          type="button"
          onClick={() => replay.current?.()}
          className="handover-replay -mt-5 inline-flex items-center gap-2 justify-self-start py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-marigold motion-reduce:hidden lg:col-start-2 lg:row-start-3 lg:mt-0 lg:justify-self-end"
        >
          {handover.replay}
        </button>

        <ol className="lg:col-start-1 lg:row-start-2 lg:self-start">
          {handover.steps.map((step, index) => (
            <li key={step.title} className="flex gap-5 border-t border-line py-2.5 last:border-b">
              <span className="mt-1 font-sans text-[11px] tabular-nums tracking-[0.2em] text-brass">0{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                <p className="mt-1 max-w-sm text-[14px] leading-relaxed text-ink2">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <a href={wa(waMessages.tiffin)} target="_blank" rel="noreferrer" className="btn btn-fill hidden justify-self-start lg:col-start-1 lg:row-start-3 lg:inline-flex">
          {handover.cta}
        </a>
      </div>
    </section>
  );
}
