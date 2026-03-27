

"use client"

import * as Icons from "lucide-react"
import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import Link from "next/link"

type NavSectionType = "healthcare" | "campuslife" | "athletics" | "admission" | "news" | "events" | null

const navSectionData = {
  healthcare: {
    icon: Icons.Stethoscope,
    title: "Health Care",
    subtitle: "Your Well-Being Matters",
    content: `Nexora University is home to one of the nation's leading academic medical centers, providing exceptional patient care while training the next generation of healthcare professionals. Our integrated approach combines cutting-edge research, innovative treatments, and compassionate care to improve lives in our community and beyond.

The Nexora Medical Center encompasses five hospitals, numerous outpatient facilities, and specialty clinics serving patients from around the world. Our physicians are recognized leaders in their fields, offering expertise in everything from primary care to the most complex medical conditions. We are consistently ranked among the top hospitals in the nation across multiple specialties.

Our commitment to health extends beyond treatment to prevention and wellness. The university offers comprehensive health services for students, faculty, and staff, including primary care, mental health counseling, nutrition guidance, and fitness programs. Our state-of-the-art recreation centers and wellness initiatives support the physical and mental well-being of our entire community.

As a research institution, we are constantly pushing the boundaries of medical knowledge. Clinical trials conducted at Nexora give patients access to promising new treatments, while our discoveries in genetics, immunology, and biomedical engineering are transforming healthcare worldwide.`,
  },
  campuslife: {
    icon: Icons.Home,
    title: "Campus Life",
    subtitle: "Live, Learn, Thrive",
    content: `Life at Nexora extends far beyond the classroom. Our vibrant campus community offers endless opportunities for personal growth, meaningful connections, and unforgettable experiences. From the moment you arrive, you become part of a diverse, supportive community that will shape your college years and beyond.

Residential life at Nexora is designed to foster both independence and belonging. Our residential colleges create intimate communities within our larger campus, offering faculty mentorship, shared dining experiences, and programming tailored to your interests. Whether you prefer a traditional residence hall, suite-style living, or apartment options, you will find a home that suits your lifestyle.

With over 500 student organizations, there is something for everyone at Nexora. Join an a cappella group, compete in club sports, engage in community service, explore your cultural heritage, or pursue your passion for anything from astronomy to entrepreneurship. Leadership opportunities abound, and many students find that their extracurricular involvement becomes as valuable as their academic experience.

Our campus itself is a remarkable place to live and learn. Historic architecture blends with modern facilities across our beautiful grounds. World-class dining options, coffee shops, and gathering spaces provide venues for study sessions, casual conversations, and late-night adventures. The arts thrive here, with galleries, performances, and creative spaces enriching daily life.`,
  },
  athletics: {
    icon: Icons.Trophy,
    title: "Athletics",
    subtitle: "Champions On and Off the Field",
    content: `Nexora athletics represents the pinnacle of collegiate competition. Our student-athletes compete at the highest level while maintaining the academic excellence that defines our university. With championship traditions across numerous sports, Nexora pride runs deep in our community.

Our varsity programs span more than 30 sports, from football and basketball to rowing, fencing, and lacrosse. Nexora teams have captured dozens of national championships, and our athletes have gone on to compete in the Olympics and professional leagues around the world. But what truly sets our program apart is our commitment to developing complete individuals who excel in competition, in the classroom, and in life.

Athletics at Nexora is not limited to varsity competition. Our robust intramural and club sports programs offer opportunities for students of all skill levels to stay active, compete, and build community. Whether you are a seasoned athlete or trying a new sport for the first time, you will find your place in Nexora athletics.

Our world-class facilities support excellence at every level. The Nexora Athletic Complex features state-of-the-art training centers, competition venues, and recreational facilities open to the entire campus community. On game days, our stadiums and arenas come alive with the energy of thousands of fans united in support of Nexora athletics.`,
  },
  admission: {
    icon: Icons.FileText,
    title: "Admission",
    subtitle: "Begin Your Journey",
    content: `Admission to Nexora University is highly selective, but we are committed to building a diverse class of exceptional individuals from all backgrounds. We seek students who demonstrate intellectual curiosity, personal integrity, and the potential to contribute meaningfully to our community and to society.

Our holistic review process considers the full context of each applicant's achievements and potential. Academic excellence is essential, but we also value leadership, creativity, resilience, and character. We recognize that talent takes many forms, and we are committed to identifying promising students regardless of their circumstances.

Financial resources should never be a barrier to a Nexora education. We are committed to meeting 100% of demonstrated financial need for all admitted students, and our aid packages do not include loans. For many families, a Nexora education costs less than their state university. Our generous aid program ensures that admitted students can enroll regardless of their financial situation.

The application process is your opportunity to share your story with us. We encourage you to visit campus, attend information sessions, and connect with current students and alumni. Whether you are a high school senior, a transfer student, or a prospective graduate student, we invite you to explore what makes Nexora a transformative place to learn and grow.`,
  },
  news: {
    icon: Icons.Newspaper,
    title: "News",
    subtitle: "Stories That Matter",
    content: `Nexora University is a place where important things happen every day. Our news covers the discoveries, achievements, and initiatives that make our community a force for positive change in the world. From groundbreaking research to student accomplishments, faculty honors to campus developments, we share the stories that define Nexora.

Our researchers are making headlines with discoveries that advance human knowledge and address pressing global challenges. Whether it is a breakthrough in cancer treatment, new insights into climate change, or innovations in artificial intelligence, Nexora scholarship is shaping the future. Our news brings you inside the laboratories, libraries, and studios where this work takes place.

Student achievements at Nexora are equally newsworthy. Our undergraduates and graduate students win prestigious fellowships, launch successful ventures, create compelling art, and serve their communities in remarkable ways. We celebrate their accomplishments and share their inspiring stories with the wider world.

Campus news keeps our community informed about events, initiatives, and developments that affect daily life at Nexora. From construction updates to new programs, leadership announcements to policy changes, we provide the information our students, faculty, staff, alumni, and neighbors need to stay connected.`,
  },
  events: {
    icon: Icons.Calendar,
    title: "Events",
    subtitle: "Experience Nexora",
    content: `The Nexora calendar is filled with lectures, performances, exhibitions, and gatherings that enrich our intellectual and cultural life. With hundreds of events each week, there is always something happening on campus that will challenge your thinking, spark your creativity, or simply bring you joy.

Distinguished speakers from around the world visit Nexora to share their insights and engage with our community. Nobel laureates, heads of state, renowned artists, and leading thinkers in every field bring diverse perspectives to our campus. These lectures and conversations are often open to the public, making Nexora a resource for the broader community.

The arts flourish at Nexora, with performances, exhibitions, and screenings happening daily. Our concert halls host world-class musicians, our theaters stage compelling productions, and our galleries showcase works ranging from ancient artifacts to contemporary installations. Student performers and artists contribute their talents alongside visiting professionals.

Community events bring our campus together in celebration and reflection. From homecoming weekends and graduation ceremonies to cultural festivals and athletic competitions, these gatherings strengthen the bonds that unite our diverse community. Whether you are a student, employee, alumnus, or neighbor, you are welcome to join us in experiencing all that Nexora has to offer.`,
  },
}

