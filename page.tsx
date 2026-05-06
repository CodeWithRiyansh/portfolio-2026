"use client";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import React, { useState, useEffect } from "react";
import { 
  Code2, Mail, Phone, MapPin, ExternalLink, 
  GraduationCap, Award, Briefcase, 
  Cpu, Sparkles, ChevronRight, Send, MessageSquare, Ghost
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function RiyanshPortfolio() {
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { scrollY } = useScroll();
  
  const navWidth = useTransform(scrollY, [0, 100], ["90%", "70%"]);
  const navBg = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0.05)", "rgba(0, 0, 0, 0.7)"]);
  const navShadow = useTransform(scrollY, [0, 100], ["0px 0px 0px rgba(0,0,0,0)", "0px 10px 30px rgba(0,0,0,0.5)"]);

  const navLinks = [
    { name: "about", id: "#about" },
    { name: "journey", id: "#journey" },
    { name: "skills", id: "#skills" },
    { name: "projects", id: "#projects" },
    { name: "contact", id: "#contact-form" }
  ];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ clientX, clientY, currentTarget }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  // --- FUNNY CONTACT LOGIC ---
  const [activeField, setActiveField] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  const funnyPrompts: Record<string, string> = {
    name: "Shubh naam kya hai aapka? 📛",
    email: "Spam nahi karunga, promise! 📧",
    message: "Baat nahi karoge toh Project discuss kaise hoga? 🤔",
    default: "Let's build something legendary! 🚀"
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("success"), 2000);
  };

  const skills = ["HTML5", "CSS3", "JavaScript", "Python", "Excel", "Advanced Excel", "React.js", "Next.js"];
  
  const projects = [
    { 
      title: "Chaat Bhandaar Management", 
      desc: "Local food business ke liye digital sales aur inventory tracker. Isme daily sales aur stock management ko simplify kiya gaya hai.", 
      tech: ["Excel", "Data Analytics", "Logic"], 
      category: "Business Tool",
      icon: "🥘" 
    },
    { 
      title: "UPS Work Item Counter", 
      desc: "Corporate efficiency tool. Manual work items ko track karne ke liye ek smart counter jo productivity monitor karta hai.", 
      tech: ["JavaScript", "Logic", "Efficiency"], 
      category: "Utility Tool",
      icon: "🔢" 
    },
    { 
      title: "Dawa Dunia Feedback System", 
      desc: "Healthcare portal ke liye patient feedback form. Patient responses aur data collection ko streamline karne ke liye banaya.", 
      tech: ["Next.js", "Form Handling", "UI/UX"], 
      category: "Healthcare Tech",
      icon: "💊" 
    },
    { 
      title: "The Evolution Portfolio", 
      desc: "Mera interactive storytelling portfolio jo aap abhi dekh rahe hain. Modern UI aur smooth animations ka fusion.", 
      tech: ["React", "Framer Motion", "Tailwind"], 
      category: "Personal Brand",
      icon: "🚀" 
    }
  ];

  return (
    <div onMouseMove={handleMouseMove} className="relative bg-[#020617] text-slate-200 min-h-screen overflow-x-hidden font-sans group/main selection:bg-cyan-500/30">
      
      {/* 1. DYNAMIC BACKGROUND SPOTLIGHT */}
      <motion.div 
        className="pointer-events-none fixed inset-0 opacity-0 group-hover/main:opacity-100 transition duration-300 z-30"
        style={{
          background: useTransform([mouseX, mouseY], ([x, y]) => `radial-gradient(650px circle at ${x}px ${y}px, rgba(34, 211, 238, 0.08), transparent 80%)`),
        }}
      />

      {/* 2. NAVBAR */}
      <div className="fixed top-6 left-0 w-full flex justify-center z-[100]">
        <motion.nav 
          style={{ width: navWidth, backgroundColor: navBg, boxShadow: navShadow }}
          className="backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex justify-between items-center"
        >
          <motion.h1 className="text-cyan-400 font-black tracking-tighter text-xl cursor-pointer">
            RIYANSH<span className="text-white">.DEV</span>
          </motion.h1>
          <div className="hidden md:flex gap-2 relative">
            {navLinks.map((link) => (
              <a 
                key={link.name} href={link.id}
                onMouseEnter={() => setHoveredNav(link.name)}
                onMouseLeave={() => setHoveredNav(null)}
                className="relative px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-300 z-10 hover:text-cyan-400"
              >
                {link.name}
                {hoveredNav === link.name && (
                  <motion.div layoutId="nav-pill" className="absolute inset-0 bg-white/10 rounded-full -z-10" transition={{ type: "spring", bounce: 0.2 }} />
                )}
              </a>
            ))}
          </div>
        </motion.nav>
      </div>

      {/* 3. HERO SECTION */}
      <section id="about" className="relative pt-56 pb-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8 z-40">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-400 text-xs font-bold uppercase">
            <Award size={14} /> IIT Guwahati Certified Developer
          </motion.div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none">
            RIYANSH <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">PANDEY</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-md leading-relaxed">
            Crafting premium digital experiences with 2.5 years of corporate expertise.
          </p>
          <div className="flex items-center gap-5">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#contact-form" className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-full flex items-center gap-2">
              Let's Connect <ChevronRight size={18}/>
            </motion.a>
          </div>
        </div>

        <motion.div 
            initial={{ opacity: 0, scale: 0.5 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="relative group z-40"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000 animate-pulse"></div>
          <motion.div 
            animate={{ y: [0, -25, 0] }} 
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }} 
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-1.5 border border-white/10 bg-[#020617] overflow-hidden"
          >
            <img 
                src="/pp4.png" 
                className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110" 
                alt="Riyansh" 
            />
          </motion.div>
        </motion.div>
      </section>

      {/* 4. JOURNEY SECTION */}
      <section id="journey" className="max-w-6xl mx-auto px-6 py-40 relative">
        <div className="text-center mb-32">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-blue-600">Evolution</span>
          </motion.h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 md:-translate-x-1/2 overflow-hidden">
            <motion.div 
              style={{ scaleY: useSpring(useTransform(scrollY, [800, 2500], [0, 1]), { stiffness: 100, damping: 30 }) }}
              className="w-full h-full bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-600 origin-top shadow-[0_0_15px_#22d3ee]"
            />
          </div>

          {[
            { year: "2011-12", title: "The Average Genius", desc: "Class 6 se 10 tak, main wo bacha tha jo shanti se top 3 mein baithta tha. Dimaag mein hamesha logic chalta tha.", icon: "🎒", align: "left" },
            { year: "2016-18", title: "Science & Reality", desc: "11th-12th mein Science li toh duniya dekhne ka nazariya badal gaya. Atoms se lekar Algorithms tak ka safar.", icon: "🔬", align: "right" },
            { year: "College", title: "The Hard Reset", desc: "C-Language ne pehli baar rulaaya, par wahi se seekha ki coding dimaag se nahi, 'zidd' se hoti hai.", icon: "💻", align: "left" },
            { year: "Now", title: "Corporate Warrior", desc: "2.5 Years of Experience. IIT Guwahati Certified. Ab main sirf codes nahi likhta, main digital solutions craft karta hoon.", icon: "🚀", align: "right" }
          ].map((item, idx) => (
            <div key={idx} className={`relative flex items-center justify-between mb-40 w-full ${item.align === "right" ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -10 }}
                className="w-full md:w-[45%] p-8 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-xl group cursor-default"
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{item.icon}</span>
                  <div>
                    <h4 className="text-cyan-400 font-black text-sm uppercase tracking-widest">{item.year}</h4>
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
              <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 z-50">
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} className="w-full h-full bg-[#020617] border-4 border-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.6)]">
                  <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                </motion.div>
              </div>
              <div className="hidden md:block w-[45%]" />
            </div>
          ))}
        </div>

        {/* TO BE CONTINUED */}
        <div className="relative mt-32 flex flex-col items-center">
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: 200, opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="w-[2px] bg-gradient-to-b from-purple-600 via-cyan-500 to-transparent shadow-[0_0_30px_#22d3ee]"
            />
            <div className="mt-12 text-center">
              <h3 className="text-3xl md:text-5xl font-black italic tracking-widest text-cyan-400 uppercase">...TO BE CONTINUED</h3>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }} className="mt-10 inline-block p-4 border border-cyan-500/30 rounded-full">
                <Cpu size={40} className="text-cyan-400" />
              </motion.div>
            </div>
        </div>
      </section>

      {/* 5. SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-32 border-t border-white/5">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4"><Cpu className="text-cyan-400" /> Technical Arsenal</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <motion.div 
              key={s} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, backgroundColor: "rgba(34, 211, 238, 0.1)", borderColor: "rgba(34, 211, 238, 0.4)" }}
              className="p-8 border border-white/5 rounded-3xl text-center bg-white/5 font-bold text-slate-300 transition-all cursor-default"
            >
              {s}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. PROJECTS SECTION */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-32 border-t border-white/5">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-16 tracking-tighter">Real-World <span className="text-cyan-400">Impact</span></h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div 
              key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent hover:border-cyan-500/30 transition-all duration-500"
            >
              <span className="absolute top-4 right-8 text-8xl font-black text-white/[0.03] pointer-events-none group-hover:text-cyan-500/10">0{i + 1}</span>
              <div className="flex flex-col h-full relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl bg-white/5 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/10 group-hover:border-cyan-500/50 transition-colors">{p.icon}</span>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500/70">{p.category}</span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors italic">{p.title}</h3>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed italic">"{p.desc}"</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {p.tech.map(t => <span key={t} className="text-[9px] uppercase tracking-tighter font-black bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-md border border-cyan-500/20">{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. FUNNY CONTACT FORM */}
      <section id="contact-form" className="max-w-5xl mx-auto px-6 py-40 relative">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">Stop <span className="text-cyan-400 font-outline-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Ghosting</span></h2>
          <div className="h-10">
            <AnimatePresence mode="wait">
                <motion.p 
                    key={activeField || "default"}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="text-cyan-400 font-black italic tracking-wide"
                >
                    {funnyPrompts[activeField || "default"]}
                </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-cyan-500/50 transition-all">
                <Ghost className="mb-4 text-slate-500 group-hover:text-cyan-400" />
                <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Status</h4>
                <p className="text-slate-400 text-xs">Open for new adventures & crazy ideas.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-cyan-500/50 transition-all">
                <MessageSquare className="mb-4 text-slate-500 group-hover:text-cyan-400" />
                <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">Response Time</h4>
                <p className="text-slate-400 text-xs">Usually responds faster than your ex.</p>
            </div>
          </div>

          <motion.div className="md:col-span-8 bg-white/5 border border-white/10 p-8 md:p-12 rounded-[3rem] backdrop-blur-xl relative">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input 
                    onFocus={() => setActiveField("name")} onBlur={() => setActiveField(null)}
                    required type="text" placeholder="Your Name" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-all" 
                />
                <input 
                    onFocus={() => setActiveField("email")} onBlur={() => setActiveField(null)}
                    required type="email" placeholder="Your Email" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-all" 
                />
              </div>
              <textarea 
                onFocus={() => setActiveField("message")} onBlur={() => setActiveField(null)}
                required rows={4} placeholder="Tell me something crazy..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-all resize-none" 
              />
              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3
                  ${formStatus === "success" ? "bg-green-500 text-white" : "bg-cyan-500 text-black hover:bg-cyan-400"}
                `}
              >
                {formStatus === "idle" ? "Launch Message" : formStatus === "sending" ? "Sending..." : "Sent! Party kab hai? 🎉"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 8. FOOTER */}
      {/* --- UPGRADED KINETIC FOOTER --- */}
<footer className="relative bg-white text-black pt-32 pb-10 rounded-t-[4rem] overflow-hidden">
  
  {/* 1. Scrolling Marquee Background */}
  <div className="absolute top-10 left-0 whitespace-nowrap opacity-[0.03] select-none pointer-events-none">
    <motion.h2 
      animate={{ x: [0, -1000] }} 
      transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      className="text-[15rem] font-black uppercase"
    >
      RIYANSH PANDEY RIYANSH PANDEY RIYANSH PANDEY RIYANSH PANDEY
    </motion.h2>
  </div>

  <div className="max-w-7xl mx-auto px-6 relative z-10">
    <div className="flex flex-col md:flex-row justify-between items-end gap-16 border-b border-black/10 pb-20">
      
      {/* Left: Big Call to Action */}
      <div className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 text-[10px] font-black uppercase tracking-widest"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> 
          Available for new opportunities
        </motion.div>
        
        <h2 className="text-7xl md:text-[10rem] font-black tracking-tighter leading-[0.8] uppercase">
          Ready to <br />
          <span className="text-cyan-500 italic">Elevate?</span>
        </h2>

        <div className="flex flex-col gap-2">
            <p className="text-sm font-bold uppercase tracking-widest opacity-40">Direct Line</p>
            <a href="mailto:riyanshpandey35@gmail.com" className="text-2xl md:text-4xl font-bold hover:text-cyan-500 transition-colors duration-300">
                riyanshpandey35@gmail.com
            </a>
        </div>
      </div>

      {/* Right: Socials & Location */}
      <div className="flex flex-col items-end gap-12">
        {/* Magnetic Social Icons */}
        <div className="flex gap-4">
          {[
            { icon: <FaLinkedin size={24} />, link: "#" },
            { icon: <FaGithub size={24} />, link: "#" },
            { icon: <Mail size={24} />, link: "#" }
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 flex items-center justify-center rounded-full border border-black/10 hover:bg-black hover:text-white transition-all duration-300"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

        {/* Location & Time */}
        <div className="text-right space-y-1">
            <p className="text-xs font-black uppercase tracking-widest opacity-40">Based in</p>
            <p className="text-lg font-bold">Delhi, India 🇮🇳</p>
            <p className="text-[10px] font-medium opacity-60">
                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })} GMT+5:30
            </p>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="flex flex-col md:flex-row justify-between items-center pt-10 gap-4">
      <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">
        © 2026 RIYANSH.DEV — ALL RIGHTS RESERVED
      </p>
      <motion.button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ y: -5 }}
        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-b-2 border-black pb-1"
      >
        Back to Top <ChevronRight size={14} className="-rotate-90" />
      </motion.button>
    </div>
  </div>

  {/* Fun Decoration: Large Ghost Icon that follows mouse slightly */}
  <motion.div 
    style={{ x: useSpring(useTransform(mouseX, [0, 2000], [-20, 20])), y: useSpring(useTransform(mouseY, [0, 2000], [-20, 20])) }}
    className="absolute -bottom-20 -left-20 opacity-[0.02] pointer-events-none"
  >
    <Ghost size={400} />
  </motion.div>
</footer>
    </div>
  );
}