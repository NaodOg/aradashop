import React from 'react';
import { Link } from 'react-router-dom';

function Reveal({ as: Tag = 'div', className = '', children, delay = 0, ...props }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.classList.add('is-visible'); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-visible'); obs.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...props}>{children}</Tag>;
}

const services = [
  {
    id: 'corporate-merchandise', icon: 'inventory_2', num: '01', title: 'Corporate Merchandise',
    lead: 'Branded items your team and clients actually use - consistent, quality, on time.',
    detail: 'We produce corporate merchandise packages that carry your brand beyond the office. From onboarding kits to campaign giveaways and client gifts, every item is selected, branded, and finished to feel intentional.',
    items: ['Branded gift sets', 'Onboarding kits', 'Event giveaways', 'Client appreciation packs', 'Campaign merchandise'],
    bestFor: ['Companies & startups', 'NGOs & institutions', 'Product launches', 'Conferences & events'],
    options: ['Logo placement guidance', 'Color-matched branding', 'Bulk packaging', 'Mixed item packages'],
    quoteNeeds: ['Item types and quantities', 'Logo/artwork files', 'Deadline and delivery location', 'Branding preference'],
  },
  {
    id: 'custom-apparel', icon: 'checkroom', num: '02', title: 'Custom Apparel & Uniforms',
    lead: 'T-shirts, hoodies, polos, and staff uniforms printed with your identity.',
    detail: 'From team uniforms to event apparel and branded hoodies, we handle apparel production with attention to fit, print clarity, and durability. We help you choose the right garment and print approach for the use case.',
    items: ['T-shirts', 'Hoodies & sweatshirts', 'Polos', 'Staff uniforms', 'Event/team apparel'],
    bestFor: ['Staff uniforms', 'Events & activations', 'Schools & teams', 'Brand drops'],
    options: ['DTG and heat-press printing', 'Size runs S-XXL', 'Front/back/sleeve placement', 'Sample/approval before full run'],
    quoteNeeds: ['Garment type and sizes', 'Quantity per size', 'Print placement', 'Artwork and deadline'],
  },
  {
    id: 'promo-products', icon: 'shopping_bag', num: '03', title: 'Tote Bags & Promo Products',
    lead: 'Totes, mugs, pens, notebooks, and promotional items for campaigns and events.',
    detail: 'Promotional products work when they are useful and well branded. We produce tote bags and selected promo items that people keep, giving your brand repeated visibility at events, shops, and daily routines.',
    items: ['Tote bags', 'Mugs & drinkware', 'Pens & notebooks', 'Branded accessories', 'Campaign promo items'],
    bestFor: ['Retail & pop-ups', 'Corporate campaigns', 'Community events', 'Brand awareness'],
    options: ['Single or multi-item orders', 'Custom branding placement', 'Bulk quantities', 'On-request product sourcing'],
    quoteNeeds: ['Product type', 'Quantity', 'Branding area/logo', 'Needed-by date'],
  },
  {
    id: 'banners-packaging', icon: 'campaign', num: '04', title: 'Banners, Stickers & Packaging',
    lead: 'Signage, event backdrops, stickers, labels, and packaging that get noticed.',
    detail: 'Your brand needs to show up clearly in physical spaces. We produce large-format prints and finishing materials that make events, shops, and packages look professional and ready for customers.',
    items: ['Banners & backdrops', 'Roll-ups & signage', 'Stickers & labels', 'Branded packaging', 'Event branding materials'],
    bestFor: ['Events & exhibitions', 'Shop signage', 'Product packaging', 'Launches & activations'],
    options: ['Custom sizes', 'Indoor/outdoor use guidance', 'Label/sticker runs', 'Packaging branding'],
    quoteNeeds: ['Size/dimensions', 'Quantity', 'Where it will be used', 'Artwork file'],
  },
];

