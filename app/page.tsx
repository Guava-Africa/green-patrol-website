'use client'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import PatrolTeam from '@/public/20260507_101313.webp'
import { LuCctv, LuCheck, LuClipboardCheck, LuPawPrint, LuRadio, LuSearch, LuShield, LuShieldCheck, LuSiren, LuUserRoundCheck } from 'react-icons/lu'

export default function Home() {
  const green1 = '#0f4d36'
  const green2 = '#c8e6d4'

  // Professional icon components for services
  const serviceIcons = [
    <LuShield size={32} aria-hidden="true" color={green1} />,
    <LuSiren size={32} aria-hidden="true" color={green1} />,
    <LuSearch size={32} aria-hidden="true" color={green1} />,
    <LuUserRoundCheck size={32} aria-hidden="true" color={green1} />,
    <LuPawPrint size={32} aria-hidden="true" color={green1} />,
    <LuCctv size={32} aria-hidden="true" color={green1} />
  ]

  return (
    <div style={{
      margin: 0,
      padding: 0,
      backgroundColor: '#0a251a'
    }}>
      <Navbar />
      <main>

      <section className="home-hero">
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <p className="hero-location">Harare, Zimbabwe</p>
            <h1>Vigilant.<br /><span>Ready.</span></h1>
            <p className="hero-description">
              Professional personal and commercial risk management services.
              We proactively protect your family, business, organization and assets.
            </p>
            <div className="hero-actions">
              <Link href="/services" className="site-button">Explore our services</Link>
              <Link href="/contact" className="site-button site-button-outline">Contact us</Link>
            </div>
            <p className="hero-assurance"><LuShieldCheck aria-hidden="true" /> Licensed &amp; insured protection</p>
          </div>

          <figure className="home-hero-figure">
            <div className="home-hero-photo">
              <Image
                src={PatrolTeam}
                alt="Green Patrol officers in uniform at an industrial site"
                fill
                preload
                sizes="(max-width: 456px) calc(100vw - 40px), (max-width: 800px) 416px, (max-width: 1150px) 40vw, 464px"
              />
            </div>
            <figcaption>Green Patrol officers in the field</figcaption>
          </figure>
        </div>
      </section>
      <section className="home-section home-services">
        <div className="section-container">
          <header className="services-heading">
            <h2>Security <span>services</span></h2>
            <p>From commercial sites to personal VIP protection, tailored to your needs.</p>
          </header>

          <div className="home-services-grid">
            {[
              { title: 'Static Guards', desc: 'Visible, uniformed officers at your premises. Deterrence & immediate response.', icon: serviceIcons[0], tag: '24/7 presence' },
              { title: 'Armed Response', desc: 'Licensed tactical units for high-risk assets, banks, and valuable shipments.', icon: serviceIcons[1], tag: 'Rapid deployment' },
              { title: 'Investigations', desc: 'Professional investigative services including surveillance, background checks, and fraud investigations.', icon: serviceIcons[2], tag: 'Discreet operations' },
              { title: 'VIP Protection', desc: 'Executive protection specialists for celebrities, executives, and diplomats.', icon: serviceIcons[3], tag: 'Risk assessment' },
              { title: 'Canine Security', desc: 'Highly trained detection dogs for patrol, explosives & narcotics detection.', icon: serviceIcons[4], tag: 'Enhanced deterrence' },
              { title: 'Digital Surveillance', desc: '24/7 remote digital surveillance monitoring with instant alerts and rapid response coordination.', icon: serviceIcons[5], tag: 'Remote monitoring' }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="home-service-card"
              >
                <div className="service-card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="service-card-tag">{service.tag}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Risk Management Section */}
      <section className="home-section" style={{
        padding: 'clamp(60px, 8vw, 100px) clamp(20px, 5vw, 50px)',
        backgroundColor: 'var(--sand)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(40px, 5vw, 70px)',
          alignItems: 'center'
        }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span style={{
              background: green2,
              color: green1,
              padding: '0.2rem 1rem',
              borderRadius: '30px',
              fontWeight: '600',
              fontSize: '0.75rem',
              display: 'inline-block',
              marginBottom: '1rem'
            }}>
              MODERN RISK MANAGEMENT
            </span>
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 42px)',
              fontWeight: '700',
              color: '#1a1a1a',
              marginBottom: '20px',
              lineHeight: '1.2'
            }}>
              Protection That Works<br /><span style={{ color: green1 }}>With You, Not Against You</span>
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#2d3e35',
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              GreenPatrol blends old-school vigilance with cutting-edge technology. Our control room monitors
              live feeds, GPS-tracked patrols, and wearables to ensure rapid response times under 5 minutes.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, color: '#2d5a46' }}>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <LuCheck className="check-icon" size={18} aria-hidden="true" /> <span>Custom risk management plans for each client</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <LuCheck className="check-icon" size={18} aria-hidden="true" /> <span>Background-checked, trained & insured officers</span>
              </li>
              <li style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <LuCheck className="check-icon" size={18} aria-hidden="true" /> <span>Regular drills & continuous improvement</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}
          >
            <div style={{
              borderRadius: '28px',
              overflow: 'hidden',
              boxShadow: '0 15px 30px -12px rgba(0,0,0,0.15)',
              border: `1px solid ${green2}60`,
              background: '#ffffff'
            }}>
              <div style={{
                background: '#e9f3ef',
                padding: '1rem',
                textAlign: 'center'
              }}>
                <img src={'/20260507_101000.webp'} alt="Security Operations" style={{ width: '100%', borderRadius: '16px' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Operational Standards Section */}
      <section className="home-section" style={{
        padding: 'clamp(60px, 8vw, 100px) clamp(20px, 5vw, 50px)',
        backgroundColor: 'var(--paper)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <span style={{
              background: '#eef6f2',
              color: green1,
              padding: '0.25rem 1rem',
              borderRadius: '40px',
              fontWeight: '600',
              fontSize: '0.8rem',
              display: 'inline-block',
              marginBottom: '1rem'
            }}>
              OUR OPERATIONAL EXCELLENCE
            </span>
            <h2 style={{
              fontSize: 'clamp(36px, 5vw, 48px)',
              fontWeight: '700',
              color: '#1a1a1a',
              marginBottom: '20px'
            }}>
              How We Deliver <span style={{ color: green1 }}>World-Class Risk Management</span>
            </h2>
            <p style={{ fontSize: '18px', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
              From hiring to incident response — a systematic approach that guarantees your safety
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: 'clamp(25px, 3vw, 35px)'
          }}>
            {[
              { 
                title: 'Recruitment & Vetting', 
                desc: `All applicants are strictly vetted in coordination with ZR Police CID. The company prioritises mature, responsible and trustworthy personnel capable of representing Green Patrol professionally.`,
                icon: <LuSearch size={26} aria-hidden="true" color={green1} />,
                color: '#e8f0fe'
              },
              { 
                title: 'Training & Supervision', 
                desc: `Continuous training and disciplined supervision support strong presentation, site control, reporting quality and alignment with client expectations.`,
                icon: <LuClipboardCheck size={26} aria-hidden="true" color={green1} />,
                color: '#e6f4ea'
              },
              { 
                title: 'Communication & Response', 
                desc: `Green Patrol places high value on communication, timely operational updates, incident escalation and dependable client support.`,
                icon: <LuRadio size={26} aria-hidden="true" color={green1} />,
                color: '#fef7e0'
              },
              { 
                title: 'Risk Assessment Support', 
                desc: `Professional security surveys and risk assessments are available to help clients identify vulnerabilities and strengthen protection planning.`,
                icon: <LuShieldCheck size={26} aria-hidden="true" color={green1} />,
                color: '#fce8e6'
              }
            ].map((standard, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="home-standard-card"
                style={{
                  backgroundColor: 'white',
                  borderRadius: '28px',
                  padding: 'clamp(30px, 4vw, 40px)',
                  border: `1px solid #e9ecef`,
                  boxShadow: '0 5px 20px rgba(0,0,0,0.03)',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  width: '70px',
                  height: '70px',
                  background: standard.color,
                  borderRadius: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px'
                }}>
                  {standard.icon}
                </div>
                <h3 style={{
                  fontSize: 'clamp(22px, 3vw, 26px)',
                  fontWeight: '700',
                  color: green1,
                  marginBottom: '15px',
                  lineHeight: '1.3'
                }}>
                  {standard.title}
                </h3>
                <p style={{
                  color: '#4a5568',
                  lineHeight: '1.7',
                  fontSize: '0.95rem'
                }}>
                  {standard.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="home-section home-cta" style={{
        padding: 'clamp(60px, 8vw, 100px) clamp(20px, 5vw, 50px)',
        background: 'var(--dark-panel)',
        color: 'white',
        textAlign: 'center'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ maxWidth: '700px', margin: '0 auto' }}
        >
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: '700',
            marginBottom: 'clamp(20px, 3vw, 30px)'
          }}>
            Get in touch <span style={{ color: green2 }}>with us</span>
          </h2>
          <p style={{
            fontSize: 'clamp(16px, 2vw, 18px)',
            opacity: 0.9,
            marginBottom: 'clamp(30px, 4vw, 40px)',
            lineHeight: '1.6'
          }}>
            No obligation, just expert advice. We'll analyze your current setup and recommend improvements. 24/7 support guaranteed.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="site-button">Request consultation</Link>
            <a href="tel:+263242257156" className="site-button site-button-outline">Call +263 242 257 156</a>
          </div>
        </motion.div>
      </section>

      </main>
      <Footer />
    </div>
  )
}