function NavSectionModal({ 
  type, 
  onClose 
}: { 
  type: NavSectionType
  onClose: () => void 
}) {
  useEffect(() => {
    if (type) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [type])

  if (!type) return null

  const data = navSectionData[type]
  const Icon = data.icon

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-white w-full max-w-3xl max-h-[85vh] mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Icon className="h-8 w-8 text-stone-300" />
            <div>
              <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
                {data.subtitle}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold">{data.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <Icons.X className="h-6 w-6" />
          </button>
        </div>
        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-100px)] p-8">
          <div className="prose prose-stone prose-lg max-w-none">
            {data.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-stone-600 leading-relaxed mb-6 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ApplyNowModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean
  onClose: () => void 
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleClose = () => {
    setFormData({ name: "", email: "", phone: "", address: "" })
    setIsSubmitted(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={handleClose}
      />
      {/* Modal */}
      <div className="relative bg-white w-full max-w-lg max-h-[85vh] mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Icons.FileText className="h-8 w-8 text-stone-300" />
            <div>
              <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
                Begin Your Journey
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold">Apply Now</h3>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <Icons.X className="h-6 w-6" />
          </button>
        </div>
        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-100px)] p-8">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icons.Check className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-serif text-xl font-bold text-stone-900 mb-2">Application Submitted!</h4>
              <p className="text-stone-600">Thank you for your interest in Nexora University. We will contact you soon.</p>
              <button
                onClick={handleClose}
                className="mt-6 bg-stone-900 text-white px-8 py-3 text-sm font-semibold hover:bg-stone-800 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <p className="text-stone-600 mb-6">
                Fill out the form below to begin your application to Nexora University. Our admissions team will review your information and contact you.
              </p>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email Address</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="address">Address</FieldLabel>
                  <Textarea
                    id="address"
                    placeholder="Enter your full address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={3}
                    required
                  />
                </Field>
              </FieldGroup>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full bg-stone-900 text-white px-8 py-3 text-sm font-semibold hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Icons.Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Application"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeNavSection, setActiveNavSection] = useState<NavSectionType>(null)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
  }

  return (
    <>
      <NavSectionModal type={activeNavSection} onClose={() => setActiveNavSection(null)} />
      <ApplyNowModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
      
      {/* Fixed Background Image - stays in place while content scrolls over it */}
      <div className="fixed inset-0 h-screen w-full -z-10">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/evgeny-klimenchenko-Pf0oWRUrZzY-unsplash-JEuxIHz4lpHNu3lmid5gPKcS1WnWVY.jpg"
          alt="Nexora University Campus"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <section className="relative h-screen w-full">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50">
        {/* Top Row - Logo, Information for, Apply */}
        <div
          className={`transition-all duration-500 ${
            scrollY > 100
              ? "bg-stone-800/95 backdrop-blur-sm"
              : "bg-transparent"
          }`}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex items-center justify-between py-3">
            <a href="/" className="font-serif text-2xl font-bold text-white tracking-wide">
              NEXORA
            </a>
            <div className="hidden md:flex items-center gap-6">
              <span className="text-white text-sm font-semibold">Information for:</span>
              <Link 
                href="/students"
                className="text-white/90 hover:text-white transition-colors text-sm font-medium tracking-wide"
              >
                Students
              </Link>
              <Link 
                href="/faculty"
                className="text-white/90 hover:text-white transition-colors text-sm font-medium tracking-wide"
              >
                Faculty & Staff
              </Link>
              <Link 
                href="/families"
                className="text-white/90 hover:text-white transition-colors text-sm font-medium tracking-wide"
              >
                Families
              </Link>
              <Link 
                href="/visitors"
                className="text-white/90 hover:text-white transition-colors text-sm font-medium tracking-wide"
              >
                Visitors
              </Link>
              <Link 
                href="/alumni"
                className="text-white/90 hover:text-white transition-colors text-sm font-medium tracking-wide"
              >
                Alumni
              </Link>
            </div>
            <button 
                onClick={() => setIsApplyModalOpen(true)}
                className="bg-white text-stone-900 px-5 py-2 text-sm font-semibold hover:bg-stone-100 transition-colors"
              >
              Apply Now
            </button>
            </div>
          </div>
        </div>
          
        {/* Bottom Row - Main Navigation */}
        <div
          className={`transition-all duration-500 ${
            scrollY > 100
              ? "bg-stone-950/95 backdrop-blur-sm shadow-lg"
              : "bg-transparent"
          }`}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="hidden md:flex items-center justify-center gap-8 py-3">
            <a href="#academics" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Academics
            </a>
            <a href="#research" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Research
            </a>
            <a href="#healthcare" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Health Care
            </a>
            <a href="#campus" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Campus Life
            </a>
            <a href="#athletics" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Athletics
            </a>
            <a href="#admission" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Admission
            </a>
            <a href="#about" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              About
            </a>
            <a href="#news" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              News
            </a>
            <a href="#events" className="text-white hover:text-white/80 transition-colors text-sm font-semibold tracking-wide">
              Events
            </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
        <h1
          className={`font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ textShadow: "2px 4px 20px rgba(0,0,0,0.4)" }}
        >
          Nexora University
        </h1>
        
        </div>

      {/* Scroll Indicator with Explore Nexora */}
      <button
        onClick={scrollToContent}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-2 transition-all duration-1000 delay-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Scroll to content"
      >
        <span className="text-sm font-medium tracking-wide">Explore Nexora</span>
        <Icons.ChevronDown className="h-10 w-10 animate-bounce" />
      </button>
    </section>
    </>
  )
}