const process = [
  { step: '01', title: 'Brief', text: 'Tell us what you need, who it is for, quantity, deadline, and where it will be used.' },
  { step: '02', title: 'Artwork Check', text: 'We review your files, placement, and sizing so the production is print-ready.' },
  { step: '03', title: 'Quote & Approval', text: 'You receive a clear quotation. For selected jobs, we confirm a sample or proof before full production.' },
  { step: '04', title: 'Production', text: 'We print and produce with consistent checks for color, alignment, and finishing.' },
  { step: '05', title: 'QC & Handoff', text: 'Items are inspected, packed, and prepared for pickup or delivery as agreed.' },
];

const faqs = [
  { q: 'What should I include in a quote request?', a: 'Share the product type, quantity, sizes (if apparel), artwork/logo, deadline, and any special notes like packaging, placement, or delivery location.' },
  { q: 'Can you handle bulk and small runs?', a: 'Yes. Some products are better suited for small runs, others for bulk. Minimums depend on the product and production method - we will advise the best option in your quote.' },
  { q: 'What artwork files work best?', a: 'High-resolution PNG, PDF, AI, or SVG files are ideal. If your file needs adjustment, we can review it before production.' },
  { q: 'Do you offer samples before full production?', a: 'For applicable orders, we can discuss a sample or approval step before the full run. This depends on the product, timeline, and scope.' },
  { q: 'How long does production take?', a: 'Turnaround depends on product type, quantity, and artwork readiness. Share your deadline in the quote request and we will confirm a realistic timeline.' },
];

