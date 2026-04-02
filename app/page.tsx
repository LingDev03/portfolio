'use client';

import React from 'react';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow max-w-6xl mx-auto px-6 w-full">
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <PortfolioSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

function Navbar() {
  return (
    <nav className="w-full max-w-6xl mx-auto px-6 py-6 flex justify-between items-center bg-background sticky top-0 z-50">
      <div className="text-2xl font-bold flex items-center gap-1">
        Jayden <span className="text-accent">Smith</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium">
        <a href="#services" className="hover:text-accent transition-colors">Services</a>
        <a href="#works" className="hover:text-accent transition-colors">Works</a>
        <a href="#resume" className="hover:text-accent transition-colors">Resume</a>
        <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
        <a href="#testimonials" className="hover:text-accent transition-colors">Testimonials</a>
        <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
      </div>
      <a href="#contact" className="bg-[#1a1a1a] hover:bg-[#333] transition-colors border border-[#333] text-white px-6 py-2.5 rounded-full text-sm font-medium hidden sm:block">
        Hire me!
      </a>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="py-20 flex flex-col-reverse lg:flex-row items-center gap-16">
      <div className="flex-1 flex flex-col items-start gap-6">
        <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
          Hi, I'm Jayden! <br/>
          <span className="text-accent">Creative Coder</span>
        </h1>
        <p className="text-gray-400 max-w-lg text-lg">
          I'm a passionate freelancer bringing you programming and design from the future. I am experienced in developing web and desktop applications including full front end design. This includes brand identity, graphics and illustrations.
        </p>
        <div className="flex gap-4 mt-4">
          <a href="#contact" className="bg-accent text-black px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-opacity-90 transition-opacity">
            Got a project? <ArrowRight size={18} />
          </a>
          <button className="bg-transparent border border-gray-600 px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-[#1a1a1a] transition-colors">
            Let's talk <Mail size={18} />
          </button>
        </div>

        <div className="flex items-center gap-4 mt-8">
          <span className="text-gray-400 text-sm">Follow me</span>
          <div className="h-px bg-gray-800 w-12"></div>
          <a href="#" className="p-2 border border-gray-800 rounded-full hover:border-accent hover:text-accent transition-colors"><FaTwitter size={18} /></a>
          <a href="#" className="p-2 border border-gray-800 rounded-full hover:border-accent hover:text-accent transition-colors"><FaGithub size={18} /></a>
          <a href="#" className="p-2 border border-gray-800 rounded-full hover:border-accent hover:text-accent transition-colors"><FaLinkedin size={18} /></a>
        </div>
      </div>

      <div className="flex-1 relative flex justify-center lg:justify-end">
        {/* Placeholder for the portrait */}
        <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden bg-gray-800 border-4 border-[#222]">
          <Image
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
            alt="Jayden Smith"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: '14', label: 'Years of Experience' },
    { value: '50+', label: 'Project Completed' },
    { value: '1.5K', label: 'Happy Clients' },
    { value: '14', label: 'Awards Won' },
  ];

  return (
    <section className="py-12 border-t border-b border-gray-800 flex flex-wrap justify-between gap-8">
      {stats.map((stat, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="text-5xl font-bold">{stat.value}</div>
          <div className="text-gray-400 text-sm max-w-[80px] leading-tight">{stat.label}</div>
        </div>
      ))}
    </section>
  );
}

