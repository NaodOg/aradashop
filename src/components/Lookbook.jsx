import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const LOOKS = [
  { name: 'Core Drop', bg: '#0b2545', pieces: [
    { n: 'Arada Core Tee', p: 1200, t: 'tee', c: '#e7e2d6', img: 'https://images.pexels.com/photos/33650433/pexels-photo-33650433.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Utility Tote', p: 850, t: 'tote', c: '#d8c89a', img: 'https://images.pexels.com/photos/1214212/pexels-photo-1214212.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Signature Cap', p: 700, t: 'cap', c: '#FAE500', img: 'https://images.pexels.com/photos/6620972/pexels-photo-6620972.jpeg?auto=compress&cs=tinysrgb&w=900' },
  ]},
  { name: 'Street Uniform', bg: '#001f40', pieces: [
    { n: 'Kinetic Hoodie', p: 2500, t: 'hoodie', c: '#cfd8e3', img: 'https://images.pexels.com/photos/33650426/pexels-photo-33650426.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Arada Core Tee', p: 1200, t: 'tee', c: '#f1efe8', img: 'https://images.pexels.com/photos/33650424/pexels-photo-33650424.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Utility Tote', p: 850, t: 'tote', c: '#efe3b0', img: 'https://images.pexels.com/photos/1214212/pexels-photo-1214212.jpeg?auto=compress&cs=tinysrgb&w=900' },
  ]},
  { name: 'Print Studio', bg: '#0a1f35', pieces: [
    { n: 'Sweater', p: 2400, t: 'sweater', c: '#FAE500', img: 'https://images.pexels.com/photos/40241484/pexels-photo-40241484.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Arada Core Tee', p: 1200, t: 'tee', c: '#e8e4d8', img: 'https://images.pexels.com/photos/33650433/pexels-photo-33650433.jpeg?auto=compress&cs=tinysrgb&w=900' },
    { n: 'Signature Cap', p: 700, t: 'cap', c: '#1a2433', img: 'https://images.pexels.com/photos/25809234/pexels-photo-25809234.jpeg?auto=compress&cs=tinysrgb&w=900' },
  ]},
];

const fmt = (n) => `ETB ${Number(n).toLocaleString('en-US')}`;
const mod = (a, n) => ((a % n) + n) % n;

