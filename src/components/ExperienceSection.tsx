import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCE_TIMELINE, CERTIFICATIONS, type CertificateItem } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, ExternalLink, ShieldCheck, CheckCircle2, X, ZoomIn, ShieldAlert } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const getTimelineIcon = (badge?: string) => {
    if (badge?.includes('Microsoft')) {
      return <Award className="w-5 h-5 text-amber-400" />;
    }
    if (badge?.includes('Hackathon') || badge?.includes('Security')) {
      return <ShieldAlert className="w-5 h-5 text-amber-400" />;
    }
    if (badge === 'Education') {
      return <GraduationCap className="w-5 h-5 text-amber-400" />;
    }
    return <ShieldCheck className="w-5 h-5 text-amber-400" />;
  };

  return (
    <section id="experience" className="relative py-24 w-full overflow-hidden bg-[#050505]">
      {/* Ambient background light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
            <span className="w-8 h-[2px] bg-amber-500" />
            <span>Credentials & Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading">
            EDUCATION & <span className="text-gradient-amber">CERTIFICATIONS</span>
          </h2>
          <p className="text-sm text-neutral-400 max-w-lg mx-auto mt-3">
            Academic foundation at GLA University along with industry certifications and competitive hackathons.
          </p>
        </motion.div>

        {/* 1. FEATURED CERTIFICATES & CREDENTIALS SHOWCASE */}
        <div className="mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-6">
            <Award className="w-4 h-4" />
            <span>Official Certificates & Credentials</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert: CertificateItem, index: number) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group glass-card rounded-3xl p-6 border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Subtle Glow */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-amber-500/40 to-transparent group-hover:via-amber-400 transition-all" />

                <div>
                  {/* Category Badge & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>{cert.badgeText}</span>
                    </span>

                    <span className="text-xs font-mono text-neutral-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{cert.date}</span>
                    </span>
                  </div>

                  {/* Certificate Thumbnail Preview Frame */}
                  <div 
                    onClick={() => setSelectedCert(cert)}
                    className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden border border-neutral-800 group-hover:border-amber-500/40 mb-5 cursor-pointer bg-neutral-950"
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold">
                      <ZoomIn className="w-5 h-5 text-amber-400" />
                      <span>Click to inspect certificate</span>
                    </div>
                  </div>

                  {/* Title & Issuer */}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-heading mb-1 group-hover:text-amber-300 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-semibold text-amber-400/90 mb-3">
                    Issued by: {cert.issuer}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-neutral-300 font-normal leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  {/* Credential Code Badge if available */}
                  {cert.credentialId && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-mono text-amber-300 mb-4">
                      <span>Verification ID:</span>
                      <span className="font-bold text-white">{cert.credentialId}</span>
                    </div>
                  )}

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-0.5 rounded-md bg-neutral-900/80 border border-neutral-800 text-[11px] text-neutral-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Button */}
                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View Certificate</span>
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-neutral-400 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <span>Certiport Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. ACADEMIC & MILESTONE TIMELINE */}
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-8">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Journey & Milestones</span>
          </div>

          <div className="relative border-l border-amber-500/30 ml-4 sm:ml-8 space-y-8">
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <motion.div
                key={item.role + index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 sm:pl-10 group"
              >
                {/* Bullet Node */}
                <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#050505] border-2 border-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)] group-hover:scale-110 transition-transform">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                </div>

                {/* Timeline Card */}
                <div className="glass-card rounded-2xl p-6 border border-white/10 hover:border-amber-500/30 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.period}</span>
                    </div>

                    {item.badge && (
                      <span className="px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 shrink-0 mt-1">
                      {getTimelineIcon(item.badge)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white font-heading">
                        {item.role}
                      </h3>
                      <div className="text-xs font-semibold text-amber-400/90">
                        {item.organization}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 font-normal leading-relaxed mt-2 pt-2 border-t border-white/10">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* FULL RESOLUTION CERTIFICATE LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full rounded-3xl bg-[#0C0A09] border border-amber-500/30 p-6 sm:p-8 shadow-2xl shadow-amber-950/80 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white transition-colors cursor-pointer z-10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-4 pr-10">
                <span className="text-xs font-semibold uppercase text-amber-400 tracking-wider">
                  {selectedCert.badgeText}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-heading mt-1">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Issued by {selectedCert.issuer} • {selectedCert.date}
                </p>
              </div>

              {/* Full Image */}
              <div className="rounded-2xl overflow-hidden border border-neutral-800 max-h-[65vh] bg-black flex items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-full object-contain max-h-[65vh]"
                />
              </div>

              {selectedCert.credentialId && (
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300 font-mono">
                  <span>Verification Code: <strong className="text-amber-400">{selectedCert.credentialId}</strong></span>
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <span>Verify on Certiport</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
