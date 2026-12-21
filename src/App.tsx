import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'

/* ================= Verified company data (from Instagram @habatw1 bio & posts) ================= */
const PHONE1 = '+963 995 551 480'
const PHONE2 = '+963 995 551 485'
const WA_NUMBER = '963995551480'
const waLink = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
const IG = 'https://www.instagram.com/habatw1/'
const PROJECT_WA = waLink('مرحباً شركة هبطو للإنشاءات القابضة،\nأرغب بالاستفسار عن مشروع هبطو سيتي السكني وعروض التقسيط ابتداءً من 7,600$. شكراً لكم.')
const GENERAL_WA = waLink('مرحباً شركة هبطو للإنشاءات القابضة،\nأرغب بالاستفسار عن خدماتكم. شكراً لكم.')

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: .7, delay: i * .12, ease: [0.22, 1, 0.36, 1] as const },
  }),
}
function Reveal({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} custom={i}>
      {children}
    </motion.div>
  )
}

/* ================= Icons (inline SVG, single stroke style) ================= */
const Icon = ({ d, size = 24 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const I = {
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',
  pin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  building: 'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z M2 22h20 M9 6h1M9 10h1M9 14h1M14 6h1M14 10h1M14 14h1M10 22v-3h4v3Z',
  crane: 'M4 22V3 M4 6l16-2 M4 6v3 M20 4v4 M13 4l7 4 M13 8v5 M6 22h12 M10 13h6v4h-6z',
  road: 'M5 22 9 2 M19 22 15 2 M12 17v2M12 12v2M12 7v2',
  layers: 'm12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z M3 12l9 4.09a2 2 0 0 0 1.66 0L23 12M3 17l9 4.09a2 2 0 0 0 1.66 0L23 17',
  cube: 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z M3.3 7 12 12l8.7-5M12 22V12',
  ruler: 'M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z M7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2',
  shield: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z M9 12l2 2 4-4',
  gem: 'M6 3h12l4 6-10 12L2 9Z M11 3 8 9l4 13 4-13-3-6 M2 9h20',
  sun: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  check: 'M20 6 9 17l-5-5',
  arrow: 'M19 12H5 M12 19l-7-7 7-7',
  chevD: 'm6 9 6 6 6-6',
  chevR: 'm15 18-6-6 6-6',
  chevL: 'm9 18 6-6-6-6',
  x: 'M18 6 6 18M6 6l12 12',
  expand: 'M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 6v6l4 2',
  key: 'm21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4',
  home: 'm3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10',
  hardHat: 'M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-.6a8 8 0 0 0-6.4-6.1V4a2 2 0 1 0-4 0v4.9A8 8 0 0 0 3.6 15H3a1 1 0 0 0-1 1Z M10 10V4M14 10V4M10 18v-8M14 18v-8',
  sparkle: 'M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3Z',
  send: 'm22 2-7 20-4-9-9-4Z M22 2 11 13',
}
const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
)
const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
)

