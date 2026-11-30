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

const projects = [
  {
    title: 'Addis Jazz Fest', sub: 'Official Merch',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4N0D775zpo8p8rkR2afPFtARLuWoYmpzLSdVqw89niUgIezgnYazhMHbk0rLb6Yo53T3U2fA5NFrkE0h1z366qStqeSgH54d_X7VEVM6LjZS1hsx1iYN2HVFNBeH5CXWGYaT-7GKR-Ab0dghb0BSf0F4uo20sHjx3OmlA3EfnA_rvoHrrTcddZUn0lz6Vz-qsND6T1UroxSwovdcEOPQLwJ7XXUlcww3adfL0n1I6ITvK2xmV8AaXWkwXit1DCtIirSRUtQQ2wug',
    description: 'Full merchandise production for Addis Jazz Fest - custom t-shirts, staff tees, and on-site event branding delivered on a tight timeline.',
    services: ['Custom T-Shirts', 'Staff Uniforms', 'Event Branding'],
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA4N0D775zpo8p8rkR2afPFtARLuWoYmpzLSdVqw89niUgIezgnYazhMHbk0rLb6Yo53T3U2fA5NFrkE0h1z366qStqeSgH54d_X7VEVM6LjZS1hsx1iYN2HVFNBeH5CXWGYaT-7GKR-Ab0dghb0BSf0F4uo20sHjx3OmlA3EfnA_rvoHrrTcddZUn0lz6Vz-qsND6T1UroxSwovdcEOPQLwJ7XXUlcww3adfL0n1I6ITvK2xmV8AaXWkwXit1DCtIirSRUtQQ2wug',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRgSRpv3nZGbwOkc8-N0_AA4fsAVIZsb4beRmXSUHQZxm2uNDlXIRGWUkWcgaf8tFXYD3rwSL1Z1YKaNWL0QCI7SY3cj_DkHS3Ol9oX7ndF-vxwPj9Pij-F43lqjAE_jhRuoS-lJ4CtDCo9mPgN5UULz6he5Gjj9kjhrjoZETwUv4mKN3wI8YvBVhKC5pCZ-EjH1R1AxWVA9t8qswsHlhsSAxMY_kB7CLBWaJ4GTUE0nIx6t63_y7iK8mS9poK5zXHf58IHVGEofY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyOTQ8p88aNwT9ogipBnoE5feIEprnasXzTN_wRcG9LZnd0_cQUUe9GVvWZNt4XCRwzlV7txt5FfeQCOpqGHLjb-Ub-YsNhsUhAf8T1Z-8JJ-cCXKA5GUP4EBUV9L_9z3N1UdmNV6C5xVQICEqZYq44h-mHRtMxfc-DCogiWx-MCm2AhWeu02TOAM66NY80ZaQ69HIg4dvwLOnOYM5HfZz5NyCVYo4eZ6WU91K444G7D6v0zjmuv7wtm2-JzVFrC_2eRF4JCNyks8',
    ],
  },
  {
    title: 'Kinetic Series', sub: 'Urban Lookbook',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwxQmKQkpuW3pwVy_9s78kqDj6FEPlEpWSK3YZLCAtjyM3valHV1e3hZd7Re_Khb87i1q-tVVIeCzY9ukLp2XeJ9AEKJXeuJdXPgJ-jXPDkSdWA-kDKPe8NCmDi1vIWXft3Rqp1t9sORIgQLYLQ95Ht8TSJbw6PIcs0xhCPdnVzaxh5NGxKVtcOIn8tmcO7Gp4INoAOccF_3mXeR3UglR1s1tJlbQUJBdENwXteF17vNzJKPoV1De2a0F4RsLpYtSkgBiJOUoyZ4I',
    description: 'Branded apparel collection for Kinetic Series - hoodies, tees, and lookbook pieces produced for their launch campaign.',
    services: ['Hoodies & Tees', 'Lookbook Pieces', 'Campaign Merch'],
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwxQmKQkpuW3pwVy_9s78kqDj6FEPlEpWSK3YZLCAtjyM3valHV1e3hZd7Re_Khb87i1q-tVVIeCzY9ukLp2XeJ9AEKJXeuJdXPgJ-jXPDkSdWA-kDKPe8NCmDi1vIWXft3Rqp1t9sORIgQLYLQ95Ht8TSJbw6PIcs0xhCPdnVzaxh5NGxKVtcOIn8tmcO7Gp4INoAOccF_3mXeR3UglR1s1tJlbQUJBdENwXteF17vNzJKPoV1De2a0F4RsLpYtSkgBiJOUoyZ4I',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDXiruRApy-kp3NYkTsxIarJ2QMvty_4m6jvUyb7NzoyJ7l7us_r2rsR_6e_VtSJ7PFyUBoZFhWGOHlrRdsyEsi066N2CtFW9tYNYH2XAlmvrXpSVQfBKdzLAcm_q765lxRbJd0tJkkDtf4Fier7EN6NZV4jBLYJE0RWh-FJo9NFqb5-KgrbedQt11IUW_pC11DogvE04qzKutKQQVDO-lo-41xrPm_4zEM53apwUJLXq6t1lJWOlMb6XSNmQ1GiLjnFoS9jOpSD6s',
      'https://lh3.googleusercontent.com/aida-public/AB6AXu-bQ3zrbi-oSXZUzHnqQfxGGuSsU0MPa8I0vxu_n5N2O_DZWvLwguIipF-2asTEPdx5rHxBRnfa4c8K46_uoIYLhdqioQR42JFGTjFKxta60BMuWNNmGxsK64rTSrJtTjtIjI3YJNLFTjuOkrQG5bymueHAEX0ekk_bWr_YT3Hx9GJoeLd_SLaZVCxDpHrRFY3W4CtBUCcORwr1L11u8rbvrrNZ-y2cD4DgEMiZEoxlFEnRfnLGqZfPnvx_GnWAwXqrHTazlVPmwo',
    ],
  },
  {
    title: 'The Lab', sub: 'Custom Dye Project',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZcPFgQLHmHWJk0C7BHSfba8b3fjPNMk-LFbgFqmGfdbPMQcJuHxknNowtVzPuQ4_XBynVI0lZNlbYWbPyFbtdX4HWgBj4xLetR89YBxU3KAfx6Qzt0DQ2AzsbbTyWtk5TicxdmKlCYyVS3JS1avMYhR0ASbwU8T54gnou1ZkBvxOp2CTkTJHRGir-1rKHWGJcFBQMxj_KXAHUNuMHVKPx0qoy1i8B0_YdhcQKERwHqcTs6pfpvgE0z-DZ0pv0npoEzjXD0WPDZLw',
    description: 'Custom dye and print project for The Lab - banners, tote bags, and limited-run garments with bespoke finishes.',
    services: ['Banners & Signage', 'Tote Bags', 'Custom Dye Prints'],
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAZcPFgQLHmHWJk0C7BHSfba8b3fjPNMk-LFbgFqmGfdbPMQcJuHxknNowtVzPuQ4_XBynVI0lZNlbYWbPyFbtdX4HWgBj4xLetR89YBxU3KAfx6Qzt0DQ2AzsbbTyWtk5TicxdmKlCYyVS3JS1avMYhR0ASbwU8T54gnou1ZkBvxOp2CTkTJHRGir-1rKHWGJcFBQMxj_KXAHUNuMHVKPx0qoy1i8B0_YdhcQKERwHqcTs6pfpvgE0z-DZ0pv0npoEzjXD0WPDZLw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqo2lg4dIkWdGWCAZoa1ZVjXJ5QEKsjvR6fstdRPSLBccDbziTg94TWmmJ74HwKD6JOd-Zqv9VbSp1MgyRReB9Vi9Fp1NxlrVrfAcqVRPkkQEbIjc8w0RWdSLjpQXuYLbDlgN2g2KuTF3TP1Q2DHpdd2pYidkuI50dvTG67euIZiDPM8sAn3AK166CPbv-CC5lc-DoocRhc2HS-oHmE2v-U2gLrXkDM0BNQxqzEOdByxjn1bpiex4xeupqQN31gQoPFiGnGZYK6bM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAIxgT1FMtN6gkr41jQ-StFkYrp11MinhBh4xpqw1MJ5cNQvieX3aTE2UgSfkcpuBCBCjLLinJ2A8SyY4HGgDGQge2lJnI2hdEVkA9FY-UIMEboMC771PlehQS50-71TbzK-SFFj7SdDEOKO0Ix3eMse4XyckGhivVvt94Pb3mjIGjx3kPdjiHx8ta3guE1zJXB0JgOvexuPqCwk82xpVow_l3W7hVgd3sZtgglSpyFskSjgkGOunH4ypwGp3P5wj3s-Kd7_5OjHe4',
    ],
  },
];

