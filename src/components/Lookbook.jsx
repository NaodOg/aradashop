import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const fmt = (n) => `ETB ${Number(n).toLocaleString('en-US')}`;
const mod = (a, n) => ((a % n) + n) % n;
const isApparel = (c) => ['tshirt', 'sweater', 'hoodie'].includes(c);
const defaultSize = (p) => (isApparel(p.category) ? 'M' : 'ONE');
const BG = ['#0b2545', '#001f40', '#0a1f35', '#102a3d'];

export default function Lookbook({ products = [] }) {
  const navigate = useNavigate();
  const { addItems } = useCart();
  const stageRef = useRef(null);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const [added, setAdded] = useState(0);
  const [bagTotal, setBagTotal] = useState(0);
  const [idx, setIdx] = useState(0);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const activeRef = useRef(0);
  const dragRef = useRef({ on: false, moved: 0, x: 0, start: 0, id: null });
  const railDragRef = useRef({ on: false, moved: 0, x: 0, start: 0, id: null });

  const looks = useMemo(() => {
    const src = (products || []).filter((p) => p && p.is_available !== false);
    if (src.length < 2) return [];
    const names = ['Core Drop', 'Street Uniform', 'Print Studio', 'Addis Edit', 'Night Market', 'Studio Drop'];
    const chunkSize = src.length >= 8 ? 2 : 1;
    const out = [];
    for (let i = 0; i < src.length; i += chunkSize) {
      const pieces = src.slice(i, i + chunkSize);
      if (!pieces.length) break;
      out.push({ name: names[out.length] || `Look ${out.length + 1}`, bg: BG[out.length % BG.length], pieces });
    }
    return out.slice(0, 6);
  }, [products]);

  const N = looks.length;
  const flat = useMemo(() => looks.flatMap((L, li) => L.pieces.map((pc, pi) => ({ ...pc, li, pi }))), [looks]);
  const railItems = useMemo(() => (flat.length ? Array.from({ length: 3 }, () => flat).flat() : []), [flat]);

  const add = (list) => {
    list.forEach((p) => addItems(p, [{ size: defaultSize(p), quantity: 1 }]));
    setAdded((n) => n + list.length);
    setBagTotal((t) => t + list.reduce((s, x) => s + Number(x.price || 0), 0));
  };

  useEffect(() => {
    if (!N) return;
    const stage = stageRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    if (!stage || !rail || !track) return;
    let raf = 0;
    const cards = Array.from(stage.querySelectorAll('[data-card]'));
    const pieces = Array.from(track.querySelectorAll('[data-piece]'));
    const stride = 170;
    const perLook = Math.max(looks[0]?.pieces.length || 1, 1);
    const W = Math.max(flat.length * stride, 1);
    const render = () => {
      posRef.current += (targetRef.current - posRef.current) * 0.14;
      if (Math.abs(targetRef.current - posRef.current) < 0.001) posRef.current = targetRef.current;
      const pos = posRef.current;
      const spread = Math.min(stage.clientWidth * 0.11, 140);
      cards.forEach((el, i) => {
        const raw = i - pos;
        let s = mod(raw + N, N);
        if (s > N - 0.5) s -= N; // [-0.5 .. N-0.5], so active is near 0 and "next" is +1 (stacked behind)
        let tx, ty, sc, blur, op, bri, z;
        if (s >= -0.55 && s < 0) {
          // leaving to the left
          const p = -s;
          tx = -p * stage.clientWidth * 0.55; ty = p * 18; sc = 1 - p * 0.05; blur = p * 5; op = 1 - p * 1.1; bri = 1 - p * 0.15; z = 120;
        } else {
          // stacked behind to the right
          const d = Math.max(0, s);
          tx = d * spread; ty = -d * 8; sc = Math.max(1 - d * 0.075, 0.62);
          blur = d === 0 ? 0 : 1.2 + d * 1.8;
          op = d <= 4 ? Math.max(1 - d * 0.14, 0.28) : 0;
          bri = Math.max(1 - d * 0.1, 0.55); z = 100 - Math.round(d * 10);
        }
        el.style.transform = `translate3d(${tx}px,${ty}px,${-Math.max(s,0) * 70}px) scale(${sc})`;
        el.style.filter = `blur(${blur.toFixed(2)}px) brightness(${bri.toFixed(2)}) saturate(${(0.85 + bri * 0.15).toFixed(2)})`;
        el.style.opacity = Math.max(op, 0).toFixed(3);
        el.style.zIndex = String(z);
        el.style.pointerEvents = Math.max(op, 0) < 0.08 ? 'none' : '';
      });
      const shift = mod(pos * perLook * stride, W);
      const pad = Math.min(rail.clientWidth * 0.05, 40);
      track.style.transform = `translate3d(${pad - W - shift}px,0,0)`;
      const active = mod(Math.round(pos), N);
      if (activeRef.current !== active) { activeRef.current = active; setIdx(active); }
      pieces.forEach((it) => it.classList.toggle('is-on', Number(it.dataset.look) === active));
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [N, flat.length, looks]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !N) return;
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragRef.current = { on: true, moved: 0, x: e.clientX, start: targetRef.current, id: e.pointerId };
      stage.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      const d = dragRef.current; if (!d.on) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 4) d.moved = Math.max(d.moved, Math.abs(dx));
      if (d.moved > 4) targetRef.current = d.start - dx / 260;
    };
    const onUp = () => {
      const d = dragRef.current; if (!d.on) return;
      targetRef.current = Math.round(targetRef.current);
      d.on = false;
    };
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    return () => {
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
    };
  }, [N]);

  useEffect(() => {
    const rail = railRef.current; if (!rail || !N) return;
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      railDragRef.current = { on: true, moved: 0, x: e.clientX, start: targetRef.current, id: e.pointerId };
      rail.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      const d = railDragRef.current; if (!d.on) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 4) d.moved = Math.max(d.moved, Math.abs(dx));
      if (d.moved > 4) targetRef.current = d.start - dx / 320;
    };
    const onUp = () => {
      const d = railDragRef.current; if (!d.on) return;
      targetRef.current = Math.round(targetRef.current);
      d.on = false;
    };
    rail.addEventListener('pointerdown', onDown);
    rail.addEventListener('pointermove', onMove);
    rail.addEventListener('pointerup', onUp);
    rail.addEventListener('pointercancel', onUp);
    return () => {
      rail.removeEventListener('pointerdown', onDown);
      rail.removeEventListener('pointermove', onMove);
      rail.removeEventListener('pointerup', onUp);
      rail.removeEventListener('pointercancel', onUp);
    };
  }, [N]);

  useEffect(() => {
    const stage = stageRef.current;
    const rail = railRef.current;
    if (!stage || !rail || !N) return;
    const onWheel = (e) => {
      const dx = Math.abs(e.deltaX);
      const dy = Math.abs(e.deltaY);
      if (dx < 8 && dy < 8) return;
      if (dx > dy * 0.8 || e.shiftKey) {
        e.preventDefault();
        const delta = dx > dy * 0.8 ? e.deltaX : e.deltaY;
        targetRef.current += delta * 0.012;
        clearTimeout(onWheel._t);
        onWheel._t = setTimeout(() => { targetRef.current = Math.round(targetRef.current); }, 90);
      }
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    rail.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      rail.removeEventListener('wheel', onWheel);
      clearTimeout(onWheel._t);
    };
  }, [N]);

  if (!N) return null;
  const active = looks[idx] || looks[0];
  const go = (dir) => { targetRef.current = Math.round(targetRef.current) + dir; };

  return (
    <section className="relative overflow-hidden mb-6 md:mb-12">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_35%_35%,rgba(250,229,0,0.10)_0%,transparent_70%)]"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#000d1e] to-transparent"></div>
      </div>
      <div className="relative px-4 sm:px-8 md:px-10 pt-4 md:pt-8 flex flex-wrap justify-between items-end gap-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-2 md:mb-3 block">The Arada Lookbook</span>
          <h2 className="font-headline text-[26px] sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-[0.95] max-w-[14ch]">Walk the looks.<br/><span className="text-transparent text-outline-yellow">Build the drop.</span></h2>
        </div>
        <div className="flex items-center gap-3 text-[#8e9099] ml-auto">
          <span className="font-mono text-[13px] sm:text-sm whitespace-nowrap"><b className="text-[#e2e2e2] font-semibold">{added} item{added === 1 ? '' : 's'}</b> <span className="mx-1">·</span> <span>{fmt(bagTotal)}</span></span>
          <button onClick={() => navigate('/cart')} className="bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.12em] px-4 sm:px-5 py-2.5 text-[11px] hover:bg-white transition-colors rounded-full">Cart</button>
        </div>
      </div>

      <div ref={stageRef} className="relative h-[40svh] min-h-[280px] max-h-[390px] sm:h-[clamp(340px,52vw,520px)] sm:min-h-0 sm:max-h-none mt-1 cursor-grab active:cursor-grabbing select-none touch-pan-y" style={{ perspective: '1200px' }}>
        {looks.map((L, i) => {
          const hero = L.pieces[0];
          return (
            <article key={L.name + i} data-card onClick={() => { if (dragRef.current.moved < 8) { const current = Math.round(targetRef.current); if (mod(i, N) === mod(current, N)) { navigate(`/product/${hero._id}`); } else { const d = mod(i - current, N); targetRef.current = current + (d > N/2 ? d - N : d); } } }}
              className="absolute top-[10px] sm:top-[18px] h-[calc(100%-16px)] sm:h-auto w-auto sm:w-[min(74vw,320px)] aspect-[4/5] rounded-[18px] overflow-hidden border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] will-change-transform left-[10%] sm:left-[calc(50%-min(74vw,320px)/2-clamp(28px,9vw,150px))]"
              style={{ background: `linear-gradient(160deg, ${L.bg}, #000d1e)`, transformOrigin: '50% 100%' }}>
              {hero.image && <img src={hero.image} alt={hero.name} className="absolute inset-0 w-full h-full object-cover opacity-80" draggable="false" />}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001B3D] via-[#001B3D]/10 to-transparent"></div>
              <div className="absolute left-4 right-4 bottom-[14px] flex justify-between items-baseline gap-3">
                <div><p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#FAE500] mb-1">Look {i + 1}</p><h3 className="font-headline text-[18px] md:text-xl font-black uppercase tracking-tighter text-white leading-none">{L.name}</h3></div>
                <span className="font-mono text-[12px] text-[#FAE500]">{fmt(L.pieces[0]?.price || 0)}</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="relative px-4 sm:px-8 md:px-10 pt-3 flex flex-wrap gap-x-5 gap-y-3 items-center justify-between">
        <div className="min-w-0">
          <h3 className="font-headline text-[18px] sm:text-[24px] font-medium uppercase tracking-tight text-white">{active.name}</h3>
          <p className="font-body text-[13px] sm:text-sm text-[#8e9099] mt-1 line-clamp-1">{active.pieces.map(p => p.name).join(' / ')}</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button onClick={() => go(-1)} aria-label="Previous look" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/30 text-white hover:border-[#FAE500] hover:text-[#FAE500] transition-colors grid place-items-center"><span className="material-symbols-outlined text-[20px]">west</span></button>
          <button onClick={() => go(1)} aria-label="Next look" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/30 text-white hover:border-[#FAE500] hover:text-[#FAE500] transition-colors grid place-items-center"><span className="material-symbols-outlined text-[20px]">east</span></button>
          <button onClick={() => add(active.pieces)} className="h-10 sm:h-11 px-4 sm:px-5 bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.08em] text-[12px] sm:text-[13px] hover:bg-white transition-colors rounded-full">Add Full Look</button>
        </div>
      </div>

      <div ref={railRef} className="relative overflow-hidden mt-3 sm:mt-6 cursor-grab active:cursor-grabbing select-none touch-pan-y" style={{ WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)', maskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)' }}>
        <div ref={trackRef} className="flex gap-2.5 sm:gap-3 w-max will-change-transform px-4">
          {railItems.map((pc, i) => {
            const look = looks[pc.li];
            return (
            <button key={`${look?.name || pc.li}-${pc._id}-${i}`} data-look={pc.li} type="button" className="rail-piece w-[132px] sm:w-[160px] shrink-0 text-left rounded-[14px] bg-white/[0.05] p-2.5 sm:p-3 opacity-45 hover:opacity-100 transition-all [&.is-on]:opacity-100 [&.is-on]:bg-white/[0.11]">
              <div className="aspect-[4/4.6] sm:aspect-[4/5] bg-[#000d1e] rounded-[10px] overflow-hidden mb-2">
                {pc.image ? <img src={pc.image} alt={pc.name} className="w-full h-full object-cover" loading="lazy" draggable="false" /> : <div className="w-full h-full flex items-center justify-center text-[#FAE500]/30 font-headline text-xs">ARADA</div>}
              </div>
              <p className="font-body text-[12px] sm:text-[13px] text-white leading-tight line-clamp-1">{pc.name}</p>
              <div className="mt-1 flex items-center justify-between gap-2"><span className="font-mono text-[11px] sm:text-[12px] text-[#8e9099]">{fmt(pc.price)}</span><span className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] rounded-full border border-white/40 text-white grid place-items-center text-[14px] leading-none">+</span></div>
            </button>
          );})}
        </div>
      </div>
      <p className="px-4 sm:px-8 md:px-10 pt-2 pb-1 font-body text-[12px] sm:text-[13px] text-[#8e9099]">Drag the runway or the rail. Tap a piece to add it.</p>
    </section>
  );
}
