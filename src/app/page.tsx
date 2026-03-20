'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, LayoutGrid } from 'lucide-react'
import Image from 'next/image'
import programData from '@/data/program.json'
import { SlideData } from '@/types'
import { TemplateA, TemplateB, TemplateC } from '@/components/Slides'

export default function Home() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showTOC, setShowTOC] = useState(false)

  const slides = programData as SlideData[]

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isStarted) return
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        prevSlide()
      } else if (e.key === 'Escape') {
        setShowTOC(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isStarted, nextSlide, prevSlide])

  // Launch Screen
  if (!isStarted) {
    return (
      <main className="h-screen w-screen flex flex-col items-center justify-center bg-white overflow-hidden relative">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-tcl-orange/5 rounded-full filter blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-tcl-green/5 rounded-full filter blur-[80px]" />
        </div>

        <motion.div 
          className="z-10 flex flex-col items-center text-center space-y-12 max-w-4xl px-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96 mb-12 transform hover:scale-105 transition-transform duration-500">
            <Image 
              src="/TCL-100-logo.png" 
              alt="TCL 100 Logo" 
              fill 
              className="object-contain drop-shadow-2xl" 
              priority
            />
          </div>

          <div className="space-y-4">
             <h1 className="text-5xl md:text-7xl font-display font-black text-tcl-black leading-tight">
               100 Jahre TCL <br/>
               <span className="text-tcl-orange">Event Präsentation</span>
             </h1>
             <p className="text-2xl md:text-3xl font-display font-bold text-gray-500 tracking-widest mt-4">
               17. - 19. JULI 2026
             </p>
          </div>

          <motion.button 
            className="tcl-btn group flex items-center gap-4 py-6 px-12 text-2xl"
            onClick={() => setIsStarted(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Präsentation starten
            <Play className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Branding Footer */}
        <div className="absolute bottom-10 text-gray-400 font-display font-bold text-sm tracking-[0.4em] uppercase">
          Tennisclub Landsberg am Lech e.V.
        </div>
      </main>
    )
  }

  const currentSlideData = slides[currentSlide]

  return (
    <main className="h-screen w-screen bg-white relative overflow-hidden select-none">
      {/* Persistent Logo */}
      <div className="tcl-logo-fixed cursor-pointer" onClick={() => setIsStarted(false)}>
        <Image src="/TCL-100-logo.png" alt="TCL 100 Logo" width={100} height={100} className="object-contain" />
      </div>

      {/* Slide Navigation Overlay */}
      <div className="fixed bottom-10 right-10 z-50 flex items-center gap-6">
         <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-gray-200 shadow-lg flex items-center gap-6">
            <button 
              onClick={prevSlide} 
              className="p-3 hover:bg-tcl-orange hover:text-white rounded-full transition-all active:scale-90"
              title="Zurück"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <div className="font-display font-bold text-xl min-w-[60px] text-center text-tcl-black">
              {currentSlide + 1} / {slides.length}
            </div>
            <button 
              onClick={nextSlide} 
              className="p-3 hover:bg-tcl-orange hover:text-white rounded-full transition-all active:scale-90"
              title="Vorwärts"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
         </div>
         
         <button 
           onClick={() => setShowTOC(!showTOC)}
           className="p-5 bg-tcl-green text-white rounded-full shadow-lg hover:bg-tcl-orange transition-all hover:scale-110"
           title="Inhaltsverzeichnis"
         >
           <LayoutGrid className="w-8 h-8" />
         </button>
      </div>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-100 z-50">
        <motion.div 
          className="h-full bg-tcl-orange"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Main Slide Transition Container */}
      <AnimatePresence mode="wait">
        <motion.div
           key={currentSlideData.id}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.5, ease: "easeInOut" }}
           className="h-full w-full"
        >
          {currentSlideData.type === 'TEMPLATE_A' && <TemplateA data={currentSlideData} />}
          {currentSlideData.type === 'TEMPLATE_B' && <TemplateB data={currentSlideData} />}
          {currentSlideData.type === 'TEMPLATE_C' && <TemplateC data={currentSlideData} />}
        </motion.div>
      </AnimatePresence>

      {/* TOC (Table of Contents) Modal */}
      <AnimatePresence>
        {showTOC && (
          <motion.div 
            className="fixed inset-0 z-60 bg-tcl-black/95 flex items-center justify-center p-8 md:p-24"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(10px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          >
            <div className="max-w-6xl w-full">
              <div className="flex justify-between items-center border-b-2 border-tcl-orange pb-8 mb-12">
                <h2 className="text-4xl md:text-6xl font-display font-black text-white italic">Event-Übersicht</h2>
                <button 
                  onClick={() => setShowTOC(false)}
                  className="text-white hover:text-tcl-orange text-xl font-bold uppercase tracking-widest"
                >
                  Schließen
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {slides.map((slide, index) => (
                  <motion.div 
                    key={slide.id}
                    className={`p-6 rounded-2xl cursor-pointer transition-all border-2 ${currentSlide === index ? 'bg-tcl-orange border-tcl-orange text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}`}
                    onClick={() => {
                      setCurrentSlide(index)
                      setShowTOC(false)
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-70 mb-2">{slide.category || 'Slide'}</p>
                    <h4 className="text-xl md:text-2xl font-black font-display leading-tight">{slide.title}</h4>
                    <p className="mt-4 text-sm font-bold italic opacity-80">{slide.date}</p>
                    <div className="mt-6 flex items-center justify-end">
                       <span className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-tighter ${currentSlide === index ? 'bg-white text-tcl-orange' : 'bg-tcl-orange text-white'}`}>Slide {index + 1}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
