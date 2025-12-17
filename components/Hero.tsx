'use client';
import SectionBackground from '@/components/SectionBackground';
import { getHeroConfig } from '@/lib/sections';
import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const [data, setData] = useState<{ title: string; subtitle: string } | null>(null);
  useEffect(() => {
    getHeroConfig().then((h) => setData({ title: h.title, subtitle: h.subtitle }));
  }, []);
  const { scrollY } = useScroll();
  const translateY = useTransform(scrollY, [0, 300], [0, -20]);
  return (
    <div style={{ position: 'relative', background: 'var(--bg-dark)' }}>
      <SectionBackground section="hero" />
      <motion.div style={{ y: translateY }}>
        <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
          <h1 style={{ fontSize: 'var(--font-hero)', margin: 0 }}>{data?.title}</h1>
          <p style={{ fontSize: 'var(--font-body)', color: 'var(--text-secondary-dark)' }}>{data?.subtitle}</p>
        </div>
      </motion.div>
    </div>
  );
}
