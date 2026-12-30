"use client";

import { useEffect, useRef } from "react";

type Options = {
  /** cruising speed in px per second */
  speed: number;
  /** speed while the pointer rests over the row */
  hoverSpeed: number;
  /** called every frame after the track moved: pos is the scroll offset in px */
  onFrame?: (pos: number) => void;
  /** how many copies of the items the track holds (enough to cover the widest screen twice) */
  copies?: number;
};

/* An endless row that drifts on its own and can be dragged, flicked, swiped or wheeled.
   The track holds several copies of its items and is moved with translate3d only,
   so the browser never re-lays out the page while it runs. */
export function useLoopScroller({ speed, hoverSpeed, onFrame, copies = 3 }: Options) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const frame = useRef(onFrame);
  useEffect(() => { frame.current = onFrame; });

  const s = useRef({
    pos: 0, // rendered offset
    target: 0, // where a drag wants the track to be
    vel: 0, // px/s of the automatic drift
    flick: 0, // px/s left over from a throw, decays
    loop: 0, // width of one copy of the items
    hover: false,
    dragging: false,
    pressed: false,
    moved: false,
    startX: 0,
    startPos: 0,
    samples: [] as { x: number; t: number }[],
    pointerId: -1,
  });

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const st = s.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measure = () => {
      const old = st.loop;
      st.loop = tr.scrollWidth / copies;
      if (!old) {
        st.pos = st.target = st.loop;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(tr);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (st.dragging) {
        // follow the finger closely but never jump
        st.pos += (st.target - st.pos) * Math.min(1, dt * 22);
      } else {
        const cruise = reduce ? 0 : st.hover ? hoverSpeed : speed;
        st.vel += (cruise - st.vel) * Math.min(1, dt * 2.5);
        st.pos += (st.vel + st.flick) * dt;
        st.flick *= Math.pow(0.04, dt); // smooth exponential slow down
        if (Math.abs(st.flick) < 4) st.flick = 0;
        st.target = st.pos;
      }

      // keep the offset inside the middle copy so the loop never shows a seam
      const L = st.loop;
      if (L > 0) {
        if (st.pos >= L * 2) { st.pos -= L; st.target -= L; st.startPos -= L; }
        else if (st.pos < L) { st.pos += L; st.target += L; st.startPos += L; }
      }

      tr.style.transform = `translate3d(${-st.pos}px,0,0)`;
      frame.current?.(st.pos);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [speed, hoverSpeed, copies]);

  const handlers = {
    onPointerEnter: () => { s.current.hover = true; },
    onPointerLeave: () => { s.current.hover = false; },
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) return;
      const st = s.current;
      st.pressed = true;
      st.moved = false;
      st.startX = e.clientX;
      st.startPos = st.pos;
      st.target = st.pos;
      st.flick = 0;
      st.pointerId = e.pointerId;
      st.samples = [{ x: e.clientX, t: performance.now() }];
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      const st = s.current;
      if (!st.pressed) return;
      const dx = e.clientX - st.startX;
      if (!st.dragging && Math.abs(dx) > 6) {
        st.dragging = true;
        st.moved = true;
        // capture only once it is a real drag, so plain clicks still reach links
        e.currentTarget.setPointerCapture?.(e.pointerId);
      }
      if (!st.dragging) return;
      st.target = st.startPos - dx;
      const now = performance.now();
      st.samples.push({ x: e.clientX, t: now });
      while (st.samples.length > 2 && now - st.samples[0].t > 100) st.samples.shift();
    },
    onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => {
      const st = s.current;
      if (st.dragging) {
        const a = st.samples[0];
        const b = st.samples[st.samples.length - 1];
        const dt = Math.max(16, b.t - a.t);
        st.flick = Math.max(-2600, Math.min(2600, ((a.x - b.x) / dt) * 1000));
        st.vel = 0;
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      }
      st.pressed = false;
      st.dragging = false;
    },
    onPointerCancel: () => {
      const st = s.current;
      st.pressed = false;
      st.dragging = false;
    },
    onClickCapture: (e: React.MouseEvent) => {
      if (s.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        s.current.moved = false;
      }
    },
    onDragStart: (e: React.DragEvent) => e.preventDefault(),
    onWheel: (e: React.WheelEvent) => {
      // sideways trackpad swipes move the row; normal vertical wheel keeps scrolling the page
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) s.current.flick += e.deltaX * 12;
    },
  };

  const nudge = (dir: 1 | -1, amount = 900) => { s.current.flick += dir * amount; };

  return { viewport, track, handlers, nudge };
}