function ServicesSection() {
  const services = [
    { num: '01', title: 'Branding Design', desc: 'We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.' },
    { num: '02', title: 'UI/UX Design', desc: 'We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.' },
    { num: '03', title: 'Web Design', desc: 'We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.' },
    { num: '04', title: 'App Design', desc: 'We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.' },
  ];

  return (
    <section id="services" className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">My Quality Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.</p>
      </div>

      <div className="flex flex-col">
        {services.map((service, i) => (
          <div key={i} className="group flex flex-col md:flex-row items-start md:items-center py-8 border-b border-gray-800 hover:bg-[#111] transition-colors gap-6 md:gap-12 relative cursor-pointer">
            <div className="text-accent text-2xl font-bold md:w-16">{service.num}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-black transition-all">
              <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useState } from 'react';

function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'UX/UI', 'Branding', 'Apps'];

  const projects = [
    { id: 1, title: 'Deloitte', category: 'Apps', img: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Newzealand', category: 'UX/UI', img: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Sebo Studio', category: 'UX/UI', img: 'https://images.unsplash.com/photo-1541506618330-7c369fc759b5?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Bikcraft', category: 'Branding', img: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&q=80&w=800' },
  ];

  const filteredProjects = activeTab === 'All' ? projects : projects.filter(p => p.category === activeTab);

  return (
    <section id="works" className="py-24">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-4xl font-bold mb-4">My Recent Works</h2>
          <p className="text-gray-400 max-w-2xl">We put your ideas and thus your wishes in the form of a unique web project that inspires you and you customers.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-12 overflow-x-auto pb-4 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-medium transition-colors ${activeTab === tab ? 'bg-accent text-black' : 'bg-transparent text-white border border-gray-800 hover:border-accent'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((item) => (
          <div key={item.id} className="group relative rounded-3xl overflow-hidden bg-gray-900 aspect-video border border-gray-800">
             <Image
               src={item.img}
               alt={item.title}
               fill
               className="object-cover transition-transform duration-500 group-hover:scale-105"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
               <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
               <p className="text-gray-300">{item.category} Design</p>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="resume" className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Experience */}
        <div>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-accent">★</span> My Experience
          </h2>
          <div className="flex flex-col gap-6">
             {[1, 2, 3].map(i => (
               <div key={i} className="bg-[#151515] p-8 rounded-2xl border border-gray-800 hover:border-accent transition-colors">
                 <div className="text-accent text-sm font-medium mb-2">2022 - Present</div>
                 <h3 className="text-2xl font-bold mb-1">Lead Developer</h3>
                 <p className="text-gray-400 text-sm">Blockqode</p>
               </div>
             ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <span className="text-accent">★</span> My Education
          </h2>
          <div className="flex flex-col gap-6">
             {[1, 2, 3].map(i => (
               <div key={i} className="bg-[#151515] p-8 rounded-2xl border border-gray-800 hover:border-accent transition-colors">
                 <div className="text-accent text-sm font-medium mb-2">2020 - 2022</div>
                 <h3 className="text-2xl font-bold mb-1">Computer Science</h3>
                 <p className="text-gray-400 text-sm">Harvard University</p>
               </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-[#151515] -mx-6 px-6 lg:-mx-24 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">My Client's Stories</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-16">Empowering people in new a digital journey with my super services</p>

        <div className="max-w-3xl mx-auto bg-[#1a1a1a] p-12 rounded-3xl relative">
           <div className="text-xl italic text-gray-300 mb-8">
             "Jayden was a real pleasure to work with and we look forward to working with him again. He's definitely the kind of designer you can trust with a project from start to finish."
           </div>
           <div className="flex items-center justify-center gap-4">
             <div className="w-16 h-16 rounded-full bg-gray-800 relative overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200"
                  alt="John Doe"
                  fill
                  className="object-cover"
                />
             </div>
             <div className="text-left">
               <div className="font-bold">John Doe</div>
               <div className="text-gray-500 text-sm">CEO of Acme Corp</div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#111] rounded-3xl my-24 p-8 lg:p-16 border border-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold mb-4">Let's work together!</h2>
          <p className="text-gray-400 mb-8">I design and code beautifully simple things and i love what i do. Just simple like that!</p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center text-accent"><Mail size={20} /></div>
              <div>
                <div className="text-gray-400 text-sm">Email</div>
                <div className="font-medium">hello@jayden.com</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center text-accent"><FaTwitter size={20} /></div>
              <div>
                <div className="text-gray-400 text-sm">Twitter</div>
                <div className="font-medium">@jaydencodes</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="First name" className="bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent transition-colors" />
              <input type="text" placeholder="Last name" className="bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent transition-colors" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="email" placeholder="Email address" className="bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent transition-colors" />
              <input type="tel" placeholder="Phone number" className="bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent transition-colors" />
            </div>
            <textarea placeholder="Message" rows={5} className="bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
            <button className="bg-accent text-black font-bold px-8 py-3 rounded-full w-full hover:bg-opacity-90 transition-opacity">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 bg-[#151515] text-center border-t border-gray-800">
      <div className="text-2xl font-bold flex items-center justify-center gap-1 mb-4">
        Jayden <span className="text-accent">Smith</span>
      </div>
      <p className="text-gray-500 text-sm">
        © 2024 All Rights Reserved by Jayden Smith
      </p>
    </footer>
  );
}
