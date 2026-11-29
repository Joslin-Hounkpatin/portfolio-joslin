import { useState, useEffect } from 'react'
import translations from './translations'
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react'

const navigation = [
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'credentials', href: '#credentials' },
  { key: 'contact', href: '#contact' },
  {
    key: 'cv',
    href: `${import.meta.env.BASE_URL}CV-Joslin-Hounkpatin.pdf`,
    external: true,
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState('fr')
  const t = translations[language]

    useEffect(() => {
    const isFrench = language === 'fr'

    const seo = {
      fr: {
        title: 'Joslin Hounkpatin | Chef de projet IT & Digital',
        description: 'Joslin Hounkpatin, Chef de projet IT & Digital certifié PMI. Pilotage de projets, coordination PMO, développement web et automatisation.',
        locale: 'fr_FR',
      },
      en: {
        title: 'Joslin Hounkpatin | IT & Digital Project Manager',
        description: 'Joslin Hounkpatin, PMI-certified IT & Digital Project Manager. Project management, PMO coordination, web development and automation.',
        locale: 'en_US',
      },
    }

    const currentSEO = seo[language]

    document.title = currentSEO.title
    document.documentElement.lang = language

    const updateMeta = (selector, attribute, value) => {
      let element = document.querySelector(selector)

      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, selector.split('"')[1])
        document.head.appendChild(element)
      }

      element.setAttribute('content', value)
    }

    updateMeta('meta[name="description"]', 'name', currentSEO.description)
    updateMeta('meta[property="og:title"]', 'property', currentSEO.title)
    updateMeta('meta[property="og:description"]', 'property', currentSEO.description)
    updateMeta('meta[property="og:locale"]', 'property', currentSEO.locale)
    updateMeta('meta[name="twitter:title"]', 'name', currentSEO.title)
    updateMeta('meta[name="twitter:description"]', 'name', currentSEO.description)

  }, [language])


  const toggleLanguage = () => {
    setLanguage((current) => current === 'fr' ? 'en' : 'fr')
  }
  return (
    <main className="min-h-screen bg-[#F8F7F3]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 w-full border-b border-[#D8D6CE] bg-[#F8F7F3]/95 backdrop-blur-md">

  {/* CONTENU PRINCIPAL DE LA NAVIGATION */}
  <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-12 lg:px-20">

   {/* LOGO */}
<a
  href="#"
  aria-label="Accueil - Joslin Hounkpatin"
  className="group flex shrink-0 items-center gap-2"
>
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="34"
      height="34"
      stroke="#873F43"
      strokeWidth="1.5"
    />
    <path
      d="M12 9V22C12 25 10.5 27 8 27"
      stroke="#252622"
      strokeWidth="2"
      strokeLinecap="square"
    />
    <path
      d="M19 9V27M19 18H27M27 9V27"
      stroke="#873F43"
      strokeWidth="2"
      strokeLinecap="square"
    />
  </svg>
</a>

    {/* NAVIGATION DESKTOP */}
    <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
  {navigation.map((item) => (
    <a
      key={item.key}
      href={
  item.key === 'cv'
    ? `${import.meta.env.BASE_URL}${language === 'fr' ? 'CV-Joslin-Hounkpatin.pdf' : 'CV-Joslin-Hounkpatin-EN.pdf'}`
    : item.href
}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
     className="whitespace-nowrap cursor-pointer text-sm text-[#686760] transition-colors hover:text-[#873F43]" 
    >
      {item.key === 'cv' ? 'CV' : t.nav[item.key]}
    </a>
  ))}
</nav>

    {/* BOUTON CONTACT DESKTOP */}
    {/* ACTIONS À DROITE : CONTACT ET LANGUE */}
<div className="hidden shrink-0 items-center gap-4 lg:flex">

  <a
    href="mailto:joslinhounkpatin@gmail.com"
    className="inline-flex items-center gap-2 border border-[#D8D5CD] px-4 py-3 text-sm transition-all hover:border-[#873F43] hover:bg-[#873F43] hover:text-white"
  >
    {t.nav.contactButton}
    <ArrowUpRight size={16} />
  </a>
<button
  onClick={toggleLanguage}
  type="button"
    className="cursor-pointer text-xs font-semibold text-[#873F43]"
    aria-label="Changer de langue"
  >
    
  {language === 'fr' ? 'EN' : 'FR'}
</button>

</div>
    {/* LANGUE MOBILE ET TABLETTE */}
<button
  onClick={toggleLanguage}
  type="button"
  className="ml-auto text-xs font-semibold text-[#873F43] lg:hidden"
  aria-label="Changer de langue"
>
  {language === 'fr' ? 'EN' : 'FR'}
</button>
    {/* BOUTON MENU MOBILE ET TABLETTE */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="flex cursor-pointer items-center justify-center p-2 text-[#20211F] lg:hidden"
      aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={menuOpen}
      aria-controls="mobile-navigation"
    >
      {menuOpen ? <X size={25} /> : <Menu size={25} />}
    </button>

  </div>


  {/* MENU MOBILE ET TABLETTE */}
  {menuOpen && (
    <div
      id="mobile-navigation"
      className="absolute left-0 top-full z-50 max-h-[calc(100dvh-80px)] w-full overflow-y-auto border-b border-[#D8D6CE] bg-[#F8F7F3] px-6 py-6 shadow-lg lg:hidden"
    >

      <nav className="flex flex-col">

       {navigation.filter((item) => !item.external).map((item) => (
  <a
    key={item.key}
    href={item.href}
    onClick={() => setMenuOpen(false)}
    className="border-b border-[#D8D6CE] py-4 text-sm font-medium text-[#20211F] transition-colors hover:text-[#873F43]"
  >
    <span>{t.nav[item.key]}</span>
  </a>
))}

      </nav>

      <a
  href={`${import.meta.env.BASE_URL}${language === 'fr' ? 'CV-Joslin-Hounkpatin.pdf' : 'CV-Joslin-Hounkpatin-EN.pdf'}`}
  target="_blank"
  rel="noreferrer"
  onClick={() => setMenuOpen(false)}
  className="mt-6 flex items-center justify-between border border-[#D8D5CD] px-5 py-4 text-sm font-medium text-[#20211F] transition-colors hover:border-[#873F43] hover:text-[#873F43]"
>
  {t.nav.cv}
  <ArrowUpRight size={17} />
</a>
      <a
        href="mailto:joslinhounkpatin@gmail.com"
        onClick={() => setMenuOpen(false)}
        className="mt-6 flex items-center justify-between bg-[#873F43] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#713438]"
      >
        {t.nav.contactButton}
        <ArrowUpRight size={17} />
      </a>

    </div>
  )}

</header>

      {/* HERO */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-16 pt-8 sm:px-8 md:px-12 md:pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:px-20 lg:pt-12">

  {/* TEXTE */}
  <div className="min-w-0">

    <div className="mb-7 flex items-center gap-3">
      <span className="h-px w-9 bg-[#873F43]"></span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#873F43]">
         {t.hero. portfolio}
      </span>
    </div>

    <h1 className="max-w-3xl text-5xl font-medium leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">
      Joslin
      <br />
      <span className="font-editorial font-normal italic text-[#873F43]">
        Hounkpatin.
      </span>
    </h1>

    <h2 className="mt-6 text-xl font-semibold leading-snug sm:text-2xl">
      {t.hero.title}
      <span className="text-[#873F43]">.</span>
    </h2>

    <p className="mt-3 max-w-xl text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[#77766F] sm:text-sm">
       {t.hero.specialties}
    </p>

    <p className="mt-6 max-w-xl text-sm leading-7 text-[#686760] sm:text-base sm:leading-8">
      {t.hero.description}
    </p>

    {/* ACTIONS */}
    <div className="mt-8 flex flex-wrap items-center gap-3">

      <a
        href="#projects"
        className="inline-flex items-center gap-3 bg-[#873F43] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#682E32]"
      >
         {t.hero.projectsButton}
        <ArrowUpRight size={17} />
      </a>

      <a
        href="#about"
        className="inline-flex items-center gap-2 border border-[#D8D5CD] px-6 py-3.5 text-sm font-medium transition-colors hover:border-[#873F43] hover:text-[#873F43]"
      >
        {t.hero.aboutButton}
      </a>

    </div>

    {/* INDICATION DE DEFILEMENT */}
    <div className="mt-12 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#77766F] sm:mt-14">
      <ArrowDown size={15} className="text-[#873F43]" />
      {t.hero.scroll}
    </div>

  </div>


  {/* PHOTO */}
  <div className="relative mx-auto w-full max-w-[360px] lg:ml-auto lg:max-w-[400px]">

    <div className="absolute -right-3 -top-3 h-full w-full border border-[#D8D5CD]"></div>

    <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E5DC]">

      <img
  src={`${import.meta.env.BASE_URL}images/portrait.webp`}
  alt={t.hero.imageAlt}
  width="600"
  height="750"
  fetchPriority="high"
  className="h-full w-full object-cover object-[center_15%]"
/>

    </div>

    <div className="absolute -bottom-4 left-3 bg-[#873F43] px-5 py-4 text-white sm:-bottom-5 sm:-left-5 sm:px-6 sm:py-5">
      <p className="text-[10px] uppercase tracking-[0.2em] text-white/70">
        {t.hero.approach}
      </p>

      <p className="mt-1 font-editorial text-lg italic sm:text-xl">
        {t.hero.approachTitle}
      </p>
    </div>

  </div>

</section>

      {/* DOMAINES D'INTERVENTION */}
<section className="border-y border-[#E4E1D9]" aria-label={t.domains.ariaLabel}>
  <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-6 py-8 sm:px-8 md:px-12 lg:grid-cols-4 lg:px-20">

    {t.domains.items.map((domain, index) => (
      <div
        key={String(index + 1).padStart(2, '0')}
        className={`
  flex min-w-0 flex-col gap-3 py-5
  ${index % 2 === 0 ? 'border-r border-[#E4E1D9] pr-4 sm:pr-6' : 'pl-4 sm:pl-6'}
  ${index < 2 ? 'border-b border-[#E4E1D9] lg:border-b-0' : ''}
  ${index < 3 ? 'lg:border-r lg:border-[#E4E1D9] lg:pr-6' : 'lg:border-r-0'}
  ${index > 0 ? 'lg:pl-6' : ''}
`}
      >
        <span className="text-xs font-medium tracking-widest text-[#873F43]">
          {String(index + 1).padStart(2, '0')}
        </span>

        <h3 className="text-sm font-semibold leading-snug text-[#20211F] sm:text-base">
          {domain.title}
        </h3>

        <p className="max-w-[260px] text-xs leading-6 text-[#77766F] sm:text-sm">
          {domain.description}
        </p>
      </div>
    ))}

  </div>
</section>

    {/* À PROPOS */}
<section id="about" className="bg-[#F1EFE9] px-6 py-16 md:px-12 md:py-20 lg:px-20 lg:py-28">

  <div className="mx-auto max-w-[1440px]">

   {/* EN-TÊTE */}
<div className="mb-10 md:mb-12">
  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#873F43]">
    - {t.about.label}
  </span>

  <h2 className="mt-6 max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
    {t.about.title}
    <br />
    <span className="font-editorial font-normal italic text-[#873F43]">
      {t.about.titleAccent}
    </span>
  </h2>
</div>

    {/* CONTENU */}
    <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

      {/* PRÉSENTATION */}
      <div className="min-w-0">

       <p className="text-base leading-8 text-[#45443F] sm:text-lg sm:leading-9">
  {t.about.paragraphs[0]}
</p>

<p className="mt-6 text-sm leading-8 text-[#77766F] sm:text-base">
  {t.about.paragraphs[1]}
</p>

<p className="mt-6 text-sm leading-8 text-[#77766F] sm:text-base">
  {t.about.paragraphs[2]}
</p>

        <div className="mt-8">
          <a
            href="#experience"
            className="inline-flex items-center gap-3 border-b border-[#873F43] pb-2 text-sm font-semibold text-[#873F43] transition-all hover:gap-5"
          >
            {t.about.journeyButton}
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>

      {/* AXES PROFESSIONNELS */}
      <div className="border-t border-[#D8D5CD]">

        {t.about.axes.map((item, index) => (
          <div
            key={item.id}
            className="grid grid-cols-[35px_1fr] gap-4 border-b border-[#D8D5CD] py-7 sm:grid-cols-[45px_1fr] sm:gap-5 sm:py-8"
          >
            <span className="pt-1 text-xs font-medium tracking-widest text-[#873F43]">
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="min-w-0">
              <h3 className="text-base font-semibold text-[#20211F] sm:text-lg">
                {item.title}
              </h3>

              <p className="mt-3 max-w-md text-xs leading-6 text-[#77766F] sm:text-sm sm:leading-7">
                {item.description}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>

  </div>

</section>
{/* EXPÉRIENCES PROFESSIONNELLES */}
<section id="experience" className="px-6 py-20 md:px-12 lg:px-20">
  <div className="mx-auto max-w-[1440px]">

    <div className="mb-10 md:mb-12">
      <span className="mb-5 block text-xs font-semibold uppercase tracking-[0.2em] text-[#873F43]">
        — {t.experience.label}
      </span>

      <h2 className="font-editorial text-4xl leading-tight text-[#20211F] md:text-5xl lg:text-6xl">
        {t.experience.title}
        <br />
        <span className="text-[#873F43]">
          {t.experience.titleAccent}
        </span>
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#686760]">
        {t.experience.introduction}
      </p>
    </div>

    <div className="border-t border-[#D8D6CE]">

      {t.experience.positions.map((position) => (
        <article
          key={position.id}
          className="grid gap-6 border-b border-[#D8D6CE] py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:py-12"
        >

          {/* INFORMATIONS SUR LE POSTE */}
          <div className="min-w-0">

            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.15em] text-[#873F43]">
              {position.period}
            </span>

            <h3 className="font-editorial text-2xl text-[#20211F] md:text-3xl">
              {position.company}
            </h3>

            <p className="mt-2 text-sm text-[#686760]">
              {position.location}
            </p>

            <p className="mt-4 text-sm font-semibold text-[#20211F]">
              {position.role}
            </p>

          </div>

          {/* DESCRIPTION ET RESPONSABILITÉS */}
          <div className="min-w-0 border-t border-[#E4E1D9] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">

            <p className="mb-5 text-sm leading-relaxed text-[#686760] md:text-base">
              {position.introduction}
            </p>

            <ul className="space-y-4">

              {position.responsibilities.map((responsibility) => (
                <li
                  key={`${position.id}-${responsibility.title}`}
                  className="text-sm leading-relaxed text-[#686760]"
                >
                  <strong className="font-semibold text-[#20211F]">
                    {responsibility.title} :
                  </strong>{' '}
                  {responsibility.description}
                </li>
              ))}

            </ul>

          </div>

        </article>
      ))}

    </div>

  </div>
</section>

{/* PROJECTS */}
<section id="projects" className="bg-[#F1F0EB] px-6 py-16 md:py-20 md:px-12 lg:px-20">
  <div className="mx-auto max-w-7xl">

    {/* EN-TÊTE */}
    <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#873F43]">
          - {t.projects.label}
        </p>

        <h2 className="font-editorial text-3xl leading-tight md:text-4xl">
          {t.projects.title}
          <br />
          {t.projects.titleAccent}
        </h2>
      </div>

      <p className="max-w-md text-sm leading-7 text-[#686963]">
        {t.projects.introduction}
      </p>
    </div>

    {/* LISTE DES PROJETS */}
    <div className="grid gap-x-12 gap-y-16 lg:grid-cols-2 lg:gap-y-20">

      {t.projects.items.map((project) => (
        <article
          key={project.id}
          className="group flex min-w-0 flex-col"
        >

          {/* VISUEL DU PROJET */}
          <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#D8D5CD] bg-[#E5E3DC]">

           {project.image ? (
  <img
    src={`${import.meta.env.BASE_URL}images/${project.image}`}
    alt={project.imageAlt}
    width="800"
    height="600"
    loading="lazy"
    decoding="async"
    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
  />
            ) : (
              <div className="flex h-full items-center justify-center bg-[#252622]">
                <div className="px-8 text-center text-[#F8F7F3]">
                  <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#C58B8D]">
                    {project.bannerLabel}
                  </p>

                  <p className="font-editorial text-5xl">
                    {project.name}
                  </p>

                  <p className="mt-3 text-sm text-[#C9C7BF]">
                    {project.bannerDescription}
                  </p>
                </div>
              </div>
            )}

            <span className="absolute left-4 top-4 bg-[#F8F7F3] px-3 py-2 text-xs font-medium text-[#20211F]">
              {project.type}
            </span>

          </div>

          {/* TITRE ET LIEN */}
          <div className="flex items-start justify-between gap-4">

            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-[#873F43]">
                {project.category}
              </p>

              <h3 className="font-editorial text-2xl md:text-3xl">
                {project.name}
              </h3>
            </div>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={project.linkLabel}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C9C7BF] transition-colors hover:bg-[#873F43] hover:text-white"
              >
                <ArrowUpRight size={20} />
              </a>
            )}

          </div>

          {/* DESCRIPTION */}
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#686963]">
            {project.description}
          </p>

          {/* TECHNOLOGIES */}
          <p className="mt-4 text-xs tracking-wide text-[#686963]">
            {project.technologies}
          </p>

        </article>
      ))}

    </div>
  </div>
</section>

{/* EDUCATION & CERTIFICATIONS */}
<section
  id="credentials"
  className="bg-[#F8F7F3] px-6 py-16 md:px-12 md:py-20 lg:px-20"
>
  <div className="mx-auto max-w-7xl">

    {/* INTRODUCTION */}
    <div className="mb-12 md:mb-14">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#873F43]">
        - {t.credentials.label}
      </p>

      <h2 className="font-editorial text-3xl leading-tight md:text-4xl">
        {t.credentials.title}
      </h2>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#686963]">
        {t.credentials.introduction}
      </p>
    </div>

    <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">

      {/* FORMATION */}
      <div className="bg-[#EFEEE8] p-6 md:p-8">

        <div className="mb-8 flex items-center justify-between border-b border-[#D8D6CE] pb-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#873F43]">
              {t.credentials.educationLabel}
            </p>

            <h3 className="font-editorial text-2xl">
              {t.credentials.educationTitle}
            </h3>
          </div>
        </div>

        <div className="space-y-9">

          {t.credentials.education.map((item, index) => (
            <article
              key={item.id}
              className={`border-l-2 ${
                index === 0 ? 'border-[#873F43]' : 'border-[#D8D6CE]'
              } pl-5`}
            >
              <p className="mb-2 text-xs font-semibold tracking-wider text-[#873F43]">
                {item.period}
              </p>

              <h4 className="font-editorial text-xl leading-snug">
                {item.title}
              </h4>

              <p className="mt-2 text-sm text-[#686963]">
                {item.institution}
              </p>

              {item.ongoing && (
                <span className="mt-3 inline-block bg-white px-3 py-1 text-[11px] font-medium text-[#686963]">
                  {t.credentials.ongoing}
                </span>
              )}
            </article>
          ))}

        </div>
      </div>

      {/* CERTIFICATIONS */}
      <div>

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#D8D6CE] pb-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#873F43]">
              {t.credentials.certificationsLabel}
            </p>

            <h3 className="font-editorial text-2xl">
              {t.credentials.certificationsTitle}
            </h3>
          </div>

          <span className="bg-[#873F43] px-3 py-2 text-xs font-semibold text-white">
            {t.credentials.categories.reduce(
              (total, category) => total + category.certifications.length,
              0
            )}{' '}
            {t.credentials.certificationCount}
          </span>
        </div>

        {/* CATÉGORIES DE CERTIFICATIONS */}
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 xl:gap-x-8">

          {t.credentials.categories.map((category) => (
            <div
              key={category.id}
              className="border border-[#D8D6CE] bg-white p-5 md:p-6"
            >

              <div className="mb-3 flex items-center gap-3">
                <span className="h-5 w-1 bg-[#873F43]"></span>

                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#873F43]">
                  {category.title}
                </h4>
              </div>

              <div className="divide-y divide-[#D8D6CE] border-y border-[#D8D6CE]">

                {category.certifications.map((certification) => (
                  <a
                    key={certification.name}
                    href={certification.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 transition-colors hover:bg-[#EFEEE8] hover:px-3"
                  >

                    <div>
                      <p className="text-sm font-semibold">
                        {certification.name}
                      </p>

                      <p className="mt-1 text-xs text-[#686963]">
                        {certification.organization}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#873F43] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                  </a>
                ))}

              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  </div>
</section>

{/* CONTACT */}
<section id="contact" className="bg-[#252622] px-6 py-20 text-[#F8F7F3] md:px-12 lg:px-20">
  <div className="mx-auto max-w-7xl">

    <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#C58B8D]">
      {t.contact.label}
    </p>

    <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">

      <div>
        <h2 className="font-editorial text-3xl leading-tight md:text-4xl">
          {t.contact.titleLine1}<br />
          {t.contact.titleLine2}
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-7 text-[#C9C7BF]">
          {t.contact.description}
        </p>

        <a
          href="mailto:joslinhounkpatin@gmail.com"
          className="mt-8 inline-flex items-center gap-3 border-b border-[#C58B8D] pb-2 text-sm transition-colors hover:text-[#C58B8D]"
        >
          {t.contact.emailButton}
          <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="space-y-6 border-t border-[#555650] pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-[#A9A79F]">
            {t.contact.emailLabel}
          </p>
          <a
            href="mailto:joslinhounkpatin@gmail.com"
            className="text-sm hover:text-[#C58B8D]"
          >
            joslinhounkpatin@gmail.com
          </a>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-[#A9A79F]">
            {t.contact.phoneLabel}
          </p>
          <a
            href="tel:+2290161571207"
            className="text-sm hover:text-[#C58B8D]"
          >
            +229 01 61 57 12 07
          </a>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-[#A9A79F]">
            {t.contact.locationLabel}
          </p>
          <p className="text-sm">{t.contact.location}</p>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-[#A9A79F]">
            {t.contact.linkedinLabel}
          </p>
          <a
            href="https://www.linkedin.com/in/joslin-hounkpatin-3b406b322"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm hover:text-[#C58B8D]"
          >
            {t.contact.linkedinButton}
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </div>

    <div className="mt-16 flex flex-col gap-4 border-t border-[#555650] pt-6 text-xs text-[#A9A79F] sm:flex-row sm:items-center sm:justify-between">
      <p>Joslin Hounkpatin · {t.contact.role}</p>

      <a
        href={`${import.meta.env.BASE_URL}${language === 'fr' ? 'CV-Joslin-Hounkpatin.pdf' : 'CV-Joslin-Hounkpatin-EN.pdf'}`}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 hover:text-white"
      >
        {t.contact.downloadCV}
      </a>
    </div>

  </div>
</section>

      <footer className="border-t border-[#E4E1D9] px-6 py-8 text-center text-xs text-[#77766F]">
        © 2026 Joslin Hounkpatin. {t.footer.copyright}
      </footer>

    </main>
  )
}

export default App