export default function Lookbook() {
  const navigate = useNavigate();
  const { addItems } = useCart();
  const stageRef = useRef(null);
  const railRef = useRef(null);
  const trackRef = useRef(null);
  const [bag, setBag] = useState([]);
  const [idx, setIdx] = useState(0);
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const dragRef = useRef({ on: false, moved: 0, x: 0, start: 0 });
  const railDragRef = useRef({ on: false, moved: 0, x: 0, start: 0 });

  const N = LOOKS.length;
  const flat = useMemo(() => LOOKS.flatMap((L, li) => L.pieces.map((pc, pi) => ({ ...pc, li, pi }))), []);
  const copies = 3;
  const railItems = useMemo(() => Array.from({ length: copies }, () => flat).flat(), [flat]);

  const add = (list) => {
    setBag((b) => [...b, ...list]);
    list.forEach((pc) => addItems({ _id: `lookbook:${pc.n}`, name: pc.n, slug: pc.n.toLowerCase().replace(/[^a-z0-9]+/g, '-'), image: pc.img, price: pc.p }, [{ size: 'ONE', quantity: 1 }]));
  };
  const total = bag.reduce((s, x) => s + x.p, 0);

  useEffect(() => {
    const stage = stageRef.current;
    const rail = railRef.current;
    const track = trackRef.current;
    if (!stage || !rail || !track) return;
    let raf = 0;
    const cards = Array.from(stage.querySelectorAll('[data-card]'));
    const pieces = Array.from(track.querySelectorAll('[data-piece]'));
    const stride = 170;
    const perLook = LOOKS[0].pieces.length;
    const W = flat.length * stride;
    const render = () => {
      posRef.current += (targetRef.current - posRef.current) * 0.12;
      if (Math.abs(targetRef.current - posRef.current) < 0.001) posRef.current = targetRef.current;
      const pos = posRef.current;
      const spread = Math.min(stage.clientWidth * 0.075, 78);
      cards.forEach((el, i) => {
        const s = mod(i - pos + 1, N) - 1;
        let tx, sc, blur, op, bri;
        if (s >= 0) { tx = s * spread; sc = Math.max(1 - s * 0.13, .42); blur = s * 2.2; op = Math.max(1 - s * 0.16, .22) * Math.min(1, N - 1 - s); bri = 1 - s * 0.08; }
        else { tx = s * stage.clientWidth * 0.42; sc = 1 + s * 0.06; blur = -s * 5; op = 1 + s * 1.05; bri = 1; }
        el.style.transform = `translate3d(${tx}px,${-Math.max(s,0) * 10}px,${-Math.max(s,0) * 50}px) scale(${sc})`;
        el.style.filter = `blur(${blur.toFixed(2)}px) brightness(${bri.toFixed(2)})`;
        el.style.opacity = Math.max(op, 0).toFixed(3);
        el.style.zIndex = String(100 - Math.round((s + 1) * 10));
        el.style.pointerEvents = op < 0.05 ? 'none' : '';
      });
      const shift = mod(pos * perLook * stride, W);
      const pad = Math.min(rail.clientWidth * 0.05, 40);
      track.style.transform = `translate3d(${pad - W - shift}px,0,0)`;
      const active = mod(Math.round(pos), N);
      pieces.forEach((it) => it.classList.toggle('is-on', Number(it.dataset.look) === active));
      setIdx((prev) => (prev === active ? prev : active));
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [N, flat.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onDown = (e) => { dragRef.current = { on: true, moved: 0, x: e.clientX, start: targetRef.current }; stage.setPointerCapture?.(e.pointerId); };
    const onMove = (e) => { const d = dragRef.current; if (!d.on) return; const dx = e.clientX - d.x; d.moved = Math.max(d.moved, Math.abs(dx)); targetRef.current = d.start - dx / 260; };
    const onUp = () => { const d = dragRef.current; if (!d.on) return; d.on = false; if (d.moved < 6) return; targetRef.current = Math.round(targetRef.current); };
    stage.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    return () => { stage.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, []);

  useEffect(() => {
    const rail = railRef.current; if (!rail) return;
    const onDown = (e) => { railDragRef.current = { on: true, moved: 0, x: e.clientX, start: targetRef.current }; };
    const onMove = (e) => { const d = railDragRef.current; if (!d.on) return; const dx = e.clientX - d.x; d.moved = Math.max(d.moved, Math.abs(dx)); targetRef.current = d.start - dx / 340; };
    const onUp = () => { const d = railDragRef.current; if (!d.on) return; d.on = false; if (d.moved < 6) return; targetRef.current = Math.round(targetRef.current); };
    rail.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp);
    return () => { rail.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, []);

  const active = LOOKS[idx];
  const go = (dir) => { targetRef.current = Math.round(targetRef.current) + dir; };

  return (
    <section className="relative overflow-hidden border border-white/10 bg-[#00142D] mb-12">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_35%_35%,rgba(250,229,0,0.10)_0%,transparent_70%)]"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#000d1e] to-transparent"></div>
      </div>
      <div className="relative p-5 md:p-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">The Arada Lookbook</span>
          <h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-white leading-[0.95]">Walk the looks.<br/><span className="text-transparent text-outline-yellow">Build the drop.</span></h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8e9099]">{bag.length} item{bag.length === 1 ? '' : 's'} added</p>
            <p className="font-headline text-lg font-black text-[#FAE500]">{fmt(total)}</p>
          </div>
          <button onClick={() => navigate('/cart')} className="bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.15em] px-5 py-3 text-[11px] hover:bg-white transition-colors">Go to Cart</button>
        </div>
      </div>

      <div ref={stageRef} className="relative h-[340px] sm:h-[420px] md:h-[500px] cursor-grab active:cursor-grabbing select-none touch-pan-y" style={{ perspective: '1200px' }}>
        {LOOKS.map((L, i) => {
          const hero = L.pieces[0];
          return (
            <article key={L.name} data-card onClick={() => { if (dragRef.current.moved < 8) { const d = mod(i - Math.round(targetRef.current), N); targetRef.current = Math.round(targetRef.current) + (d > N/2 ? d - N : d); } }}
              className="absolute top-6 left-1/2 w-[min(68vw,300px)] aspect-[4/5] -translate-x-[58%] rounded-sm overflow-hidden border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] will-change-transform"
              style={{ background: `linear-gradient(160deg, ${L.bg}, #000d1e)` }}>
              <img src={hero.img} alt={hero.n} className="absolute inset-0 w-full h-full object-cover opacity-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001B3D] via-[#001B3D]/10 to-transparent"></div>
              <div className="absolute left-4 right-4 bottom-4 flex justify-between items-end gap-3">
                <div><p className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#FAE500] mb-1">Look {i + 1}</p><h3 className="font-headline text-lg md:text-xl font-black uppercase tracking-tighter text-white leading-none">{L.name}</h3></div>
                <span className="font-mono text-[10px] text-[#C6C6C7] uppercase tracking-widest">{L.pieces.length} pieces</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="relative px-5 md:px-8 py-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FAE500] mb-1">Selected look</p>
          <h3 className="font-headline text-2xl font-black uppercase tracking-tighter text-white">{active.name}</h3>
          <p className="font-mono text-xs text-[#8e9099] mt-1">{active.pieces.map(p => p.n).join(' / ')}</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => go(-1)} aria-label="Previous look" className="w-11 h-11 border border-white/20 text-white hover:border-[#FAE500] hover:text-[#FAE500] transition-colors"><span className="material-symbols-outlined">west</span></button>
          <button onClick={() => go(1)} aria-label="Next look" className="w-11 h-11 border border-white/20 text-white hover:border-[#FAE500] hover:text-[#FAE500] transition-colors"><span className="material-symbols-outlined">east</span></button>
          <button onClick={() => add(active.pieces)} className="h-11 px-5 bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.15em] text-[11px] hover:bg-white transition-colors">Add Full Look</button>
        </div>
      </div>

      <div ref={railRef} className="relative overflow-hidden border-t border-white/10 py-4 cursor-grab active:cursor-grabbing select-none touch-pan-y" style={{ WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)', maskImage: 'linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)' }}>
        <div ref={trackRef} className="flex gap-3 w-max will-change-transform px-4">
          {railItems.map((pc, i) => (
            <button key={`${pc.li}-${pc.pi}-${i}`} data-look={pc.li} type="button" onClick={() => { if (railDragRef.current.moved < 8) add([pc]); }} className="rail-piece w-[150px] shrink-0 text-left border border-white/10 bg-white/[0.03] p-3 opacity-45 hover:opacity-100 hover:border-[#FAE500]/30 transition-all [&.is-on]:opacity-100 [&.is-on]:bg-white/[0.07] [&.is-on]:border-[#FAE500]/25">
              <div className="aspect-[4/3] bg-[#000d1e] border border-white/5 overflow-hidden mb-3">
                <img src={pc.img} alt={pc.n} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <p className="font-headline text-[11px] font-bold uppercase tracking-tight text-white leading-tight line-clamp-2 min-h-[2.2em]">{pc.n}</p>
              <div className="mt-2 flex items-center justify-between gap-2"><span className="font-mono text-[10px] text-[#FAE500]">{fmt(pc.p)}</span><span className="w-6 h-6 border border-white/20 text-white grid place-items-center text-sm">+</span></div>
            </button>
          ))}
        </div>
      </div>
      <p className="px-5 md:px-8 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8e9099] border-t border-white/5">Drag the runway or rail - click a piece to add it</p>
    </section>
  );
}
