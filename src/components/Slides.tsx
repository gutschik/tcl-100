'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, User, Clock } from 'lucide-react'
import { SlideData } from '@/types'
import Image from 'next/image'
import clsx from 'clsx'

// --- Template A: Logo & Title (Hero) ---
export const TemplateA = ({ data }: { data: SlideData }) => {
  if (data.isHero) {
    return (
      <div className="slide-container flex flex-col items-center justify-center p-8 bg-[#f4ecd8] relative overflow-hidden">
        {/* Subtle background texture or overlay could go here */}
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]" />
        
        <motion.div 
          className="z-10 flex flex-col items-center text-center space-y-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {data.visualAssets?.image && (
            <div className="relative w-[500px] h-[500px] md:w-[800px] md:h-[600px] drop-shadow-2xl">
              <Image 
                src={data.visualAssets.image} 
                alt="100 Jahre TCL Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          )}
          <h1 className="text-6xl md:text-9xl font-display font-black text-[#5c4033] tracking-tighter uppercase drop-shadow-sm">
            {data.title}
          </h1>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="slide-container flex items-center justify-center p-8 bg-tcl-white relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] select-none pointer-events-none">
         <div className="text-[25rem] font-black leading-none text-tcl-black">100</div>
      </div>
      
      {data.visualAssets?.image && (
        <Image 
          src={data.visualAssets.image} 
          alt={data.title} 
          fill 
          className="object-cover opacity-30"
        />
      )}
      <motion.div 
        className="text-center space-y-8 max-w-4xl relative z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <span className="text-gray-600 uppercase tracking-widest font-display font-bold text-lg">
          {data.category}
        </span>
        <h1 className="text-6xl md:text-8xl font-display font-black leading-tight text-tcl-black drop-shadow-sm">
          {data.title}
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mt-12 bg-tcl-gray p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3">
            <Calendar className="w-8 h-8 text-tcl-orange" />
            <span className="text-2xl font-display font-bold">{data.date}</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200" />
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-tcl-orange" />
            <span className="text-2xl font-display font-bold">{data.time}</span>
          </div>
          <div className="hidden md:block w-px h-12 bg-gray-200" />
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-tcl-orange" />
            <span className="text-2xl font-display font-bold">{data.location}</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

// --- Template B: Agenda/Timeline Timeline ---
export const TemplateB = ({ data }: { data: SlideData }) => {
  return (
    <div className="slide-container p-12 md:p-24 bg-tcl-gray !overflow-y-auto">
      <motion.div 
        className="max-w-5xl mx-auto pb-24"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b-4 border-tcl-orange pb-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-tcl-black">{data.title}</h2>
            <p className="text-tcl-orange font-bold text-xl mt-2">{data.date}</p>
          </div>
          <div className="mt-4 md:mt-0">
             <span className="px-4 py-2 bg-tcl-green text-white font-display font-bold rounded-lg uppercase tracking-wider text-sm">Programmübersicht</span>
          </div>
        </div>

        <div className="space-y-6">
          {data.events?.map((event, idx) => (
            <motion.div 
              key={idx}
              className="flex items-center gap-8 bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition-all"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * idx }}
            >
              <div className="text-2xl md:text-3xl font-display font-black text-tcl-orange min-w-[120px] md:min-w-[150px]">
                {event.time}
              </div>
              <div className="h-16 w-1 bg-tcl-green/20 rounded-full hidden md:block" />
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-tcl-black leading-tight">{event.title}</h3>
                <div className="flex items-center gap-2 text-gray-400 mt-2 font-display uppercase tracking-widest text-[10px] md:text-xs">
                  <MapPin className="w-3 h-3 text-tcl-orange" />
                  <span>{event.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

// --- Template C: Detailed Event (Two Column or Media) ---
export const TemplateC = ({ data }: { data: SlideData }) => {
  return (
    <div className="slide-container flex flex-col md:flex-row p-0 bg-white relative">
      {/* Slide-wide background for Party Mode */}
      {data.isParty && data.visualAssets?.image && (
        <div className="absolute inset-0 z-0">
          <Image 
            src={data.visualAssets.image} 
            alt="Party Background" 
            fill 
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Media Side (Left) */}
      <motion.div 
        className={clsx(
          "w-full md:w-1/2 flex items-center justify-center relative overflow-hidden min-h-[40vh] md:min-h-screen z-10",
          data.isParty ? "bg-black/70" : "bg-tcl-green"
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {!data.isParty && data.visualAssets?.image ? (
          <Image 
            src={data.visualAssets.image} 
            alt={data.title} 
            fill 
            className="object-cover opacity-60 mix-blend-overlay"
          />
        ) : !data.isParty && (
          /* Decorative elements if no image and not party mode */
          <>
            <div className="absolute top-0 right-0 w-64 h-64 bg-tcl-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full mix-blend-soft-light filter blur-2xl opacity-10 -ml-20 -mb-20" />
          </>
        )}
        
        <div className="relative z-10 text-white p-12 space-y-6">
           <span className="px-4 py-1 bg-tcl-orange text-white font-bold rounded uppercase tracking-widest text-sm">
            {data.category}
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-black leading-tight drop-shadow-lg">
            {data.title}
          </h2>
          <div className="flex flex-col gap-4 text-white/90">
             <div className="flex items-center gap-3">
               <Clock className="w-6 h-6" />
               <span className="text-xl font-medium">{data.date} • {data.time} Uhr</span>
             </div>
             <div className="flex items-center gap-3">
               <MapPin className="w-6 h-6" />
               <span className="text-xl font-medium">{data.location}</span>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Content Side (Right) */}
      <motion.div 
        className={clsx(
          "w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center relative overflow-y-auto z-10",
          data.isParty ? "bg-white/90 backdrop-blur-sm" : "bg-white"
        )}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Subtle background decoration to avoid 'empty' look */}
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] select-none pointer-events-none">
           <div className="text-[20rem] font-black leading-none text-tcl-black">100</div>
        </div>

        <div className="relative z-10 space-y-16">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="h-px flex-1 bg-tcl-orange/30" />
               <h4 className="text-tcl-orange font-bold font-display uppercase tracking-widest text-sm">Event Details</h4>
            </div>
            <p className="text-3xl md:text-5xl font-display font-medium text-tcl-black leading-tight">
              &quot;{data.description}&quot;
            </p>
          </div>

          <div className="space-y-12">
            <div className="h-1 w-32 bg-tcl-green" />
            
            <div className="grid grid-cols-1 gap-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-tcl-gray rounded-2xl flex items-center justify-center border-2 border-tcl-orange shadow-inner overflow-hidden">
                   <User className="w-10 h-10 text-tcl-green" />
                </div>
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-1">Ansprechpartner / Gäste</p>
                  <p className="text-2xl md:text-3xl font-black font-display text-tcl-black">{data.speaker}</p>
                </div>
              </div>

               <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-tcl-gray rounded-2xl flex items-center justify-center border-2 border-tcl-green shadow-inner overflow-hidden">
                   <MapPin className="w-10 h-10 text-tcl-orange" />
                </div>
                <div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-1">Veranstaltungsort</p>
                  <p className="text-2xl md:text-3xl font-black font-display text-tcl-black">{data.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Branding accent */}
        <div className="absolute bottom-12 right-12 text-tcl-orange/20 font-display font-black text-2xl tracking-tighter">
          TCL 100 ANNIVERSARY
        </div>
      </motion.div>
    </div>
  )
}
