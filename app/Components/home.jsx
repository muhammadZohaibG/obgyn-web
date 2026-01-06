"use client";
import React, { useState, useEffect } from 'react';
import { Phone, Clock, Award, Users, Heart, Shield, Star, Facebook, Twitter, Instagram, Linkedin, BookOpen, MessageSquare, FlaskConical, Trophy, Target, Eye, Calendar, Newspaper } from 'lucide-react';
import Image from "next/image"

export default function HospitalHomePage({ onNavigate, isLoggedIn, onLogout }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen">
      {/* Navbar - Hidden when scrolled */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'opacity-0 pointer-events-none -translate-y-full' : 'opacity-100 bg-slate-900/80 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div
              className="flex items-center cursor-pointer"
              onClick={() => scrollToSection("home")}
            >
              <Image
                src="/logo.png"
                alt="OBGYNE HITEC-IMS Logo"
                width={40}
                height={40}
                priority
                className="rounded-full hover:scale-105 transition-transform"
              />

              <span className="ml-3 text-2xl font-bold tracking-wide text-slate-100 drop-shadow-sm">
                OBGYNE HITEC-IMS
              </span>




            </div>

            {/* Login Button */}
            <button
              onClick={() => onNavigate('login')}
              className="px-6 py-2 bg-teal-400 text-slate-900 rounded-lg font-semibold text-sm hover:bg-teal-500 transition-all shadow-lg hover:shadow-teal-400/50">
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Navigation Menu Box - Becomes fixed when scrolled */}
      <div className={`${scrolled ? 'fixed top-0' : 'fixed top-20'} left-0 right-0 z-40 bg-slate-800/95 backdrop-blur-sm border-b border-slate-700 transition-all duration-300`}>
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-between px-4 py-4">
            <button onClick={() => scrollToSection('home')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              About
            </button>
            <button onClick={() => scrollToSection('programs')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Programs
            </button>
            <button onClick={() => scrollToSection('resources')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Resources
            </button>
            <button onClick={() => scrollToSection('discussion')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Discussion
            </button>
            <button onClick={() => scrollToSection('research')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Research
            </button>
            <button onClick={() => scrollToSection('achievements')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Achievements
            </button>
            <button onClick={() => scrollToSection('contact')} className="px-5 py-2.5 text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-lg transition-all font-medium text-sm">
              Contact
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex flex-wrap justify-center gap-2 py-3">
            <button onClick={() => scrollToSection('home')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              About
            </button>
            <button onClick={() => scrollToSection('programs')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Programs
            </button>
            <button onClick={() => scrollToSection('resources')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Resources
            </button>
            <button onClick={() => scrollToSection('discussion')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Discussion
            </button>
            <button onClick={() => scrollToSection('research')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Research
            </button>
            <button onClick={() => scrollToSection('achievements')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Achievements
            </button>
            <button onClick={() => scrollToSection('contact')} className="px-4 py-2 text-sm text-slate-200 hover:text-teal-400 hover:bg-slate-700/50 rounded-md transition-all">
              Contact
            </button>
          </div>
        </div>
      </div>

      <section id="home" className="relative min-h-screen flex items-center justify-center pt-32">



        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Department of Obstetrics & Gynecology
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
            HITEC Institute of Medical Sciences - Excellence in Women's Healthcare
          </p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Providing comprehensive obstetric and gynecological care with state-of-the-art facilities and experienced faculty
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-teal-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-teal-400 rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group cursor-pointer">
              <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/hero.jpg"
                  alt="OBGYNE Department"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                About Our Department
              </h2>
              <div className="space-y-6">
                {[
                  'Recognized training center for FCPS Obstetrics & Gynecology',
                  'Fully equipped labor and delivery rooms with modern facilities',
                  'Dedicated gynecology OPD and ward with experienced consultants',
                  'Advanced fetal monitoring and ultrasound services',
                  'Comprehensive antenatal and postnatal care programs',
                  '24/7 emergency obstetric and gynecological services'
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start space-x-4 group cursor-pointer relative">
                    <div className="absolute -inset-2 bg-teal-400/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="flex-shrink-0 w-6 h-6 bg-teal-400 rounded-full flex items-center justify-center mt-1 group-hover:scale-125 group-hover:rotate-90 transition-all duration-300 relative z-10 group-hover:shadow-[0_0_12px_rgba(20,184,166,0.6)]">
                      <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-slate-300 text-lg group-hover:text-teal-400 group-hover:translate-x-2 transition-all duration-300 relative z-10">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Training Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Award, title: 'Postgraduate Programs', desc: 'FCPS and MD residency training in Obstetrics & Gynecology with comprehensive clinical exposure' },
              { icon: Users, title: 'House Officer Training', desc: 'Structured one-year house job program in OBGYN with rotations through labor ward, gynecology ward, and OPD' },
              { icon: Heart, title: 'MBBS Clinical Rotation', desc: 'Clinical training for medical students in obstetrics and gynecology as part of undergraduate curriculum' }
            ].map((program, idx) => (
              <div
                key={idx}
                className="bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-teal-400/50 hover:-translate-y-2 transition-all duration-300 border border-slate-700 hover:border-teal-400 cursor-pointer group"
              >
                <program.icon className="h-12 w-12 text-teal-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{program.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{program.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Educational Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: BookOpen, title: 'Communication Skills', desc: 'Develop effective doctor-patient communication and counseling techniques for obstetric and gynecological care' },
              { icon: Users, title: 'Clinical Skills', desc: 'Master essential clinical examination skills specific to obstetrics and gynecology practice' },
              { icon: Clock, title: 'History Taking', desc: 'Learn comprehensive obstetric and gynecological history taking protocols and documentation' },
              { icon: Shield, title: 'OSCE Preparation', desc: 'Objective Structured Clinical Examination practice stations for OBGYN specialty' },
              { icon: Award, title: 'MCQ Bank', desc: 'Extensive multiple choice questions covering all aspects of obstetrics and gynecology' },
              { icon: BookOpen, title: 'Case Studies', desc: 'Real-world clinical case discussions and management protocols in OBGYN' }
            ].map((resource, idx) => (
              <div
                key={idx}
                className="bg-slate-900 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-teal-400/50 hover:-translate-y-2 transition-all duration-300 border border-slate-700 hover:border-teal-400 cursor-pointer group"
              >
                <resource.icon className="h-12 w-12 text-teal-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{resource.title}</h3>
                <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{resource.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discussion Forum Section */}
      <section id="discussion" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Discussion Forum
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Connect with fellow residents, house officers, and medical students. Share cases, discuss management protocols, and learn from each other's experiences.
          </p>
          <div className="bg-slate-800 p-12 rounded-2xl shadow-2xl border border-slate-700 max-w-4xl mx-auto group hover:border-teal-400 transition-all">
            <MessageSquare className="h-24 w-24 text-teal-400 mb-6 mx-auto group-hover:scale-110 transition-transform duration-300" />
            <h3 className="text-2xl font-bold text-white mb-4">Academic Exchange Platform</h3>
            <p className="text-slate-400">Engage in evidence-based discussions, share research findings, and collaborate on complex clinical cases in obstetrics and gynecology</p>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Research & Publications
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group cursor-pointer">
              <div className="w-full h-96 bg-gradient-to-br from-teal-400 to-blue-600 rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <FlaskConical className="h-32 w-32 text-white opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Advancing Women's Healthcare</h3>
              <p className="text-slate-300 text-lg mb-6">
                Our department is committed to conducting meaningful research in obstetrics and gynecology. We encourage residents and students to participate in research activities and contribute to medical literature.
              </p>
              <div className="space-y-4">
                {[
                  'Active research projects in maternal-fetal medicine',
                  'Publications in national and international journals',
                  'Collaboration with leading teaching hospitals',
                  'Regular academic presentations and case conferences',
                  'Thesis supervision for postgraduate students'
                ].map((point, idx) => (
                  <div key={idx} className="flex items-start space-x-4 group cursor-pointer relative">
                    <div className="absolute -inset-2 bg-teal-400/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    <div className="flex-shrink-0 w-6 h-6 bg-teal-400 rounded-full flex items-center justify-center mt-1 group-hover:scale-125 group-hover:rotate-90 transition-all duration-300 relative z-10 group-hover:shadow-[0_0_12px_rgba(20,184,166,0.6)]">
                      <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-slate-300 text-lg group-hover:text-teal-400 group-hover:translate-x-2 transition-all duration-300 relative z-10">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Department Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Trophy, number: '500+', label: 'Successful Deliveries/Year' },
              { icon: Users, number: '50+', label: 'Trained Residents' },
              { icon: Award, number: '20+', label: 'Faculty Members' },
              { icon: Star, number: '100%', label: 'FCPS Pass Rate' }
            ].map((achievement, idx) => (
              <div
                key={idx}
                className="bg-slate-800 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-teal-400/50 hover:-translate-y-2 transition-all duration-300 border border-slate-700 hover:border-teal-400 text-center group cursor-pointer"
              >
                <achievement.icon className="h-16 w-16 text-teal-400 mb-4 mx-auto group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-4xl font-bold text-white mb-2">{achievement.number}</h3>
                <p className="text-slate-400 text-lg group-hover:text-teal-400 transition-colors">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl border border-slate-700 hover:border-teal-400 transition-all group">
              <div className="flex items-center mb-6">
                <Eye className="h-12 w-12 text-teal-400 mr-4 group-hover:scale-110 transition-transform duration-300" />
                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-teal-400 mb-3">HITEC-IMS Vision</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To become a center of excellence in medical education, producing competent healthcare professionals who contribute to the advancement of medical science and community health.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-teal-400 mb-3">OBGYN Department Vision</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To establish ourselves as a leading department in women's healthcare, providing comprehensive obstetric and gynecological services while training future specialists with excellence and compassion.
                  </p>
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl border border-slate-700 hover:border-teal-400 transition-all group">
              <div className="flex items-center mb-6">
                <Target className="h-12 w-12 text-teal-400 mr-4 group-hover:scale-110 transition-transform duration-300" />
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-teal-400 mb-3">HITEC-IMS Mission</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To provide quality medical education through innovative teaching methodologies, research opportunities, and clinical exposure, fostering ethical and compassionate healthcare professionals.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-teal-400 mb-3">OBGYN Department Mission</h3>
                  <p className="text-slate-300 leading-relaxed">
                    To deliver exceptional patient care in obstetrics and gynecology, advance medical education through innovative teaching, and conduct meaningful research that improves women's health outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events and News Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Events & News
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Events */}
            <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 hover:border-teal-400 transition-all group">
              <div className="flex items-center mb-6">
                <Calendar className="h-10 w-10 text-teal-400 mr-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-white">Upcoming Events</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                  <p className="text-teal-400 font-semibold mb-1">January 15, 2026</p>
                  <h4 className="text-white font-bold mb-2">Grand Rounds - High Risk Obstetrics</h4>
                  <p className="text-slate-400">Weekly academic session featuring case presentations and discussions</p>
                </div>
                <div className="p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                  <p className="text-teal-400 font-semibold mb-1">January 20, 2026</p>
                  <h4 className="text-white font-bold mb-2">CME Workshop</h4>
                  <p className="text-slate-400">Continuing medical education on recent advances in gynecology</p>
                </div>
              </div>
            </div>

            {/* News */}
            <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 hover:border-teal-400 transition-all group">
              <div className="flex items-center mb-6">
                <Newspaper className="h-10 w-10 text-teal-400 mr-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-white">Latest News</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                  <p className="text-teal-400 font-semibold mb-1">January 5, 2026</p>
                  <h4 className="text-white font-bold mb-2">New Faculty Appointment</h4>
                  <p className="text-slate-400">Welcome Dr. Sarah Ahmed as Associate Professor in OBGYN department</p>
                </div>
                <div className="p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                  <p className="text-teal-400 font-semibold mb-1">January 3, 2026</p>
                  <h4 className="text-white font-bold mb-2">Research Publication</h4>
                  <p className="text-slate-400">Department publishes study on maternal health outcomes in leading journal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Clinical Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { icon: Clock, title: 'Antenatal Care', desc: 'Comprehensive pregnancy monitoring and prenatal checkups' },
              { icon: Users, title: 'Gynecology OPD', desc: 'Expert consultation for all gynecological conditions' },
              { icon: Award, title: 'Labor & Delivery', desc: 'Modern labor rooms with 24/7 specialist availability' },
              { icon: Shield, title: 'Emergency Services', desc: 'Round-the-clock emergency obstetric care' }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-slate-900 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-teal-400/50 hover:-translate-y-2 hover:scale-105 transition-all duration-300 border border-slate-700 hover:border-teal-400 hover:bg-slate-800 cursor-pointer group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <feature.icon className="h-12 w-12 text-teal-400 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{feature.title}</h3>
                  <p className="text-slate-400 group-hover:text-slate-300 transition-colors">{feature.desc}</p>
                </div>
              </div>

            ))}

          </div>
        </div>
      </section>
      {/* Footer */}
      <footer id="contact" className="bg-slate-950 py-12 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="col-span-1">
              <div className="flex items-center mb-4">
                <Heart className="h-8 w-8 text-teal-400" />
                <span className="ml-2 text-xl font-bold text-white">HealthCare+</span>
              </div>
              <p className="text-slate-400">
                Providing exceptional healthcare services with compassion and expertise.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-slate-400 hover:text-teal-400 transition-colors">Home</button>
                <button onClick={() => scrollToSection('about')} className="block text-slate-400 hover:text-teal-400 transition-colors">About</button>
                <button onClick={() => scrollToSection('programs')} className="block text-slate-400 hover:text-teal-400 transition-colors">Programs</button>
                <button onClick={() => scrollToSection('research')} className="block text-slate-400 hover:text-teal-400 transition-colors">Research</button>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-bold mb-4">Contact</h3>
              <div className="space-y-2 text-slate-400">
                <p className="flex items-center"><Phone className="h-4 w-4 mr-2 text-teal-400" /> +1 (555) 123-4567</p>
                <p>info@healthcareplus.com</p>
                <p>123 Medical Center Dr, City</p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-white font-bold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors hover:scale-110 transform">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors hover:scale-110 transform">
                  <Twitter className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors hover:scale-110 transform">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors hover:scale-110 transform">
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 HealthCare+. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