/* ================= Data ================= */
const SERVICES = [
  { icon: I.building, title: 'تنفيذ مشاريع البناء', desc: 'تنفيذ متكامل للمباني السكنية والتجارية من الأساسات حتى التسليم، وفق المواصفات الهندسية المعتمدة وبإشراف ميداني مستمر.' },
  { icon: I.road, title: 'البنية التحتية', desc: 'أعمال بنية تحتية مدروسة تخطط للنمو العمراني: طرقات وشبكات ومرافق تخدم المجتمعات السكنية لعقود قادمة.' },
  { icon: I.sparkle, title: 'الإكساء والتشطيبات', desc: 'إكساء متقن بتفاصيل مدروسة من مرحلة البناء حتى اللمسات الأخيرة — جودة تليق بمنزلك المستقبلي.' },
  { icon: I.gem, title: 'الواجهات الحجرية', desc: 'واجهات من حجر الحسفرجل السوري الأصيل تجمع بين الأناقة والمتانة، بأصالة الحجر السوري وتفاصيل متقنة.' },
  { icon: I.cube, title: 'التصميم الإنشائي 3D', desc: 'من المخططات الإنشائية ثنائية الأبعاد إلى النموذج ثلاثي الأبعاد، تتجسد الفكرة قبل أن تُبنى على الأرض.' },
  { icon: I.hardHat, title: 'الإشراف الهندسي', desc: 'لأن الإشراف الهندسي ليس مجرد حضور — هو أساس الدقة والجودة بالتنفيذ. مهندسونا في الموقع خطوة بخطوة.' },
]
const GALLERY = [
  { src: '/images/hero-generated.jpg', cap: 'مشروع هبطو سيتي السكني — أعزاز', cls: 'wide' },
  { src: '/images/interior-living.jpg', cap: 'تفاصيل الصالة — تشطيبات راقية', cls: 'tall' },
  { src: '/images/site-workers.jpg', cap: 'صبّات خرسانية بإشراف ميداني' },
  { src: '/images/project-crane.jpg', cap: 'مراحل التنفيذ والإنشاء' },
  { src: '/images/interior-2.jpg', cap: 'مساحات مدروسة لخصوصية أكبر', cls: '' },
  { src: '/images/site-concrete.jpg', cap: 'دقة التنفيذ في أدقّ التفاصيل' },
  { src: '/images/interior-3.jpg', cap: 'إضاءة وتهوية طبيعية أفضل' },
  { src: '/images/project-towers.jpg', cap: 'نمو عمراني متواصل' },
]
const POSTS = [
  { url: 'https://instagram.com/p/DhDct7JAF-h', img: '/images/site-concrete.jpg', date: '17 كانون الأول 2026', text: 'بوجود المهندس… الفرق واضح! لأن الإشراف الهندسي مو مجرد حضور، هو أساس الدقة والجودة بالتنفيذ لدى هبطو للإنشاءات القابضة.' },
  { url: 'https://instagram.com/p/DhA_lQTAhVp', img: '/images/project-crane.jpg', date: '16 كانون الأول 2026', text: 'أصالة الحجر السوري وأناقة التفاصيل — واجهات من حجر الحسفرجل تجمع بين الجمال والمتانة. جودة تُبنى بأدقّ التفاصيل.' },
  { url: 'https://instagram.com/p/Dgp6YK_RxO5', img: '/images/interior-living.jpg', date: '7 كانون الأول 2026', text: 'فرصة لتملّك شقتك بالتقسيط بقيمة 7,600$ ضمن مشروع هبطو سيتي السكني! للمعرفة تفاصيل العرض ونظام التقسيط راسلونا.' },
]
const FAQS = [
  { q: 'أين يقع مشروع هبطو سيتي السكني؟', a: 'يقع المشروع في أعزاز — مشروع هبطو، شارع الجامعة، وهو عنوان مقر الشركة أيضًا. للزيارة والاطلاع على التفاصيل تواصلوا معنا عبر واتساب أو الاتصال المباشر وسنرتب لكم موعدًا مناسبًا.' },
  { q: 'كيف يعمل نظام التقسيط للشقق؟', a: 'نوفر إمكانية تملّك شقتك بالتقسيط ابتداءً من 7,600$ ضمن مشروع هبطو سيتي السكني، مع خيارات تناسب السكن أو الاستثمار. راسلونا عبر واتساب لمعرفة تفاصيل العرض الحالي ونظام الدفعات.' },
  { q: 'ما المساحات المتوفرة في المشروع؟', a: 'يقدّم مشروع هبطو سيتي خيارات بمساحات متنوعة تناسب احتياجاتك، سواء للسكن أو للاستثمار، مع تخطيط مدروس للوجائب والمساحات يمنح خصوصية أكبر وتهوية وإضاءة طبيعية أفضل.' },
  { q: 'هل تتولون أعمال الإكساء والتشطيب كاملة؟', a: 'نعم، نحرص على جودة الإكساء ودقة التنفيذ من مرحلة البناء وحتى اللمسات الأخيرة، بما فيها الواجهات من حجر الحسفرجل السوري. يمكنكم طلب معاينة لأعمالنا أو مناقشة مشروعكم عبر واتساب.' },
  { q: 'كيف أطلب عرض سعر لمشروعي الخاص؟', a: 'املأ نموذج التواصل في أسفل الصفحة أو راسلنا مباشرة على واتساب +963 995 551 480 مع تفاصيل المشروع، وسنرد عليكم بخطوات الدراسة والتصميم الإنشائي والعرض المناسب.' },
]

/* Full-screen menu items — mapped to the site's real sections */
const MENU_ITEMS = [
  { label: 'الرئيسية', latin: 'HOME', desc: 'نبني اليوم… مدينة الغد', href: '#top', img: '/images/hero-generated.jpg', alt: 'مبنى مشروع هبطو سيتي عند الغسق' },
  { label: 'من نحن', latin: 'ABOUT US', desc: 'جودة تُبنى بأدقّ التفاصيل', href: '#about', img: '/images/site-workers.jpg', alt: 'فرق العمل في موقع الإنشاء' },
  { label: 'خدماتنا', latin: 'OUR SERVICES', desc: 'من المخطط إلى المفتاح', href: '#services', img: '/images/project-crane.jpg', alt: 'أعمال إنشاء بهيكل خرساني ورافعة' },
  { label: 'هبطو سيتي السكني', latin: 'OUR PROJECTS', desc: 'شقق بالتقسيط ابتداءً من 7,600$', href: '#project', img: '/images/interior-living.jpg', alt: 'صالة مشروع هبطو سيتي بتشطيبات راقية' },
  { label: 'كيف نعمل', latin: 'OUR APPROACH', desc: 'أربع خطوات حتى استلام المفتاح', href: '#process', img: '/images/site-concrete.jpg', alt: 'إشراف هندسي على أعمال خرسانية' },
  { label: 'تواصل معنا', latin: 'CONTACT US', desc: 'لنبنِ معًا مشروعك القادم', href: '#contact', img: '/images/interior-2.jpg', alt: 'مساحة سكنية مشرقة بتشطيبات متقنة' },
]