export default function Services() {
  const [openFaq, setOpenFaq] = React.useState(0);
  return (
    <div className="min-h-screen bg-[#001b3d] text-[#e2e2e2] font-body pt-28 pb-20 page-fade selection:bg-[#FAE500] selection:text-[#001B3D]">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img src="/company.jpg" alt="" className="w-full h-full object-cover object-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001B3D] via-[#001B3D]/92 to-[#001B3D]/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#001b3d] via-transparent to-[#001b3d]/30"></div>
        </div>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24 relative">
          <nav className="font-mono text-xs text-[#8e9099] tracking-wide mb-8"><Link to="/" className="text-[#FAE500] hover:text-white transition-colors">Home</Link><span className="mx-2">/</span><span className="text-[#C6C6C7]">Services</span></nav>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-4 block">Production Capabilities</span>
              <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-white mb-6">Services Built<br /><span className="text-transparent text-outline-yellow">For Brands.</span></h1>
              <p className="font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-2xl">From corporate merchandise to event branding, Arada produces branded materials with precision, consistency, and care. We work with businesses, teams, and organizations in Addis Ababa to turn ideas into tangible, professional products.</p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-[#FAE500]/20 bg-[#FAE500]/[0.04] p-6 md:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#FAE500] mb-3">Need a quote?</p>
                <p className="font-headline text-2xl font-black uppercase tracking-tighter text-white mb-3">Tell us what you need produced.</p>
                <p className="font-body text-sm text-[#C6C6C7] leading-relaxed mb-6">Share your product, quantity, deadline, and artwork. We'll review it and get back with a clear quotation.</p>
                <Link to="/b2b" className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-7 py-4 text-[11px] hover:bg-white transition-colors">Request a Quotation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <Reveal className="mb-10 md:mb-14"><span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">What We Produce</span><h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Service Details</h2></Reveal>
        <div className="space-y-6 md:space-y-8">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 100} className="border border-white/10 bg-[#000d1e]/45 premium-card overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-5 p-7 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent">
                  <div className="flex items-start justify-between mb-6"><div className="w-12 h-12 border border-[#FAE500]/35 flex items-center justify-center"><span className="material-symbols-outlined text-[#FAE500]">{s.icon}</span></div><span className="font-mono text-[10px] text-white/25 uppercase tracking-[0.3em]">{s.num}</span></div>
                  <h3 className="font-headline text-2xl md:text-4xl font-black uppercase tracking-tighter text-white mb-3 leading-[0.95]">{s.title}</h3>
                  <p className="font-body text-sm md:text-base text-[#FAE500]/90 leading-relaxed mb-4">{s.lead}</p>
                  <p className="font-body text-sm text-[#C6C6C7] leading-relaxed">{s.detail}</p>
                </div>
                <div className="lg:col-span-7 p-7 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div><p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8e9099] mb-3">Typical Items</p><ul className="space-y-2">{s.items.map((it) => <li key={it} className="font-body text-sm text-[#C6C6C7] flex gap-2"><span className="text-[#FAE500] mt-[2px]">•</span><span>{it}</span></li>)}</ul></div>
                  <div><p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8e9099] mb-3">Best For</p><ul className="space-y-2">{s.bestFor.map((it) => <li key={it} className="font-body text-sm text-[#C6C6C7] flex gap-2"><span className="text-[#FAE500] mt-[2px]">•</span><span>{it}</span></li>)}</ul></div>
                  <div><p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8e9099] mb-3">Options</p><ul className="space-y-2">{s.options.map((it) => <li key={it} className="font-body text-sm text-[#C6C6C7] flex gap-2"><span className="text-[#FAE500] mt-[2px]">•</span><span>{it}</span></li>)}</ul></div>
                  <div><p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#8e9099] mb-3">To Quote</p><ul className="space-y-2">{s.quoteNeeds.map((it) => <li key={it} className="font-body text-sm text-[#C6C6C7] flex gap-2"><span className="text-[#FAE500] mt-[2px]">•</span><span>{it}</span></li>)}</ul></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#000d1e]/40">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
          <Reveal className="mb-10 md:mb-14"><span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">How It Works</span><h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">Production Process</h2></Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 90} className="border border-white/10 bg-[#00142D]/40 p-6 premium-card">
                <p className="font-mono text-[10px] text-[#FAE500] uppercase tracking-[0.3em] mb-3">{p.step}</p>
                <h3 className="font-headline text-xl font-black uppercase tracking-tighter text-white mb-2">{p.title}</h3>
                <p className="font-body text-sm text-[#C6C6C7] leading-relaxed">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">Before You Request</span>
            <h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-4">What to Prepare</h2>
            <p className="font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed mb-6">A clear brief helps us quote faster and produce accurately. If you don't have everything ready, send what you have and we'll guide you.</p>
            <div className="space-y-3">
              {['Product type and intended use', 'Quantity and sizes/variations', 'Logo or artwork file', 'Deadline and delivery/pickup need', 'Placement, color, or finishing notes'].map((item) => (
                <div key={item} className="flex gap-3 border border-white/10 bg-white/[0.02] p-4"><span className="material-symbols-outlined text-[#FAE500] text-[18px]">check_circle</span><span className="font-body text-sm text-[#C6C6C7]">{item}</span></div>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 border border-white/10 bg-[#000d1e]/45 p-6 md:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-5 block">FAQ</p>
            <div className="space-y-2">
              {faqs.map((item, i) => (
                <button key={item.q} type="button" onClick={() => setOpenFaq(i)} className={`w-full text-left border p-4 transition-colors ${openFaq===i ? 'border-[#FAE500]/40 bg-[#FAE500]/[0.04]' : 'border-white/10 hover:border-white/25'}`}>
                  <div className="flex items-center justify-between gap-4"><span className="font-headline text-sm md:text-base font-bold uppercase tracking-tight text-white">{item.q}</span><span className="material-symbols-outlined text-[#FAE500]">{openFaq===i ? 'remove' : 'add'}</span></div>
                  {openFaq===i && <p className="font-body text-sm text-[#C6C6C7] leading-relaxed mt-3 pr-8">{item.a}</p>}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal className="border border-[#FAE500]/20 bg-gradient-to-r from-[#FAE500]/[0.06] to-transparent p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">Ready to produce?</span>
            <h2 className="font-headline text-3xl md:text-5xl font-black uppercase tracking-tighter text-white mb-3">Get a clear quote.</h2>
            <p className="font-body text-sm md:text-base text-[#C6C6C7] max-w-xl">Send your requirements and we'll respond with pricing, timeline, and the best production path for your project.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/b2b" className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-7 py-4 text-[11px] hover:bg-white transition-colors">Request a Quotation</Link>
            <a href="tel:+251920233085" className="inline-flex items-center justify-center border border-white/20 text-white font-headline font-bold uppercase tracking-[0.2em] px-7 py-4 text-[11px] hover:border-[#FAE500]/50 hover:text-[#FAE500] transition-colors">Call Us</a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
