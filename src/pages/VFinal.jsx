import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/owner-dashboard";

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.classList.add("is-visible"); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-visible"); obs.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Reveal({ as: Tag = "div", className = "", children, delay = 0, ...props }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...props}>
      {children}
    </Tag>
  );
}

export default function VFinal() {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSurface, setActiveSurface] = useState(0);
  const modalContentRef = useRef(null);
  const closeTimer = useRef(null);

  const openProject = (item) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setSelectedProject(item);
    requestAnimationFrame(() => requestAnimationFrame(() => setModalOpen(true)));
  };

  const closeProject = () => {
    setModalOpen(false);
    closeTimer.current = setTimeout(() => setSelectedProject(null), 320);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const prev = {
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      bodyOverflow: body.style.overflow,
      bodyOverscroll: body.style.overscrollBehavior,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    };

    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';

    const preventScroll = (e) => {
      if (modalContentRef.current && modalContentRef.current.contains(e.target)) return;
      e.preventDefault();
    };
    const preventKeys = (e) => {
      if (modalContentRef.current && modalContentRef.current.contains(e.target)) return;
      if ([' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) e.preventDefault();
    };
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('keydown', preventKeys);

    return () => {
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', preventKeys);
      html.style.overflow = prev.htmlOverflow;
      html.style.overscrollBehavior = prev.htmlOverscroll;
      body.style.overflow = prev.bodyOverflow;
      body.style.overscrollBehavior = prev.bodyOverscroll;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.left = prev.bodyLeft;
      body.style.right = prev.bodyRight;
      body.style.width = prev.bodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [selectedProject]);

  const projects = [
    {
      title: "Addis Jazz Fest",
      sub: "Official Merch",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4N0D775zpo8p8rkR2afPFtARLuWoYmpzLSdVqw89niUgIezgnYazhMHbk0rLb6Yo53T3U2fA5NFrkE0h1z366qStqeSgH54d_X7VEVM6LjZS1hsx1iYN2HVFNBeH5CXWGYaT-7GKR-Ab0dghb0BSf0F4uo20sHjx3OmlA3Efn-rvoHrrTcddZUn0lz6Vz-qsND6T1UroxSwovdcEOPQLwJ7XXUlcww3adfL0n1I6ITvK2xmV8AaXWkwXit1DCtIirSRUtQQ2wug",
      description: "Full merchandise production for Addis Jazz Fest ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â custom t-shirts, staff tees, and on-site event branding delivered on a tight timeline.",
      services: ["Custom T-Shirts", "Staff Uniforms", "Event Branding"],
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA4N0D775zpo8p8rkR2afPFtARLuWoYmpzLSdVqw89niUgIezgnYazhMHbk0rLb6Yo53T3U2fA5NFrkE0h1z366qStqeSgH54d_X7VEVM6LjZS1hsx1iYN2HVFNBeH5CXWGYaT-7GKR-Ab0dghb0BSf0F4uo20sHjx3OmlA3Efn-rvoHrrTcddZUn0lz6Vz-qsND6T1UroxSwovdcEOPQLwJ7XXUlcww3adfL0n1I6ITvK2xmV8AaXWkwXit1DCtIirSRUtQQ2wug",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBRgSRpv3nZGbwOkc8-N0_AA4fsAVIZsb4beRmXSUHQZxm2uNDlXIRGWUkWcgaf8tFXYD3rwSL1Z1YKaNWL0QCI7SY3cj_DkHS3Ol9oX7ndF-vxwPj9Pij-F43lqjAE_jhRuoS-lJ4CtDCo9mPgN5UULz6he5Gjj9kjhrjoZETwUv4mKN3wI8YvBVhKC5pCZ-EjH1R1AxWVA9t8qswsHlhsSAxMY_kB7CLBWaJ4GTUE0nIx6t63_y7iK8mS9poK5zXHf58IHVGEofY",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCyOTQ8p88aNwT9ogipBnoE5feIEprnasXzTN_wRcG9LZnd0_cQUUe9GVvWZNt4XCRwzlV7txt5FfeQCOpqGHLjb-Ub-YsNhsUhAf8T1Z-8JJ-cCXKA5GUP4EBUV9L_9z3N1UdmNV6C5xVQICEqZYq44h-mHRtMxfc-DCogiWx-MCm2AhWeu02TOAM66NY80ZaQ69HIg4dvwLOnOYM5HfZz5NyCVYo4eZ6WU91K444G7D6v0zjmuv7wtm2-JzVFrC_2eRF4JCNyks8"
      ]
    },
    {
      title: "Kinetic Series",
      sub: "Urban Lookbook",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwxQmKQkpuW3pwVy_9s78kqDj6FEPlEpWSK3YZLCAtjyM3valHV1e3hZd7Re_Khb87i1q-tVVIeCzY9ukLp2XeJ9AEKJXeuJdXPgJ-jXPDkSdWA-kDKPe8NCmDi1vIWXft3Rqp1t9sORIgQLYLQ95Ht8TSJbw6PIcs0xhCPdnVzaxh5NGxKVtcOIn8tmcO7Gp4INoAOccF_3mXeR3UglR1s1tJlbQUJBdENwXteF17vNzJKPoV1De2a0F4RsLpYtSkgBiJOUoyZ4I",
      description: "Branded apparel collection for Kinetic Series ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â hoodies, tees, and lookbook pieces produced for their launch campaign.",
      services: ["Hoodies & Tees", "Lookbook Pieces", "Campaign Merch"],
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAwxQmKQkpuW3pwVy_9s78kqDj6FEPlEpWSK3YZLCAtjyM3valHV1e3hZd7Re_Khb87i1q-tVVIeCzY9ukLp2XeJ9AEKJXeuJdXPgJ-jXPDkSdWA-kDKPe8NCmDi1vIWXft3Rqp1t9sORIgQLYLQ95Ht8TSJbw6PIcs0xhCPdnVzaxh5NGxKVtcOIn8tmcO7Gp4INoAOccF_3mXeR3UglR1s1tJlbQUJBdENwXteF17vNzJKPoV1De2a0F4RsLpYtSkgBiJOUoyZ4I",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDXiruRApy-kp3NYkTsxIarJ2QMvty_4m6jvUyb7NzoyJ7l7us_r2rsR_6e_VtSJ7PFyUBoZFhWGOHlrRdsyEsi066N2CtFW9tYNYH2XAlmvrXpSVQfBKdzLAcm_q765lxRbJd0tJkkDtf4Fier7EN6NZV4jBLYJE0RWh-FJo9NFqb5-KgrbedQt11IUW_pC11DogvE04qzKutKQQVDO-lo-41xrPm_4zEM53apwUJLXq6t1lJWOlMb6XSNmQ1GiLjnFoS9jOpSD6s",
        "https://lh3.googleusercontent.com/aida-public/AB6AXu-bQ3zrbi-oSXZUzHnqQfxGGuSsU0MPa8I0vxu_n5N2O_DZWvLwguIipF-2asTEPdx5rHxBRnfa4c8K46_uoIYLhdqioQR42JFGTjFKxta60BMuWNNmGxsK64rTSrJtTjtIjI3YJNLFTjuOkrQG5bymueHAEX0ekk_bWr_YT3Hx9GJoeLd_SLaZVCxDpHrRFY3W4CtBUCcORwr1L11u8rbvrrNZ-y2cD4DgEMiZEoxlFEnRfnLGqZfPnvx_GnWAwXqrHTazlVPmwo"
      ]
    },
    {
      title: "The Lab",
      sub: "Custom Dye Project",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZcPFgQLHmHWJk0C7BHSfba8b3fjPNMk-LFbgFqmGfdbPMQcJuHxknNowtVzPuQ4_XBynVI0lZNlbYWbPyFbtdX4HWgBj4xLetR89YBxU3KAfx6Qzt0DQ2AzsbbTyWtk5TicxdmKlCYyVS3JS1avMYhR0ASbwU8T54gnou1ZkBvxOp2CTkTJHRGir-1rKHWGJcFBQMxj_KXAHUNuMHVKPx0qoy1i8B0_YdhcQKERwHqcTs6pfpvgE0z-DZ0pv0npoEzjXD0WPDZLw",
      description: "Custom dye and print project for The Lab ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â banners, tote bags, and limited-run garments with bespoke finishes.",
      services: ["Banners & Signage", "Tote Bags", "Custom Dye Prints"],
      gallery: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAZcPFgQLHmHWJk0C7BHSfba8b3fjPNMk-LFbgFqmGfdbPMQcJuHxknNowtVzPuQ4_XBynVI0lZNlbYWbPyFbtdX4HWgBj4xLetR89YBxU3KAfx6Qzt0DQ2AzsbbTyWtk5TicxdmKlCYyVS3JS1avMYhR0ASbwU8T54gnou1ZkBvxOp2CTkTJHRGir-1rKHWGJcFBQMxj_KXAHUNuMHVKPx0qoy1i8B0_YdhcQKERwHqcTs6pfpvgE0z-DZ0pv0npoEzjXD0WPDZLw",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBqo2lg4dIkWdGWCAZoa1ZVjXJ5QEKsjvR6fstdRPSLBccDbziTg94TWmmJ74HwKD6JOd-Zqv9VbSp1MgyRReB9Vi9Fp1NxlrVrfAcqVRPkkQEbIjc8w0RWdSLjpQXuYLbDlgN2g2KuTF3TP1Q2DHpdd2pYidkuI50dvTG67euIZiDPM8sAn3AK166CPbv-CC5lc-DoocRhc2HS-oHmE2v-U2gLrXkDM0BNQxqzEOdByxjn1bpiex4xeupqQN31gQoPFiGnGZYK6bM",
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAIxgT1FMtN6gkr41jQ-StFkYrp11MinhBh4xpqw1MJ5cNQvieX3aTE2UgSfkcpuBCBCjLLinJ2A8SyY4HGgDGQge2lJnI2hdEVkA9FY-UIMEboMC771PlehQS50-71TbzK-SFFj7SdDEOKO0Ix3eMse4XyckGhivVvt94Pb3mjIGjx3kPdjiHx8ta3guE1zJXB0JgOvexuPqCwk82xpVow_l3W7hVgd3sZtgglSpyFskSjgkGOunH4ypwGp3P5wj3s-Kd7_5OjHe4"
      ]
    }
  ];

  const surfaces = [
    {
      label: "Apparel",
      title: "Wear the Brand",
      desc: "T-shirts and hoodies for drops, teams, and everyday wear - crisp, durable prints made to move through Addis.",
      details: ["T-Shirts & Hoodies", "Single & bulk runs", "DTG + heat press"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRgSRpv3nZGbwOkc8-N0_AA4fsAVIZsb4beRmXSUHQZxm2uNDlXIRGWUkWcgaf8tFXYD3rwSL1Z1YKaNWL0QCI7SY3cj_DkHS3Ol9oX7ndF-vxwPj9Pij-F43lqjAE_jhRuoS-lJ4CtDCo9mPgN5UULz6he5Gjj9kjhrjoZETwUv4mKN3wI8YvBVhKC5pCZ-EjH1R1AxWVA9t8qswsHlhsSAxMY_kB7CLBWaJ4GTUE0nIx6t63_y7iK8mS9poK5zXHf58IHVGEofY",
      note: "Most requested"
    },
    {
      label: "Banners",
      title: "Make It Seen",
      desc: "Event backdrops, shop signage, and roll-ups that carry your brand loud and clear ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â indoors or out.",
      details: ["Event branding", "Shop signage", "Fast turnaround"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIxgT1FMtN6gkr41jQ-StFkYrp11MinhBh4xpqw1MJ5cNQvieX3aTE2UgSfkcpuBCBCjLLinJ2A8SyY4HGgDGQge2lJnI2hdEVkA9FY-UIMEboMC771PlehQS50-71TbzK-SFFj7SdDEOKO0Ix3eMse4XyckGhivVvt94Pb3mjIGjx3kPdjiHx8ta3guE1zJXB0JgOvexuPqCwk82xpVow_l3W7hVgd3sZtgglSpyFskSjgkGOunH4ypwGp3P5wj3s-Kd7_5OjHe4",
      note: "Big format"
    },
    {
      label: "Company Uniforms",
      title: "Dress the Team",
      desc: "Consistent, branded uniforms for companies, crews, and events ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â printed in Addis with attention to detail.",
      details: ["Teams & staff", "Consistent branding", "Bulk orders"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyOTQ8p88aNwT9ogipBnoE5feIEprnasXzTN_wRcG9LZnd0_cQUUe9GVvWZNt4XCRwzlV7txt5FfeQCOpqGHLjb-Ub-YsNhsUhAf8T1Z-8JJ-cCXKA5GUP4EBUV9L_9z3N1UdmNV6C5xVQICEqZYq44h-mHRtMxfc-DCogiWx-MCm2AhWeu02TOAM66NY80ZaQ69HIg4dvwLOnOYM5HfZz5NyCVYo4eZ6WU91K444G7D6v0zjmuv7wtm2-JzVFrC_2eRF4JCNyks8",
      note: "For companies"
    }
  ];

  return (
    <div className="bg-[#000d1e] text-[#e2e2e2] font-body selection:bg-[#FAE500] selection:text-[#001B3D] min-h-screen page-fade">

      <main>
        {/* 2. HERO */}
        <section className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#001B3D] pt-24 pb-12 md:pb-16">
          <div className="absolute inset-0">
            <img className="w-full h-full object-cover object-center" alt="Printing and branding production" src="/brand-2.png"/>
            <div className="absolute inset-0 bg-[#001B3D]/55 md:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#001B3D]/70 via-[#001B3D]/20 to-[#001B3D]/35 md:hidden"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#001B3D] via-[#001B3D]/85 to-[#001B3D]/0"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-[#001B3D]/50 via-transparent to-[#001B3D]/20"></div>
          </div>
          <div className="relative z-10 w-full max-w-[100rem] mx-auto px-4 sm:px-6 md:px-12">
            <div className="max-w-3xl">
              <p className="font-headline text-[#FAE500] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[11px] sm:text-xs mb-4 md:mb-5 font-bold hero-enter" style={{ animationDelay: '80ms' }}>Printing &amp; Branding Ãƒâ€šÃ‚Â· Addis Ababa</p>
              <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black tracking-tighter leading-[0.95] mb-5 md:mb-6 text-white drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] hero-enter" style={{ animationDelay: '200ms' }}>
                PRINTED WITH<br/>PURPOSE.<br/>
                <span className="text-transparent text-outline-yellow">BUILT IN ADDIS.</span>
              </h1>
              <p className="font-body text-sm sm:text-base text-[#C6C6C7] leading-relaxed max-w-xl mb-7 md:mb-8 hero-enter" style={{ animationDelay: '280ms' }}>
                From corporate merchandise to custom apparel, we turn ideas into tangible products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center max-w-xl hero-enter" style={{ animationDelay: '360ms' }}>
                <a href="#services" className="bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-widest px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg hover:bg-white transition-colors w-full sm:w-auto text-center scale-100 active:scale-95 duration-200 shadow-[0_0_30px_rgba(250,229,0,0.3)]">
                  Explore Our Services
                </a>
                <a href="/products" className="bg-transparent border-2 border-[#FAE500] text-[#FAE500] font-headline font-black uppercase tracking-widest px-8 sm:px-12 py-4 sm:py-5 text-base sm:text-lg hover:bg-[#FAE500] hover:text-[#001B3D] transition-colors w-full sm:w-auto text-center scale-100 active:scale-95 duration-200">
                  Shop Arada Collection
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-70 text-[#FAE500]">Scroll to Explore</span>
            <div className="w-[1px] h-12 bg-[#FAE500]/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-[#FAE500] animate-bounce"></div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES - immediately after hero */}
        <Reveal as="section" id="services" className="relative py-16 md:py-24 px-4 md:px-12 border-t border-white/10 overflow-hidden bg-[#000d1e]">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <img src="/company.jpg" alt="" className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-[#001B3D]/65 md:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#000d1e]/70 via-transparent to-[#000d1e]/40 md:hidden"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-l from-[#001B3D] via-[#001B3D]/85 to-[#001B3D]/0"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-[#000d1e]/40 via-transparent to-[#000d1e]/30"></div>
          </div>
          <div className="max-w-[100rem] mx-auto relative z-10">
          <div className="mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">Printing &amp; Corporate Branding</span>
              <h2 className="font-headline text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-white">
                What We<br/><span className="text-transparent text-outline-yellow">Produce.</span>
              </h2>
            </div>
            <p className="font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-md">
              Corporate merchandise, branded apparel, and promotional products ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â produced in Addis for businesses, events, and organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {[
              { icon: 'inventory_2', title: 'Corporate Merchandise', desc: 'Branded items your team and clients actually use - consistent, quality, on time.' },
              { icon: 'checkroom', title: 'Custom Apparel & Uniforms', desc: 'T-shirts, hoodies, polos, and staff uniforms printed with your identity.' },
              { icon: 'shopping_bag', title: 'Tote Bags & Promo Products', desc: 'Totes, mugs, pens, notebooks, and promotional items for campaigns and events.' },
              { icon: 'campaign', title: 'Banners, Stickers & Packaging', desc: 'Signage, event backdrops, stickers, labels, and packaging that get noticed.' },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 180} className="h-full reveal-slow">
                <div className="h-full border border-white/10 bg-[#000d1e]/50 p-6 md:p-7 premium-card group">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 border border-[#FAE500]/35 flex items-center justify-center group-hover:bg-[#FAE500]/10 transition-colors">
                      <span className="material-symbols-outlined text-[#FAE500]">{s.icon}</span>
                    </div>
                    <span className="font-mono text-[10px] text-white/20 uppercase tracking-[0.3em]">0{i + 1}</span>
                  </div>
                  <h3 className="font-headline text-xl font-black uppercase tracking-tighter text-white mb-2 leading-tight">{s.title}</h3>
                  <p className="font-body text-sm text-[#C6C6C7] leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 md:mt-8 flex justify-end">
            <div className="w-full md:max-w-xl border border-[#FAE500]/20 bg-[#FAE500]/[0.04] p-6 md:p-8 flex flex-col items-start gap-5">
              <div>
                <p className="font-headline text-xl md:text-2xl font-black uppercase tracking-tighter text-white">Need a quote for your company?</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8e9099] mt-1">Select products, quantities, and send your requirements - we'll get back to you</p>
              </div>
              <a href="/b2b" className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-7 py-4 text-[11px] hover:bg-white transition-colors">
                Request a Quotation
              </a>
            </div>
          </div>
          </div>
        </Reveal>

        {/* 5. THE ARADA COLLECTION - secondary identity */}
        <Reveal as="section" id="shop" className="relative py-16 md:py-24 border-y border-white/10 overflow-hidden bg-[#00142D]">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <img src="/brand-3.png" alt="" className="w-full h-full object-cover object-center" />
            <div className="absolute inset-0 bg-[#001B3D]/65 md:hidden"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#00142D]/70 via-transparent to-[#00142D]/40 md:hidden"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#001B3D] via-[#001B3D]/85 to-[#001B3D]/0"></div>
            <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-[#00142D]/40 via-transparent to-[#00142D]/30"></div>
          </div>
          <div className="max-w-[100rem] mx-auto px-4 md:px-12 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-14 gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-3 block">Secondary Identity</span>
                <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white leading-[0.9]">
                  The Arada<br/><span className="text-transparent text-outline-yellow">Collection.</span>
                </h2>
                <p className="mt-4 font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-xl">
                  Our own apparel label - original graphic tees, hoodies, and streetwear pieces designed and printed in Addis.
                </p>
              </div>
              <a className="shrink-0 font-mono text-xs text-[#C6C6C7] hover:text-[#FAE500] transition-colors uppercase tracking-[0.2em] border border-white/15 hover:border-[#FAE500]/40 px-5 py-3" href="/products">View Products</a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8 items-stretch">
              {[
                { title: "Arada Core Tee", mat: "Heavyweight Cotton", price: "1200 ETB", tag: "SOLD OUT", tagColor: "bg-red-500/90 text-white", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRgSRpv3nZGbwOkc8-N0_AA4fsAVIZsb4beRmXSUHQZxm2uNDlXIRGWUkWcgaf8tFXYD3rwSL1Z1YKaNWL0QCI7SY3cj_DkHS3Ol9oX7ndF-vxwPj9Pij-F43lqjAE_jhRuoS-lJ4CtDCo9mPgN5UULz6he5Gjj9kjhrjoZETwUv4mKN3wI8YvBVhKC5pCZ-EjH1R1AxWVA9t8qswsHlhsSAxMY_kB7CLBWaJ4GTUE0nIx6t63_y7iK8mS9poK5zXHf58IHVGEofY" },
                { title: "Kinetic Hoodie", mat: "Brushed Fleece", price: "2500 ETB", tag: "IN STOCK", tagColor: "bg-[#FAE500] text-[#001B3D]", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXiruRApy-kp3NYkTsxIarJ2QMvty_4m6jvUyb7NzoyJ7l7us_r2rsR_6e_VtSJ7PFyUBoZFhWGOHlrRdsyEsi066N2CtFW9tYNYH2XAlmvrXpSVQfBKdzLAcm_q765lxRbJd0tJkkDtf4Fier7EN6NZV4jBLYJE0RWh-FJo9NFqb5-KgrbedQt11IUW_pC11DogvE04qzKutKQQVDO-lo-41xrPm_4zEM53apwUJLXq6t1lJWOlMb6XSNmQ1GiLjnFoS9jOpSD6s" },
                { title: "Utility Tote", mat: "Industrial Canvas", price: "850 ETB", tag: "LIMITED", tagColor: "bg-white/90 text-[#001B3D]", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqo2lg4dIkWdGWCAZoa1ZVjXJ5QEKsjvR6fstdRPSLBccDbziTg94TWmmJ74HwKD6JOd-Zqv9VbSp1MgyRReB9Vi9Fp1NxlrVrfAcqVRPkkQEbIjc8w0RWdSLjpQXuYLbDlgN2g2KuTF3TP1Q2DHpdd2pYidkuI50dvTG67euIZiDPM8sAn3AK166CPbv-CC5lc-DoocRhc2HS-oHmE2v-U2gLrXkDM0BNQxqzEOdByxjn1bpiex4xeupqQN31gQoPFiGnGZYK6bM" },
                { title: "Signature Cap", mat: "Cotton Twill", price: "700 ETB", tag: "NEW", tagColor: "bg-[#FAE500] text-[#001B3D]", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyOTQ8p88aNwT9ogipBnoE5feIEprnasXzTN_wRcG9LZnd0_cQUUe9GVvWZNt4XCRwzlV7txt5FfeQCOpqGHLjb-Ub-YsNhsUhAf8T1Z-8JJ-cCXKA5GUP4EBUV9L_9z3N1UdmNV6C5xVQICEqZYq44h-mHRtMxfc-DCogiWx-MCm2AhWeu02TOAM66NY80ZaQ69HIg4dvwLOnOYM5HfZz5NyCVYo4eZ6WU91K444G7D6v0zjmuv7wtm2-JzVFrC_2eRF4JCNyks8" }
              ].map((item, i) => (
                <Reveal key={i} delay={i * 140} className="h-full">
                  <a href="/products" className="group flex h-full flex-col rounded-xl sm:rounded-2xl p-2.5 sm:p-4 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-[#FAE500]/30 transition-all duration-300 premium-card">
                    <div className="relative aspect-square rounded-lg sm:rounded-xl overflow-hidden bg-[#00142D]/50 border border-white/10">
                      <img className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" alt={item.title} src={item.img}/>
                      <div className={`absolute top-2 left-2 sm:top-4 sm:left-4 font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 sm:px-3 sm:py-1 rounded-sm ${item.tagColor}`}>
                        {item.tag}
                      </div>
                    </div>
                    <div className="mt-3 sm:mt-5 flex flex-1 justify-between items-end gap-2 sm:gap-4 px-0.5 sm:px-1">
                      <div className="min-w-0">
                        <h3 className="font-headline font-black text-xs sm:text-base lg:text-lg uppercase text-white tracking-tight leading-tight line-clamp-2">{item.title}</h3>
                        <p className="font-mono text-[9px] sm:text-[10px] text-[#C6C6C7]/80 mt-1 sm:mt-2 line-clamp-1">{item.mat}</p>
                      </div>
                      <span className="shrink-0 font-headline font-bold text-[#FAE500] text-[11px] sm:text-sm whitespace-nowrap">{item.price}</span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 6. FOR COMPANIES & TEAMS */}
        <section id="portfolio" className="py-20 md:py-32 bg-[#001B3D]">
          <div className="max-w-[100rem] mx-auto px-4 md:px-12">
            <Reveal className="text-center mb-10 md:mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">We Work With Companies</h2>
              <p className="mt-4 font-mono text-xs md:text-sm text-[#C6C6C7] uppercase tracking-[0.2em] max-w-2xl mx-auto leading-relaxed">
                Custom t-shirts, banners, uniforms, and branded merch for businesses, events, and teams.
              </p>
            </Reveal>
            <div className="space-y-4">
              {projects.map((item, i) => (
                <Reveal key={i} delay={i * 80}>
                  <button type="button" onClick={() => openProject(item)} className="w-full h-[28vh] min-h-[180px] md:h-[30vh] relative group overflow-hidden border border-white/5 hover:border-[#FAE500]/20 cursor-pointer text-left premium-card">
                    <img className="absolute inset-0 w-full h-full object-cover object-center grayscale opacity-50 md:opacity-40 md:group-hover:opacity-100 md:group-hover:scale-[1.04] transition-all duration-[1200ms] ease-[var(--ease-premium)]" src={item.img} alt={item.title}/>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001B3D]/80 via-[#001B3D]/20 to-transparent md:bg-[#001B3D]/30 md:mix-blend-multiply"></div>
                    <div className="absolute inset-0 flex flex-col md:flex-row md:items-center justify-end md:justify-between p-5 sm:p-8 md:px-12 z-10">
                      <h3 className="font-headline font-black text-2xl sm:text-3xl md:text-5xl uppercase tracking-tighter text-white md:translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:opacity-0 transition-all duration-500 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">{item.title}</h3>
                      <div className="mt-2 md:mt-0 flex items-center gap-2 md:-translate-y-4 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:opacity-0 transition-all duration-500">
                        <span className="font-mono text-[10px] text-[#FAE500] uppercase tracking-[0.3em] bg-[#000d1e]/80 px-3 py-1.5 md:px-4 md:py-2 border border-white/10 w-fit">{item.sub}</span>
                        <span className="font-mono text-[10px] text-white uppercase tracking-widest bg-white/10 px-3 py-1.5 md:px-4 md:py-2 border border-white/10">View Project</span>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ABOUT TEASER */}
        <Reveal as="section" id="about" className="py-16 md:py-24 px-4 md:px-12 bg-[#00142D] relative overflow-hidden border-t border-white/10">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-[-10%] w-[30rem] h-[30rem] bg-[#FAE500]/[0.04] rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-[100rem] mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#FAE500] mb-4 block">About Arada</span>
              <h2 className="font-headline text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] text-white mb-5">
                Built in Addis.<br/><span className="text-transparent text-outline-yellow">Made with Intent.</span>
              </h2>
              <p className="font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-2xl">
                Arada is a printing and branding company creating apparel, prints, and branded pieces for people, teams, and businesses - precise, durable, and rooted in Addis Ababa.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-start">
              <a href="/about" className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-8 py-4 text-[11px] hover:bg-white transition-colors w-full sm:w-auto text-center">
                Learn About Us
              </a>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8e9099]">Our story, craft, and what we stand for</p>
            </div>
          </div>
        </Reveal>

        {selectedProject && (
          <div className="fixed inset-0 z-[70] bg-[#001B3D]/80 flex items-center justify-center p-4 md:p-8 overflow-hidden overscroll-none modal-overlay" data-open={modalOpen} onClick={closeProject}>
            <div ref={modalContentRef} className="bg-[#000d1e]/95 border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl modal-panel shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]" data-open={modalOpen} onClick={(e) => e.stopPropagation()}>
              <div className="relative overflow-hidden">
                <img src={selectedProject.img} alt={selectedProject.title} className="w-full h-52 sm:h-64 md:h-72 object-cover" />
                <button
                  type="button"
                  onClick={closeProject}
                  className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center bg-[#001B3D]/80 border border-white/20 text-white hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors"
                  aria-label="Close"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="p-6 md:p-8">
                <span className="font-mono text-[10px] text-[#FAE500] uppercase tracking-[0.3em]">{selectedProject.sub}</span>
                <h3 className="mt-2 font-headline text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">{selectedProject.title}</h3>
                <p className="mt-4 font-body text-sm md:text-base text-[#C6C6C7] leading-relaxed max-w-3xl">{selectedProject.description}</p>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FAE500] mb-3">What We Did</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.services.map((service) => (
                      <span key={service} className="font-mono text-[10px] uppercase tracking-widest text-white bg-white/5 border border-white/10 px-3 py-2">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#FAE500] mb-3">Project Images</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedProject.gallery.map((img, idx) => (
                      <div key={idx} className="aspect-square bg-[#00142D] border border-white/10 overflow-hidden">
                        <img src={img} alt={`${selectedProject.title} ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a href="/b2b" onClick={closeProject} className="inline-flex items-center justify-center bg-[#FAE500] text-[#001B3D] font-headline font-black uppercase tracking-[0.2em] px-6 py-3 text-[11px] hover:bg-white transition-colors">
                    Start a Similar Project
                  </a>
                  <button type="button" onClick={closeProject} className="inline-flex items-center justify-center border border-white/20 text-white font-headline font-black uppercase tracking-[0.2em] px-6 py-3 text-[11px] hover:border-[#FAE500]/50 hover:text-[#FAE500] transition-colors">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 8. FOOTER (from V0) */}
      <footer className="bg-[#000d1e] w-full border-t border-white/5 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 px-6 py-12 md:px-12 md:py-20">
        <div className="space-y-4 md:space-y-6">
          <button type="button" onClick={() => navigate(ADMIN_PATH)} className="w-fit cursor-pointer" aria-label="Arada">
            <img src="/aradalogo.png" alt="Arada" className="h-10 md:h-12 w-auto object-contain" />
          </button>
          <p className="font-body text-[#C6C6C7] text-xs leading-loose">Kinetic editorial and technical production house based in Addis Ababa. Redefining urban silhouettes through precision and movement.</p>
        </div>
        <div>
          <h5 className="font-headline text-white font-bold text-xs uppercase tracking-widest mb-4 md:mb-8">Navigation</h5>
          <ul className="space-y-3 md:space-y-4 font-body text-xs uppercase tracking-[0.2em]">
            <li><a className="text-[#8E9099] hover:text-[#FAE500] transition-colors" href="#">Shop</a></li>
            <li><a className="text-[#8E9099] hover:text-[#FAE500] transition-colors" href="#">Services</a></li>
            <li><a className="text-[#8E9099] hover:text-[#FAE500] transition-colors" href="#">Portfolio</a></li>
            <li><a className="text-[#8E9099] hover:text-[#FAE500] transition-colors" href="#">Care Guide</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-white font-bold text-xs uppercase tracking-widest mb-4 md:mb-8">Connect</h5>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/aradatshirts/" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-11 h-11 border border-white/15 flex items-center justify-center text-[#8E9099] hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="https://www.tiktok.com/@aradatshirts?_r=1&_t=ZS-9Bo8f971yQz" target="_blank" rel="noreferrer" aria-label="TikTok" className="w-11 h-11 border border-white/15 flex items-center justify-center text-[#8E9099] hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M19 7.5a4.5 4.5 0 0 1-3.3-1.43V15a6 6 0 1 1-5.2-5.95v2.67a3.33 3.33 0 1 0 2.53 3.23V2h2.67A4.5 4.5 0 0 0 19 5.5z"/></svg>
            </a>
            <a href="https://t.me/aradatshirts" target="_blank" rel="noreferrer" aria-label="Telegram" className="w-11 h-11 border border-white/15 flex items-center justify-center text-[#8E9099] hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M21.8 4.2a1 1 0 0 0-1.02-.17L2.7 11.2a1 1 0 0 0 .07 1.88l4.74 1.58 1.83 5.6a1 1 0 0 0 1.63.43l2.7-2.48 4.82 3.55a1 1 0 0 0 1.57-.6l2.2-14.8a1 1 0 0 0-.46-1.16ZM8.7 13.8l9.33-6.05-7.5 7.36-.36 2.73-1.47-4.04Z"/></svg>
            </a>
            <a href="tel:+251920233085" aria-label="Phone +251920233085" className="w-11 h-11 border border-white/15 flex items-center justify-center text-[#8E9099] hover:text-[#FAE500] hover:border-[#FAE500]/50 transition-colors">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">call</span>
            </a>
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h5 className="font-headline text-white font-bold text-xs uppercase tracking-widest mb-4 md:mb-8">Location</h5>
            <p className="font-body text-[#8E9099] text-xs uppercase tracking-widest leading-loose">Bole Road, Next to Mega Building<br/>Addis Ababa, Ethiopia</p>
          </div>
          <div className="mt-8 pt-6 md:pt-8 border-t border-white/5">
            <p className="font-body text-[10px] text-[#8E9099] uppercase tracking-[0.2em]">ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â© 2024 ARADA KINETIC EDITORIAL.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
