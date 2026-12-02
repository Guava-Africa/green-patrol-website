'use client'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import OnSiteGuard from '@/public/profile/on-site-guard.webp'
import IndustrialGuard from '@/public/profile/industrial-guard.webp'
import DigitalSecurity from '@/public/profile/digital-security.webp'
import { LuCctv, LuPawPrint, LuSearch, LuShield, LuSiren, LuUserRoundCheck } from 'react-icons/lu'

export default function ServicesPage() {
    const green1 = '#0f4d36'
    const green2 = '#c8e6d4'

    const services = [
        {
            title: 'Static Guards',
            desc: 'Professional on-site security personnel for constant vigilance at your location. Our guards are trained to monitor, report, and respond to any security concerns.',
            icon: <LuShield size={32} aria-hidden="true" color={green1} />,
            features: ['24/7 Presence', 'Access Control', 'Incident Reporting', 'Patrol Services']
        },
        {
            title: 'Armed Guards',
            desc: 'Highly trained armed professionals for high-risk security situations. Licensed and certified with extensive experience in threat assessment.',
            icon: <LuSiren size={32} aria-hidden="true" color={green1} />,
            features: ['Firearms Trained', 'Tactical Response', 'Risk Assessment', 'Emergency Protocols']
        },
        {
            title: 'Canine Security',
            desc: 'Trained K-9 units for enhanced detection and patrol capabilities. Dogs trained in explosive detection, tracking, and apprehension.',
            icon: <LuPawPrint size={32} aria-hidden="true" color={green1} />,
            features: ['Explosive Detection', 'Patrol K9', 'Search Operations', 'Handler Teams']
        },
        {
            title: 'VIP Protection',
            desc: 'Executive protection services for high-profile individuals and events. Personal security details trained in advance security protocols.',
            icon: <LuUserRoundCheck size={32} aria-hidden="true" color={green1} />,
            features: ['Close Protection', 'Route Security', 'Event Security', 'Advance Work']
        },
        {
            title: 'Investigations',
            desc: 'Professional investigative services designed to uncover facts, gather evidence, and support informed decision-making for businesses and individuals.',
            icon: <LuSearch size={32} aria-hidden="true" color={green1} />,
            features: ['Private Investigations', 'Surveillance Operations', 'Background Checks', 'Fraud Investigations']
        },
        {
            title: 'Digital Surveillance',
            desc: 'Monitoring support that improves visibility, escalation and response coordination. 24/7 surveillance with instant alert capabilities.',
            icon: <LuCctv size={32} aria-hidden="true" color={green1} />,
            features: ['Remote Monitoring', 'Motion Detection', 'Cloud Storage', 'Mobile Access']
        },
    ]

    const styles = {
        heroSection: {
            padding: '120px 20px 60px',
            background: 'var(--dark-panel)',
            color: 'white'
        },
        heroTitle: {
            fontSize: 'clamp(32px, 8vw, 52px)',
            fontWeight: '700',
            marginBottom: '20px',
            lineHeight: '1.2'
        },
        heroDescription: {
            fontSize: 'clamp(16px, 4vw, 18px)',
            opacity: 0.9,
            maxWidth: '700px',
            margin: '0 auto',
            padding: '0 15px'
        },
        servicesSection: {
            padding: 'clamp(40px, 8vw, 80px) clamp(20px, 5vw, 50px)'
        },
        servicesGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'clamp(20px, 3vw, 35px)',
            maxWidth: '1200px',
            margin: '0 auto'
        },
        serviceCard: {
            backgroundColor: 'var(--cream)',
            padding: 'clamp(25px, 5vw, 35px)',
            borderRadius: '20px',
            border: `1px solid ${green2}`,
            transition: 'all 0.3s ease',
            height: '100%',
            display: 'flex',
            flexDirection: 'column' as const,
            cursor: 'pointer'
        },
        serviceIcon: {
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'center'
        },
        serviceTitle: {
            fontSize: 'clamp(20px, 4vw, 22px)',
            color: green1,
            marginBottom: '15px',
            textAlign: 'center' as const,
            fontWeight: '700'
        },
        serviceDesc: {
            color: '#666',
            lineHeight: '1.7',
            marginBottom: '20px',
            fontSize: 'clamp(14px, 3vw, 15px)',
            textAlign: 'center' as const
        },
        ctaSection: {
            padding: 'clamp(40px, 8vw, 80px) clamp(20px, 5vw, 50px)',
            backgroundColor: 'var(--sand)',
            textAlign: 'center' as const
        },
        ctaTitle: {
            fontSize: 'clamp(24px, 6vw, 36px)',
            color: green1,
            marginBottom: '20px'
        },
        ctaText: {
            color: '#666',
            marginBottom: '30px',
            fontSize: 'clamp(14px, 3vw, 16px)',
            padding: '0 15px'
        },
        ctaButton: {
            background: green1,
            color: 'white',
            border: 'none',
            padding: 'clamp(12px, 3vw, 15px) clamp(30px, 6vw, 40px)',
            fontSize: 'clamp(14px, 3vw, 16px)',
            fontWeight: '600',
            borderRadius: '40px',
            cursor: 'pointer',
            width: 'fit-content',
            margin: '0 auto'
        }
    }

    const servicePhotos = [
        { image: OnSiteGuard, alt: 'Uniformed Green Patrol officer outside a commercial building', caption: 'Commercial guarding' },
        { image: IndustrialGuard, alt: 'Uniformed Green Patrol officer at a quarry', caption: 'Industrial site security' },
        { image: DigitalSecurity, alt: '', caption: 'Digital security' }
    ]

    // Responsive grid for mobile
    const getGridStyles = () => {
        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
            return {
                ...styles.servicesGrid,
                gridTemplateColumns: '1fr'
            }
        }
        return styles.servicesGrid
    }

    return (
        <div style={{
            fontFamily: 'inherit',
            margin: 0,
            padding: 0,
            backgroundColor: 'var(--paper)',
            overflowX: 'hidden'
        }}>
            <Navbar />

            {/* Hero Section */}
            <section className="interior-hero" style={styles.heroSection}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
                >
                    <h1 style={styles.heroTitle}>
                        OUR <span style={{ color: green2 }}>SERVICES</span>
                    </h1>
                    <p style={styles.heroDescription}>
                        Comprehensive security solutions tailored to meet your specific needs.
                        Each service is delivered by highly trained professionals.
                    </p>
                </motion.div>
            </section>

            {/* Services Grid - 3x3 on desktop */}
            <section style={styles.servicesSection}>
                <div className="profile-service-photos">
                    {servicePhotos.map(({ image, alt, caption }) => (
                        <figure key={caption}>
                            <Image
                                src={image}
                                alt={alt}
                                sizes="(max-width: 650px) 90vw, (max-width: 1300px) 30vw, 400px"
                            />
                            <figcaption>{caption}</figcaption>
                        </figure>
                    ))}
                </div>
                <div style={getGridStyles()}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                            className="service-detail-card"
                            style={styles.serviceCard}
                        >
                            <div style={styles.serviceIcon}>{service.icon}</div>
                            <h3 style={styles.serviceTitle}>{service.title}</h3>
                            <p style={styles.serviceDesc}>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={styles.ctaSection}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ maxWidth: '700px', margin: '0 auto' }}
                >
                    <h2 style={styles.ctaTitle}>
                        Need a Custom Solution?
                    </h2>
                    <p style={styles.ctaText}>
                        We can create a tailored security package for your specific requirements.
                    </p>
                    <Link href="/contact" style={{ textDecoration: 'none', display: 'inline-block' }}>
                        <motion.button
                            whileHover={{ scale: 1.05, backgroundColor: green2, color: green1 }}
                            whileTap={{ scale: 0.95 }}
                            style={styles.ctaButton}
                        >
                            CONTACT US
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

            <Footer />
        </div>
    )
}