const services = [
  {
    id: 'corporate-merchandise', icon: 'inventory_2', num: '01', title: 'Corporate Merchandise',
    lead: 'Branded items your team and clients actually use - consistent, quality, on time.',
    detail: 'We produce corporate merchandise packages that carry your brand beyond the office. From onboarding kits to campaign giveaways and client gifts, every item is selected, branded, and finished to feel intentional.',
    image: 'https://images.pexels.com/photos/25809234/pexels-photo-25809234.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Branded corporate merchandise and promotional items displayed on a table',
    items: ['Branded gift sets', 'Onboarding kits', 'Event giveaways', 'Client appreciation packs', 'Campaign merchandise'],
    bestFor: ['Companies & startups', 'NGOs & institutions', 'Product launches', 'Conferences & events'],
    options: ['Logo placement guidance', 'Color-matched branding', 'Bulk packaging', 'Mixed item packages'],
    quoteNeeds: ['Item types and quantities', 'Logo/artwork files', 'Deadline and delivery location', 'Branding preference'],
    projectIndexes: [0, 1],
  },
  {
    id: 'custom-apparel', icon: 'checkroom', num: '02', title: 'Custom Apparel & Uniforms',
    lead: 'T-shirts, hoodies, polos, and staff uniforms printed with your identity.',
    detail: 'From team uniforms to event apparel and branded hoodies, we handle apparel production with attention to fit, print clarity, and durability. We help you choose the right garment and print approach for the use case.',
    image: 'https://images.pexels.com/photos/33650433/pexels-photo-33650433.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Screen printing custom apparel in a production workshop',
    items: ['T-shirts', 'Hoodies & sweatshirts', 'Polos', 'Staff uniforms', 'Event/team apparel'],
    bestFor: ['Staff uniforms', 'Events & activations', 'Schools & teams', 'Brand drops'],
    options: ['DTG and heat-press printing', 'Size runs S-XXL', 'Front/back/sleeve placement', 'Sample/approval before full run'],
    quoteNeeds: ['Garment type and sizes', 'Quantity per size', 'Print placement', 'Artwork and deadline'],
    projectIndexes: [0, 1],
  },
  {
    id: 'promo-products', icon: 'shopping_bag', num: '03', title: 'Tote Bags & Promo Products',
    lead: 'Totes, mugs, pens, notebooks, and promotional items for campaigns and events.',
    detail: 'Promotional products work when they are useful and well branded. We produce tote bags and selected promo items that people keep, giving your brand repeated visibility at events, shops, and daily routines.',
    image: 'https://images.pexels.com/photos/1214212/pexels-photo-1214212.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Canvas tote bag used as a branded promotional product',
    items: ['Tote bags', 'Mugs & drinkware', 'Pens & notebooks', 'Branded accessories', 'Campaign promo items'],
    bestFor: ['Retail & pop-ups', 'Corporate campaigns', 'Community events', 'Brand awareness'],
    options: ['Single or multi-item orders', 'Custom branding placement', 'Bulk quantities', 'On-request product sourcing'],
    quoteNeeds: ['Product type', 'Quantity', 'Branding area/logo', 'Needed-by date'],
    projectIndexes: [2, 0],
  },
  {
    id: 'banners-packaging', icon: 'campaign', num: '04', title: 'Banners, Stickers & Packaging',
    lead: 'Signage, event backdrops, stickers, labels, and packaging that get noticed.',
    detail: 'Your brand needs to show up clearly in physical spaces. We produce large-format prints and finishing materials that make events, shops, and packages look professional and ready for customers.',
    image: 'https://images.pexels.com/photos/40241484/pexels-photo-40241484.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Large format prints being produced on a printing machine',
    items: ['Banners & backdrops', 'Roll-ups & signage', 'Stickers & labels', 'Branded packaging', 'Event branding materials'],
    bestFor: ['Events & exhibitions', 'Shop signage', 'Product packaging', 'Launches & activations'],
    options: ['Custom sizes', 'Indoor/outdoor use guidance', 'Label/sticker runs', 'Packaging branding'],
    quoteNeeds: ['Size/dimensions', 'Quantity', 'Where it will be used', 'Artwork file'],
    projectIndexes: [2, 0],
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
  const [selectedProject, setSelectedProject] = React.useState(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const closeTimer = React.useRef(null);

  const openProject = (item) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setSelectedProject(item);
    requestAnimationFrame(() => requestAnimationFrame(() => setModalOpen(true)));
  };
  const closeProject = () => {
    setModalOpen(false);
    closeTimer.current = setTimeout(() => setSelectedProject(null), 320);
  };

  React.useEffect(() => {
    if (!selectedProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') closeProject(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [selectedProject]);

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
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
                    <img src={s.image} alt={s.imageAlt} loading="lazy" className="w-full h-full object-cover opacity-85 hover:opacity-100 hover:scale-[1.03] transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000d1e]/70 via-transparent to-transparent"></div>
                    <div className="absolute top-4 left-4 w-11 h-11 border border-[#FAE500]/45 bg-[#001B3D]/60 backdrop-blur-sm flex items-center justify-center"><span className="material-symbols-outlined text-[#FAE500]">{s.icon}</span></div>
                    <span className="absolute top-4 right-4 font-mono text-[10px] text-white/70 uppercase tracking-[0.3em] bg-[#001B3D]/60 px-2 py-1 border border-white/10">{s.num}</span>
                  </div>
                  <div className="p-7 md:p-10 flex flex-col flex-1">
                    <h3 className="font-headline text-2xl md:text-4xl font-black uppercase tracking-tighter text-white mb-3 leading-[0.95]">{s.title}</h3>
                    <p className="font-body text-sm md:text-base text-[#FAE500]/90 leading-relaxed mb-4">{s.lead}</p>
                    <p className="font-body text-sm text-[#C6C6C7] leading-relaxed mb-6">{s.detail}</p>
                    <button type="button" onClick={() => openProject(projects[s.projectIndexes[0]])} className="mt-auto inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FAE500] border border-[#FAE500]/30 px-4 py-3 hover:bg-[#FAE500]/10 transition-colors w-fit">
                      <span className="material-symbols-outlined text-[16px]">visibility</span>View Projects
                    </button>
                  </div>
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

      {selectedProject && (
        <div className="fixed inset-0 z-[70] bg-[#001B3D]/80 flex items-center justify-center p-4 md:p-8 overflow-hidden overscroll-none modal-overlay" data-open={modalOpen} onClick={closeProject}>
          <div className="bg-[#000d1e]/95 border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl modal-panel shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]" data-open={modalOpen} onClick={(e) => e.stopPropagation()}>
            <div className="relative overflow-hidden">
              <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-52 sm:h-64 md:h-72 object-cover" />
              <button type="button" onClick={closeProject} className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center bg-[#001B3D]/80 border border-white/20 text-white hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors" aria-label="Close"><span className="material-symbols-outlined">close</span></button>
            </div>
            <div className="p-6 md:p-8">
              <span className="font-mono text-[10px] text-[#FAE500] uppercase tracking-[0.3em]">{selectedProject.sub}</span>
              <h3 className="mt-2 font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">{selectedProject.title}</h3>
              <p className="mt-4 font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-3xl">{selectedProject.description}</p>
              <div className="mt-6"><p className="font-mono text-[10px] uppercase tracking-widest text-[#FAE500] mb-3">What We Did</p><div className="flex flex-wrap gap-2">{selectedProject.services.map((service) => <span key={service} className="font-mono text-[10px] uppercase tracking-widest text-white bg-white/5 border border-white/10 px-3 py-2">{service}</span>)}</div></div>
              <div className="mt-8"><p className="font-mono text-[10px] uppercase tracking-widest text-[#FAE500] mb-3">Project Images</p><div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{selectedProject.gallery.map((img, idx) => <div key={idx} className="aspect-square bg-[#00142D] border border-white/10 overflow-hidden"><img src={img} alt={`${selectedProject.title} ${idx + 1}`} className="w-full h-full object-cover" /></div>)}</div></div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/b2b" onClick={closeProject} className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-6 py-3 text-[11px] hover:bg-white transition-colors">Start a Similar Project</Link>
                <button type="button" onClick={closeProject} className="inline-flex items-center justify-center border border-white/20 text-white font-headline font-bold uppercase tracking-[0.2em] px-6 py-3 text-[11px] hover:border-[#FAE500]/50 hover:text-[#FAE500] transition-colors">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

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