/* ================= App ================= */
export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(0)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const wasMenuOpenRef = useRef(false)
  const reduceMotion = useReducedMotion()
  const closeMenu = () => setMenuOpen(false)

  const easeOut = [0.22, 1, 0.36, 1] as const
  const easeMenu = [0.76, 0, 0.24, 1] as const
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: reduceMotion ? 0 : .45, ease: easeMenu, staggerChildren: reduceMotion ? 0 : .07, delayChildren: reduceMotion ? 0 : .15 },
    },
    exit: {
      opacity: 0,
      transition: { duration: reduceMotion ? 0 : .3, ease: easeMenu },
    },
  }
  const menuItemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 38 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : .6, ease: easeOut } },
    exit: { opacity: 0, y: reduceMotion ? 0 : 14, transition: { duration: reduceMotion ? 0 : .16 } },
  }
  const menuListVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduceMotion ? 0 : .075 } },
    exit: {},
  }
  const [lbIndex, setLbIndex] = useState<number | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [form, setForm] = useState({ name: '', phone: '', interest: 'شقة في مشروع هبطو سيتي', message: '' })
  const [sent, setSent] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const { scrollYProgress: pageProgress } = useScroll()
  const progressScale = useSpring(pageProgress, { stiffness: 90, damping: 25, mass: .4 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lbIndex === null) return
      if (e.key === 'Escape') setLbIndex(null)
      if (e.key === 'ArrowLeft') setLbIndex((lbIndex + 1) % GALLERY.length)
      if (e.key === 'ArrowRight') setLbIndex((lbIndex - 1 + GALLERY.length) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = lbIndex !== null ? 'hidden' : ''
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lbIndex])

  /* Full-screen menu: scroll lock, focus in/out, preload previews */
  useEffect(() => {
    if (menuOpen) {
      wasMenuOpenRef.current = true
      document.body.style.overflow = 'hidden'
      document.body.classList.add('menu-open')
      MENU_ITEMS.forEach(item => { const im = new Image(); im.src = item.img })
      const t = setTimeout(() => {
        overlayRef.current?.querySelector<HTMLElement>('.menu-link')?.focus({ preventScroll: true })
      }, reduceMotion ? 0 : 500)
      return () => clearTimeout(t)
    }
    document.body.style.overflow = ''
    document.body.classList.remove('menu-open')
    if (wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false
      burgerRef.current?.focus({ preventScroll: true })
    }
  }, [menuOpen, reduceMotion])

  /* Menu keyboard support: Escape closes, Tab stays trapped inside */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setMenuOpen(false); return }
      if (e.key !== 'Tab') return
      const overlayItems = overlayRef.current
        ? Array.from(overlayRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : []
      const focusables = [burgerRef.current, ...overlayItems].filter((el): el is HTMLElement => !!el)
      if (!focusables.length) return
      const idx = focusables.indexOf(document.activeElement as HTMLElement)
      if (e.shiftKey && idx <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus({ preventScroll: true }) }
      else if (!e.shiftKey && idx === focusables.length - 1) { e.preventDefault(); focusables[0].focus({ preventScroll: true }) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const submitForm = (e: FormEvent) => {
    e.preventDefault()
    const text = `طلب استفسار عبر موقع هبطو للإنشاءات\n──────────────\nالاسم: ${form.name}\nرقم الهاتف: ${form.phone}\nالموضوع: ${form.interest}\nالرسالة:\n${form.message || '—'}`
    window.open(waLink(text), '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 6000)
  }

  const navLinks = [
    { href: '#about', label: 'من نحن' },
    { href: '#services', label: 'خدماتنا' },
    { href: '#project', label: 'هبطو سيتي' },
    { href: '#gallery', label: 'المعرض' },
    { href: '#contact', label: 'تواصل معنا' },
  ]

  return (
    <>
      <motion.div className="progress-top" style={{ scaleX: progressScale, width: '100%' }} />

      {/* ---------- NAV ---------- */}
      <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="nav-inner">
            <a href="#top" className="brand" aria-label="شركة هبطو للإنشاءات القابضة">
              <span className="brand-logo"><img src="/logo.jpg" alt="شعار شركة هبطو للإنشاءات القابضة" /></span>
              <span className="brand-text"><strong>هبطو للإنشاءات</strong><span>HABATO HOLDING</span></span>
            </a>
            <nav className="nav-links" aria-label="التنقل الرئيسي">
              {navLinks.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            </nav>
            <div className="nav-cta">
              <a className="nav-phone" href={`tel:${WA_NUMBER}`} aria-label="اتصل بنا">
                <Icon d={I.phone} size={17} /><span dir="ltr">{PHONE1}</span>
              </a>
              <button
                ref={burgerRef}
                type="button"
                className={`burger${menuOpen ? ' open' : ''}`}
                onClick={() => setMenuOpen(o => !o)}
                aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={menuOpen}
                aria-controls="site-menu-overlay"
              >
                <span className="burger-text">{menuOpen ? 'إغلاق' : 'القائمة'}</span>
                <span className="burger-lines" aria-hidden="true"><span /><span /><span /></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ---------- FULL-SCREEN MENU ---------- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu-overlay"
            ref={overlayRef}
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="القائمة الرئيسية"
            style={{ backgroundColor: '#1E0B28' }}
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="menu-pattern" aria-hidden="true" />
            <svg className="menu-towers" viewBox="0 0 320 560" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => {
                const heights = [330, 470, 250, 540, 210, 410, 300, 500, 230, 380, 280, 440]
                const h = heights[i]
                return <line key={i} x1={24 + i * 26} y1={560} x2={24 + i * 26} y2={560 - h} stroke="#C9B8D4" strokeWidth="9" />
              })}
            </svg>

            <div className="menu-inner">
              <div className="menu-nav-col">
                <motion.p className="menu-kicker" variants={menuItemVariants}>
                  شركة هبطو للإنشاءات القابضة <span dir="ltr">HABATO HOLDING</span>
                </motion.p>
                <motion.nav variants={menuListVariants} aria-label="أقسام الموقع">
                  <ul className="menu-list">
                    {MENU_ITEMS.map((item, idx) => (
                      <motion.li key={item.href} variants={menuItemVariants}>
                        <a
                          className={`menu-link${activeMenu === idx ? ' is-active' : ''}`}
                          href={item.href}
                          onClick={closeMenu}
                          onMouseEnter={() => setActiveMenu(idx)}
                          onFocus={() => setActiveMenu(idx)}
                        >
                          <span className="menu-idx">{String(idx + 1).padStart(2, '0')}</span>
                          <span className="menu-label-wrap">
                            <span className="menu-label">{item.label}</span>
                            <span className="menu-latin" dir="ltr">{item.latin}</span>
                            <span className="menu-line" aria-hidden="true" />
                          </span>
                          <span className="menu-arrow" aria-hidden="true"><Icon d={I.arrow} size={19} /></span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </motion.nav>
              </div>

              <motion.aside className="menu-preview" variants={menuItemVariants} aria-hidden="true">
                <div className="menu-preview-frame">
                  <div className="menu-preview-imgwrap">
                    <AnimatePresence initial={false}>
                      <motion.img
                        key={activeMenu}
                        src={MENU_ITEMS[activeMenu].img}
                        alt=""
                        initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.07 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : .45, ease: easeOut }}
                      />
                    </AnimatePresence>
                    <span className="menu-preview-tag">{MENU_ITEMS[activeMenu].desc}</span>
                  </div>
                </div>
                <div className="menu-preview-cap">
                  <strong>{MENU_ITEMS[activeMenu].label}</strong>
                  <span dir="ltr">{MENU_ITEMS[activeMenu].latin}</span>
                </div>
              </motion.aside>
            </div>

            <motion.div className="menu-foot" variants={menuItemVariants}>
              <div className="container menu-foot-inner">
                <div className="menu-foot-info">
                  <a href={`tel:${WA_NUMBER}`} className="f-phone-link" aria-label="اتصل بشركة هبطو">
                    <Icon d={I.phone} size={18} /><span className="f-phone" dir="ltr">{PHONE1}</span>
                  </a>
                  <a href={IG} target="_blank" rel="noreferrer" aria-label="حساب الشركة على إنستغرام">
                    <InstagramIcon size={18} /><span dir="ltr">@habatw1</span>
                  </a>
                  <span className="f-loc"><Icon d={I.pin} size={18} />أعزاز — مشروع هبطو، شارع الجامعة</span>
                </div>
                <a className="btn btn-primary menu-cta" href={GENERAL_WA} target="_blank" rel="noreferrer" onClick={closeMenu}>
                  ابدأ مشروعك <Icon d={I.arrow} size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- HERO ---------- */}
      <section className="hero" id="top" ref={heroRef}>
        <motion.div className="hero-bg" style={{ y: bgY }}>
          <img src="/images/hero-generated.jpg" alt="مبنى سكني حديث في مشروع هبطو سيتي بمدينة أعزاز عند الغسق" />
        </motion.div>
        <div className="hero-overlay" />
        <svg className="hero-lines" viewBox="0 0 300 600" fill="none" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={20 + i * 24} y1={600 - (i % 4) * 40} x2={20 + i * 24} y2={120 + (i % 3) * 60} stroke="#C9B8D4" strokeWidth="7" />
          ))}
        </svg>
        <div className="container">
          <div className="hero-content">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .15 }}>
              <span className="hero-badge"><span className="dot" /> أعزاز — شارع الجامعة · منذ سنوات من الخبرة في السوق المحلي</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .3 }}>
              نبني اليوم…<br /><span className="grad">مدينة الغد</span>
            </motion.h1>
            <motion.p className="hero-sub" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .5 }}>
              شركة هبطو للإنشاءات القابضة — مختصون في تنفيذ مشاريع البناء والبنية التحتية والإكساء، بجودة تُبنى بأدقّ التفاصيل وإشراف هندسي يصنع الفرق.
            </motion.p>
            <motion.div className="hero-ctas" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .68 }}>
              <a className="btn btn-primary" href="#project">اكتشف مشروع هبطو سيتي <Icon d={I.arrow} size={19} /></a>
              <a className="btn btn-ghost" href={PROJECT_WA} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> استفسر عن التقسيط</a>
            </motion.div>
            <motion.div className="hero-stats" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .85 }}>
              <div className="hero-stat"><strong>7,600$</strong><span>بدء التملك بالتقسيط</span></div>
              <div className="hero-stat"><strong>5 مجالات</strong><span>بناء · بنية تحتية · إكساء</span></div>
              <div className="hero-stat"><strong>100%</strong><span>إشراف هندسي ميداني</span></div>
            </motion.div>
          </div>
        </div>
        <a className="scroll-hint" href="#about" aria-label="مرر للأسفل"><span>اكتشف المزيد</span><span className="mouse"><span className="wheel" /></span></a>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <div key={copy} style={{ display: 'flex' }}>
              {['تنفيذ مشاريع البناء', 'بنية تحتية', 'إكساء وتشطيبات', 'واجهات حجر الحسفرجل السوري', 'تصميم إنشائي ثلاثي الأبعاد', 'إشراف هندسي ميداني', 'هبطو سيتي السكني'].map(t => (
                <span className="marquee-item" key={t}><Icon d={I.building} size={20} />{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- ABOUT ---------- */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid">
            <Reveal>
              <div className="about-media">
                <div className="about-badge-float"><strong>خبرة طويلة</strong><span>في السوق المحلي</span></div>
                <div className="about-img-main"><img src="/images/site-workers.jpg" alt="فرق العمل تنفذ صبّات خرسانية في موقع إنشاء" loading="lazy" /></div>
                <div className="about-img-small"><img src="/images/interior-living.jpg" alt="صالة سكنية فاخرة مكتملة التشطيب من أعمال الإكساء" loading="lazy" /></div>
              </div>
            </Reveal>
            <div className="about-copy">
              <Reveal><span className="eyebrow">من نحن</span></Reveal>
              <Reveal i={1}><h2 className="sec-title">جودة تُبنى <span className="hl">بأدقّ التفاصيل</span></h2></Reveal>
              <Reveal i={2}>
                <p>شركة <b>هبطو للإنشاءات القابضة</b> مقرّها أعزاز، ونتميّز بخبرة طويلة في السوق المحلي في تنفيذ مشاريع البناء والبنية التحتية والإكساء. من كل درجة نبنيها بإتقان، إلى كل لمسة أخيرة في منزلك المستقبلي — هدفنا واحد: بناء يليق بثقتكم.</p>
                <p>نخطط للعمران بمساحات مدروسة تمنح الخصوصية والتهوية والإضاءة الطبيعية الأفضل، وننفّذ بوجود المهندس في الموقع… لأن الفرق الحقيقي يبدأ من هناك.</p>
              </Reveal>
              <Reveal i={3}>
                <div className="check-list">
                  {['إشراف هندسي ميداني دائم', 'واجهات حجر الحسفرجل السوري', 'تصميم إنشائي ثنائي وثلاثي الأبعاد', 'إكساء متكامل حتى اللمسات الأخيرة'].map(t => (
                    <div className="check-item" key={t}><span className="ck"><Icon d={I.check} size={14} /></span>{t}</div>
                  ))}
                </div>
              </Reveal>
              <Reveal i={4}>
                <div className="about-sign">
                  <img src="/logo.jpg" alt="شعار شركة هبطو للإنشاءات القابضة HABATO Construction Holding Co." loading="lazy" />
                  <div>
                    <a className="btn btn-primary" href="#services">تعرّف على خدماتنا <Icon d={I.arrow} size={18} /></a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section className="section services-sec" id="services">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">خدماتنا</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">خبرة متكاملة، <span className="hl">من المخطط إلى المفتاح</span></h2></Reveal>
            <Reveal i={2}><p className="sec-desc">ستة مجالات عمل متكاملة تحت سقف واحد — هندسة وتصميم وتنفيذ وإكساء، بروح فريق واحد ورؤية موحّدة للجودة.</p></Reveal>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, idx) => (
              <Reveal key={s.title} i={idx % 3}>
                <article className="service-card">
                  <span className="service-num">{String(idx + 1).padStart(2, '0')}</span>
                  <div className="service-icon"><Icon d={s.icon} size={32} /></div>
                  <h3>{s.title}</h3><p>{s.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED PROJECT ---------- */}
      <section className="section project-sec" id="project">
        <div className="container">
          <div className="project-grid">
            <div className="project-copy">
              <Reveal><span className="eyebrow on-dark">مشروعنا الأبرز</span></Reveal>
              <Reveal i={1}><h2 className="sec-title">هبطو سيتي <span className="hl">السكني</span></h2></Reveal>
              <Reveal i={2}>
                <p>خطوة جديدة نحو اكتمال مشروع هبطو سيتي السكني في أعزاز — شقق بمساحات متنوعة تناسب السكن والاستثمار، ببناء متقن واهتمام بكل التفاصيل، من تركيب السقوف وفق المواصفات الهندسية المعتمدة إلى أدقّ لمسات الإكساء.</p>
                <div className="price-tag">
                  <span className="amount"><small>ابتداءً من</small> 7,600$</span>
                  <span>قيمة التملك بالتقسيط<br />ضمن مشروع هبطو سيتي</span>
                </div>
                <div className="project-feats">
                  {['مساحات متنوعة للسكن والاستثمار', 'وجائب مدروسة للخصوصية والإضاءة', 'صالات واسعة بتشطيبات راقية', 'تنفيذ وفق مواصفات هندسية معتمدة'].map(t => (
                    <div className="check-item" key={t}><span className="ck"><Icon d={I.check} size={14} /></span>{t}</div>
                  ))}
                </div>
                <div className="progress-box">
                  <div className="row"><span>تقدّم أعمال المشروع</span><span>مراحل متقدمة — تركيب السقف الثاني</span></div>
                  <div className="progress-bar"><motion.div className="progress-fill" initial={{ width: 0 }} whileInView={{ width: '68%' }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }} /></div>
                </div>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <a className="btn btn-primary" href={PROJECT_WA} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> اسأل عن التقسيط الآن</a>
                  <a className="btn btn-ghost" href="#gallery">شاهد صور المشروع</a>
                </div>
              </Reveal>
            </div>
            <Reveal i={1}>
              <div className="project-media">
                <div className="frame"><img src="/images/interior-living.jpg" alt="صالة مشروع هبطو سيتي السكني بتشطيبات فاخرة" loading="lazy" /></div>
                <div className="float-card">
                  <span className="fc-icon"><Icon d={I.key} size={26} /></span>
                  <div><strong>شقتك بالتقسيط</strong><span>ابتداءً من 7,600$ — راسلنا للتفاصيل</span></div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="timeline">
            {[
              { date: '14 كانون الأول 2026', text: 'خطوة جديدة نحو الاكتمال: تركيب السقف الثاني لمشروع هبطو سيتي السكني وفق المواصفات الهندسية المعتمدة.' },
              { date: '15 كانون الأول 2026', text: 'الجودة تبدأ من أدقّ التفاصيل — مشروع هبطو سيتي السكني: بناء متقن واهتمام بكل التفاصيل، من كل درجة نبنيها بإتقان.' },
              { date: '9 كانون الأول 2026', text: 'جولة داخل تفاصيل الصالة ضمن مشروع هبطو سيتي السكني — إكساء متقن وتفاصيل مدروسة وجودة تليق بمنزلك المستقبلي.' },
            ].map((t, i) => (
              <Reveal key={t.date} i={i}><div className="tl-card"><div className="date">{t.date}</div><p>{t.text}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section className="section" id="gallery">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">معرض الأعمال</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">من الموقع… <span className="hl">إلى بيت العمر</span></h2></Reveal>
            <Reveal i={2}><p className="sec-desc">لقطات من مراحل التنفيذ والتشطيب تجسّد فلسفتنا: دقة في البناء، وأناقة في التفاصيل. انقر على أي صورة لتكبيرها.</p></Reveal>
          </div>
          <div className="gallery-grid">
            {GALLERY.map((g, idx) => (
              <Reveal key={g.src + idx} i={idx % 4} className={`g-item ${g.cls}`}>
                <div style={{ height: '100%' }} onClick={() => setLbIndex(idx)} role="button" tabIndex={0} aria-label={g.cap}
                  onKeyDown={e => { if (e.key === 'Enter') setLbIndex(idx) }}>
                  <img src={g.src} alt={g.cap} loading="lazy" style={{ height: '100%' }} />
                  <div className="g-cap"><span>{g.cap}</span><Icon d={I.expand} size={20} /></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY US ---------- */}
      <section className="section why-sec" id="why">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">لماذا هبطو؟</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">لأن الفرق… <span className="hl">يُبنى بالتفاصيل</span></h2></Reveal>
          </div>
          <div className="why-grid">
            {[
              { icon: I.hardHat, title: 'المهندس في الموقع', desc: 'بوجود المهندس الفرق واضح — إشراف هندسي حقيقي أساسه الدقة والجودة في كل مرحلة تنفيذ.' },
              { icon: I.gem, title: 'أصالة الحجر السوري', desc: 'واجهات حجر الحسفرجل الأصيل تجمع بين الجمال والمتانة، وتفاصيل تليق بمكانة مشروعك.' },
              { icon: I.sun, title: 'مساحات مدروسة', desc: 'وجائب وتخطيط عمراني يمنح خصوصية أكبر، وتهوية وإضاءة طبيعية أفضل لكل وحدة سكنية.' },
              { icon: I.shield, title: 'تصميم إنشائي آمن', desc: 'وراء كل مبنى آمن تصميم إنشائي مدروس — من المخططات ثنائية الأبعاد إلى النموذج ثلاثي الأبعاد.' },
            ].map((w, i) => (
              <Reveal key={w.title} i={i}>
                <div className="why-card">
                  <div className="why-icon"><Icon d={w.icon} size={30} /></div>
                  <h3>{w.title}</h3><p>{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal i={1}>
            <div className="quote-band">
              <div>
                <blockquote>«الجودة تبدأ من أدقّ التفاصيل، ومن كل درجة نبنيها بإتقان»</blockquote>
                <cite>— شعارنا في مشروع هبطو سيتي السكني</cite>
              </div>
              <a className="btn btn-steel" href={GENERAL_WA} target="_blank" rel="noreferrer" style={{ flexShrink: 0, position: 'relative', zIndex: 1 }}>تحدث مع فريقنا <Icon d={I.arrow} size={18} /></a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section className="section" id="process" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">كيف نعمل</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">أربع خطوات… <span className="hl">حتى استلام المفتاح</span></h2></Reveal>
          </div>
          <div className="process-grid">
            {[
              { n: '01', t: 'دراسة وتخطيط', d: 'نستمع لاحتياجك وندرس الموقع والمساحات والوجائب بما يخدم الخصوصية والتهوية والإضاءة.' },
              { n: '02', t: 'تصميم إنشائي', d: 'مخططات إنشائية ثنائية الأبعاد ونموذج ثلاثي الأبعاد يحوّل الفكرة إلى رؤية واضحة قبل التنفيذ.' },
              { n: '03', t: 'تنفيذ وإشراف هندسي', d: 'تنفيذ وفق المواصفات المعتمدة مع مهندس حاضر في الموقع في كل مرحلة — من الأساسات حتى السقف الثاني.' },
              { n: '04', t: 'إكساء وتسليم', d: 'تشطيبات متقنة ولمسات أخيرة مدروسة، وتسليم بجودة تليق بمنزلك المستقبلي.' },
            ].map((s, i) => (
              <Reveal key={s.n} i={i}>
                <div className="step"><div className="step-num">{s.n}</div><h3>{s.t}</h3><p>{s.d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- INSTAGRAM ---------- */}
      <section className="section insta-sec" id="social">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">آخر منشوراتنا</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">تابعنا على <span className="hl">إنستغرام</span></h2></Reveal>
            <Reveal i={2}><p className="sec-desc">آخر تحديثات مشاريعنا ومراحل التنفيذ من حسابنا الرسمي <a href={IG} target="_blank" rel="noreferrer" style={{ color: 'var(--plum)', fontWeight: 800 }} dir="ltr">@habatw1</a></p></Reveal>
          </div>
          <div className="insta-grid">
            {POSTS.map((p, i) => (
              <Reveal key={p.url} i={i}>
                <a className="insta-card" href={p.url} target="_blank" rel="noreferrer">
                  <div className="thumb">
                    <img src={p.img} alt="منشور شركة هبطو للإنشاءات على إنستغرام" loading="lazy" />
                    <span className="ig-badge"><InstagramIcon size={20} /></span>
                  </div>
                  <div className="insta-body">
                    <div className="meta">{p.date} · @habatw1</div>
                    <p>{p.text}</p>
                    <span className="read">شاهد المنشور على إنستغرام <Icon d={I.arrow} size={16} /></span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section" id="faq" style={{ paddingTop: 30 }}>
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">أسئلة شائعة</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">كل ما تريد <span className="hl">معرفته</span></h2></Reveal>
          </div>
          <div className="faq-wrap">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} i={i}>
                <div className={`faq-item${openFaq === i ? ' open' : ''}`}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                    <span>{f.q}</span><span className="chev"><Icon d={I.chevD} size={17} /></span>
                  </button>
                  <motion.div className="faq-a" animate={{ maxHeight: openFaq === i ? 320 : 0 }}>
                    <p>{f.a}</p>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section className="section contact-sec" id="contact">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">تواصل معنا</span></Reveal>
            <Reveal i={1}><h2 className="sec-title">لنبنِ معًا… <span className="hl">مشروعك القادم</span></h2></Reveal>
            <Reveal i={2}><p className="sec-desc">للأسعار والتفاصيل والاستفسار عن مشروع هبطو سيتي أو تنفيذ مشروعك الخاص — راسلنا وسيرد عليك فريقنا.</p></Reveal>
          </div>
          <div className="contact-grid">
            <div>
              <Reveal>
                <div className="contact-info-card">
                  <span className="ci-icon"><Icon d={I.phone} size={26} /></span>
                  <div><h3>اتصل بنا مباشرة</h3>
                    <div className="phones">
                      <a href={`tel:${WA_NUMBER}`}>{PHONE1}</a>
                      <a href="tel:+963995551485">{PHONE2}</a>
                    </div>
                  </div>
                </div>
              </Reveal>
              <Reveal i={1}>
                <div className="contact-info-card">
                  <span className="ci-icon"><Icon d={I.pin} size={26} /></span>
                  <div><h3>موقعنا</h3><p>أعزاز — مشروع هبطو، شارع الجامعة<br />ريف حلب، سوريا</p></div>
                </div>
              </Reveal>
              <Reveal i={2}>
                <div className="contact-info-card">
                  <span className="ci-icon"><Icon d={I.home} size={26} /></span>
                  <div><h3>مشروع هبطو سيتي السكني</h3><p>شقق للسكن أو الاستثمار بمساحات متنوعة،<br />وفرصة تملّك بالتقسيط ابتداءً من 7,600$</p></div>
                </div>
              </Reveal>
              <Reveal i={3}>
                <div className="contact-info-card">
                  <span className="ci-icon" style={{ background: 'linear-gradient(135deg,#1FA855,#14703B)' }}><WhatsAppIcon size={26} /></span>
                  <div>
                    <h3>واتساب وإنستغرام</h3>
                    <p>أسرع طريقة للاستفسار وحجز موعد معاينة</p>
                    <div className="social-row">
                      <a className="social-btn wa" href={GENERAL_WA} target="_blank" rel="noreferrer" aria-label="واتساب"><WhatsAppIcon size={23} /></a>
                      <a className="social-btn ig" href={IG} target="_blank" rel="noreferrer" aria-label="إنستغرام"><InstagramIcon size={23} /></a>
                      <a className="social-btn call" href={`tel:${WA_NUMBER}`} aria-label="اتصال"><Icon d={I.phone} size={22} /></a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal i={1}>
              <form className="contact-form" onSubmit={submitForm}>
                <h3>أرسل لنا رسالتك</h3>
                <p>املأ النموذج وسيتم إرسال رسالتك مباشرة إلى واتساب الشركة — بدون انتظار.</p>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="f-name">الاسم الكامل *</label>
                    <input id="f-name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="مثال: محمد أحمد" />
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">رقم الهاتف *</label>
                    <input id="f-phone" required type="tel" dir="ltr" style={{ textAlign: 'right' }} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+963 ..." />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-interest">موضوع الاستفسار</label>
                  <select id="f-interest" value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}>
                    <option>شقة في مشروع هبطو سيتي</option>
                    <option>التقسيط وعروض التملك (ابتداءً من 7,600$)</option>
                    <option>تنفيذ مشروع بناء خاص</option>
                    <option>أعمال إكساء وتشطيب</option>
                    <option>واجهات حجرية</option>
                    <option>استفسار عام</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-msg">رسالتك</label>
                  <textarea id="f-msg" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="اكتب تفاصيل استفسارك هنا…" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <WhatsAppIcon size={20} /> إرسال عبر واتساب
                </button>
                <p className="form-note">بالضغط على إرسال سيتم فتح واتساب مع رسالة جاهزة إلى شركة هبطو.</p>
                <AnimatePresence>
                  {sent && (
                    <motion.div className="form-success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <Icon d={I.check} size={24} /> تم تجهيز رسالتك! أكمل الإرسال داخل واتساب وسنرد عليك قريبًا.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <span className="brand-logo" style={{ display: 'inline-flex' }}><img src="/logo.jpg" alt="شعار شركة هبطو للإنشاءات القابضة" /></span>
              <p>شركة هبطو للإنشاءات القابضة — مختصون في تنفيذ مشاريع البناء والبنية التحتية والإكساء في أعزاز، بخبرة طويلة في السوق المحلي وجودة تُبنى بأدقّ التفاصيل.</p>
              <div className="social-row" style={{ marginTop: 0 }}>
                <a className="social-btn ig" href={IG} target="_blank" rel="noreferrer" aria-label="إنستغرام"><InstagramIcon size={23} /></a>
                <a className="social-btn wa" href={GENERAL_WA} target="_blank" rel="noreferrer" aria-label="واتساب"><WhatsAppIcon size={23} /></a>
                <a className="social-btn call" href={`tel:${WA_NUMBER}`} aria-label="اتصال"><Icon d={I.phone} size={22} /></a>
              </div>
            </div>
            <div>
              <h4>روابط سريعة</h4>
              <ul>
                {navLinks.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                <li><a href="#faq">الأسئلة الشائعة</a></li>
              </ul>
            </div>
            <div>
              <h4>خدماتنا</h4>
              <ul>
                {SERVICES.map(s => <li key={s.title}><a href="#services">{s.title}</a></li>)}
              </ul>
            </div>
            <div>
              <h4>تواصل معنا</h4>
              <ul className="footer-contact">
                <li><Icon d={I.pin} size={19} /><span>أعزاز — مشروع هبطو، شارع الجامعة، سوريا</span></li>
                <li><Icon d={I.phone} size={19} /><a className="dir-ltr" href={`tel:${WA_NUMBER}`}>{PHONE1}</a></li>
                <li><Icon d={I.phone} size={19} /><a className="dir-ltr" href="tel:+963995551485">{PHONE2}</a></li>
                <li><Icon d={I.home} size={19} /><span>مشروع هبطو سيتي السكني — شقق بالتقسيط ابتداءً من 7,600$</span></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} شركة هبطو للإنشاءات القابضة. جميع الحقوق محفوظة.</span>
            <span className="en" dir="ltr">HABATO CONSTRUCTION HOLDING CO.</span>
          </div>
        </div>
      </footer>

      {/* ---------- FLOATING WHATSAPP ---------- */}
      <a className="wa-float" href={GENERAL_WA} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب"><WhatsAppIcon size={30} /></a>

      {/* ---------- LIGHTBOX ---------- */}
      <AnimatePresence>
        {lbIndex !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLbIndex(null)}>
            <button className="lb-close" aria-label="إغلاق" onClick={() => setLbIndex(null)}><Icon d={I.x} size={22} /></button>
            <button className="lb-nav next" aria-label="التالي" onClick={e => { e.stopPropagation(); setLbIndex((lbIndex + 1) % GALLERY.length) }}><Icon d={I.chevL} size={24} /></button>
            <motion.img key={lbIndex} src={GALLERY[lbIndex].src} alt={GALLERY[lbIndex].cap}
              initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .35 }}
              onClick={e => e.stopPropagation()} />
            <button className="lb-nav prev" aria-label="السابق" onClick={e => { e.stopPropagation(); setLbIndex((lbIndex - 1 + GALLERY.length) % GALLERY.length) }}><Icon d={I.chevR} size={24} /></button>
            <div className="lb-cap">{GALLERY[lbIndex].cap} · {lbIndex + 1} / {GALLERY.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
