"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, Users, Globe, BookOpen, FlaskConical, Award, X, Stethoscope, Home, Trophy, Calendar } from "lucide-react"

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

interface StatCardProps {
  icon: React.ElementType
  value: string
  label: string
  backTitle: string
  backDescription: string
}

function StatCard({ icon: Icon, value, label, backTitle, backDescription }: StatCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="relative h-48 cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 bg-white p-8 shadow-sm backface-hidden flex flex-col justify-center">
          <Icon className="h-10 w-10 text-stone-700" />
          <div className="mt-4 font-serif text-4xl font-bold text-stone-900">{value}</div>
          <div className="mt-2 text-stone-600">{label}</div>
        </div>
        {/* Back */}
        <div className="absolute inset-0 bg-stone-900 p-6 shadow-sm backface-hidden rotate-y-180 flex flex-col justify-center">
          <h4 className="font-serif text-lg font-bold text-white">{backTitle}</h4>
          <p className="mt-3 text-sm text-stone-300 leading-relaxed">{backDescription}</p>
        </div>
      </div>
    </div>
  )
}

const historyTimeline = [
  {
    year: "1892",
    title: "Foundation",
    description: "Nexora University was founded by visionary industrialist Edward Nexora with a mission to create a world-class institution of higher learning.",
  },
  {
    year: "1920",
    title: "Campus Expansion",
    description: "The iconic Gothic library and main administration building were completed, establishing the architectural identity of the campus.",
  },
  {
    year: "1945",
    title: "Research Excellence",
    description: "Post-war era saw the establishment of groundbreaking research programs in physics and engineering.",
  },
  {
    year: "1968",
    title: "Global Recognition",
    description: "Nexora received its first Nobel Prize through Professor James Mitchell for his work in molecular biology.",
  },
  {
    year: "1995",
    title: "Digital Revolution",
    description: "Launch of the Center for Computer Science and AI, positioning Nexora at the forefront of technological innovation.",
  },
  {
    year: "2010",
    title: "Sustainability Initiative",
    description: "Nexora became the first carbon-neutral Ivy League university, leading the way in environmental responsibility.",
  },
  {
    year: "2024",
    title: "Modern Era",
    description: "Opening of the state-of-the-art Quantum Research Center, solidifying our position as a leader in cutting-edge science.",
  },
]

function HistoryModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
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

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-white w-full max-w-3xl max-h-[85vh] mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <div>
            <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
              Est. 1892
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold">Our History</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-88px)] p-8">
          <p className="text-lg text-stone-600 leading-relaxed mb-10">
            For over 130 years, Nexora University has been shaping minds that shape the world. 
            Our journey from a small college to a globally renowned institution is a testament 
            to our unwavering commitment to excellence.
          </p>
          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-[60px] top-0 bottom-0 w-px bg-stone-200" />
            {/* Timeline items */}
            <div className="space-y-8">
              {historyTimeline.map((item, index) => (
                <div key={item.year} className="relative flex gap-8 group">
                  {/* Year */}
                  <div className="w-[60px] shrink-0 text-right">
                    <span className="font-serif text-lg font-bold text-stone-900">
                      {item.year}
                    </span>
                  </div>
                  {/* Dot */}
                  <div className="absolute left-[60px] top-1.5 w-3 h-3 -translate-x-1/2 bg-stone-900 rounded-full border-2 border-white shadow-sm group-hover:scale-125 transition-transform" />
                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <h4 className="font-serif text-lg font-bold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const statsData = [
  {
    icon: GraduationCap,
    value: "15,000+",
    label: "Students Enrolled",
    backTitle: "Diverse Student Body",
    backDescription: "From all 50 states and over 120 countries, our students bring unique perspectives to every classroom discussion.",
  },
  {
    icon: Users,
    value: "2,500+",
    label: "Faculty Members",
    backTitle: "World-Class Faculty",
    backDescription: "Our professors are leaders in their fields, with numerous awards and groundbreaking research publications.",
  },
  {
    icon: Globe,
    value: "120+",
    label: "Countries Represented",
    backTitle: "Global Community",
    backDescription: "A truly international campus where cultural exchange happens naturally every day.",
  },
  {
    icon: Award,
    value: "45",
    label: "Nobel Laureates",
    backTitle: "Legacy of Excellence",
    backDescription: "Our alumni and faculty have shaped history with discoveries that changed the world.",
  },
]

export function AboutSection() {
  const { ref, isInView } = useInView()
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)

  return (
    <section id="about" className="bg-stone-50 py-24 md:py-32">
      <HistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
              About Nexora
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight text-balance">
              A Legacy of Excellence Since 1892
            </h2>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed">
              For over a century, Nexora University has been at the forefront of academic innovation 
              and research excellence. Our commitment to nurturing curious minds and fostering 
              groundbreaking discoveries has made us a beacon of higher education worldwide.
            </p>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">
              From our historic Gothic architecture to our state-of-the-art research facilities, 
              every corner of our campus tells a story of ambition, discovery, and transformation.
            </p>
            <button 
              onClick={() => setIsHistoryOpen(true)}
              className="mt-8 bg-stone-900 text-white px-8 py-3 text-sm font-semibold hover:bg-stone-800 transition-colors"
            >
              Our History
            </button>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const programsData = {
  "School of Arts & Sciences": {
    description: "The School of Arts & Sciences is the intellectual heart of Nexora University, offering a comprehensive liberal arts education that prepares students to think critically, communicate effectively, and engage meaningfully with the world.",
    departments: [
      { name: "Biology", degrees: "B.S., M.S., Ph.D." },
      { name: "Chemistry", degrees: "B.S., M.S., Ph.D." },
      { name: "Computer Science", degrees: "B.S., M.S., Ph.D." },
      { name: "Economics", degrees: "B.A., M.A., Ph.D." },
      { name: "English Literature", degrees: "B.A., M.A., Ph.D." },
      { name: "History", degrees: "B.A., M.A., Ph.D." },
      { name: "Mathematics", degrees: "B.S., M.S., Ph.D." },
      { name: "Philosophy", degrees: "B.A., M.A., Ph.D." },
      { name: "Physics", degrees: "B.S., M.S., Ph.D." },
      { name: "Political Science", degrees: "B.A., M.A., Ph.D." },
      { name: "Psychology", degrees: "B.A., M.S., Ph.D." },
      { name: "Sociology", degrees: "B.A., M.A., Ph.D." },
    ],
  },
  "School of Engineering": {
    description: "The School of Engineering is at the forefront of technological innovation, producing graduates who design solutions to complex problems and drive progress across industries.",
    departments: [
      { name: "Biomedical Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Chemical Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Civil Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Computer Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Electrical Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Environmental Engineering", degrees: "B.S., M.S., Ph.D." },
      { name: "Materials Science", degrees: "B.S., M.S., Ph.D." },
      { name: "Mechanical Engineering", degrees: "B.S., M.S., Ph.D." },
    ],
  },
  "School of Medicine": {
    description: "The School of Medicine is dedicated to training compassionate physicians and advancing medical knowledge through groundbreaking research that improves human health worldwide.",
    departments: [
      { name: "Anatomy & Physiology", degrees: "M.D., Ph.D." },
      { name: "Cardiology", degrees: "M.D., Fellowship" },
      { name: "Neurology", degrees: "M.D., Fellowship" },
      { name: "Oncology", degrees: "M.D., Fellowship" },
      { name: "Pediatrics", degrees: "M.D., Fellowship" },
      { name: "Psychiatry", degrees: "M.D., Fellowship" },
      { name: "Public Health", degrees: "M.P.H., Dr.P.H." },
      { name: "Surgery", degrees: "M.D., Fellowship" },
    ],
  },
  "School of Business": {
    description: "The School of Business develops principled leaders who create value for organizations and society, combining rigorous analytical training with experiential learning opportunities.",
    departments: [
      { name: "Accounting", degrees: "B.S., M.Acc." },
      { name: "Finance", degrees: "B.S., M.S., Ph.D." },
      { name: "Management", degrees: "B.S., M.B.A., Ph.D." },
      { name: "Marketing", degrees: "B.S., M.S., Ph.D." },
      { name: "Operations Management", degrees: "B.S., M.S." },
      { name: "Entrepreneurship", degrees: "B.S., M.S." },
    ],
  },
}

function ProgramsModal({ 
  school, 
  onClose 
}: { 
  school: string | null
  onClose: () => void 
}) {
  useEffect(() => {
    if (school) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [school])

  if (!school || !programsData[school as keyof typeof programsData]) return null

  const data = programsData[school as keyof typeof programsData]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-white w-full max-w-3xl max-h-[85vh] mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <div>
            <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
              Programs
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold">{school}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-88px)] p-8">
          <p className="text-lg text-stone-600 leading-relaxed mb-8">
            {data.description}
          </p>
          <h4 className="font-serif text-xl font-bold text-stone-900 mb-4">Departments & Degrees</h4>
          <div className="grid gap-3">
            {data.departments.map((dept) => (
              <div 
                key={dept.name} 
                className="flex items-center justify-between bg-stone-50 p-4 hover:bg-stone-100 transition-colors"
              >
                <span className="font-medium text-stone-900">{dept.name}</span>
                <span className="text-sm text-stone-500">{dept.degrees}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function AcademicsSection() {
  const { ref, isInView } = useInView()
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null)

  const schools = [
    { name: "School of Arts & Sciences", programs: "120+ Programs", icon: BookOpen },
    { name: "School of Engineering", programs: "45+ Programs", icon: FlaskConical },
    { name: "School of Medicine", programs: "30+ Programs", icon: Award },
    { name: "School of Business", programs: "25+ Programs", icon: Globe },
  ]

  return (
    <>
      <ProgramsModal school={selectedSchool} onClose={() => setSelectedSchool(null)} />
      <section id="academics" className="bg-white py-24 md:py-32">
        <div
          ref={ref}
          className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="text-center">
            <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
              Academics
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900 text-balance">
              World-Class Education
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-lg text-stone-600 leading-relaxed">
              Discover our comprehensive range of undergraduate, graduate, and doctoral programs 
              across diverse disciplines.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {schools.map((school, index) => (
              <div
                key={school.name}
                onClick={() => setSelectedSchool(school.name)}
                className={`group bg-stone-50 p-8 hover:bg-stone-900 transition-all duration-500 cursor-pointer ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <school.icon className="h-12 w-12 text-stone-700 group-hover:text-white transition-colors" />
                <h3 className="mt-6 font-serif text-xl font-bold text-stone-900 group-hover:text-white transition-colors">
                  {school.name}
                </h3>
                <p className="mt-2 text-stone-600 group-hover:text-stone-300 transition-colors">
                  {school.programs}
                </p>
                <div className="mt-6 text-sm font-semibold text-stone-900 group-hover:text-white transition-colors">
                  Explore Programs
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ResearchSection() {
  const { ref, isInView } = useInView()

  return (
    <section id="research" className="bg-stone-900 py-24 md:py-32 text-white">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
              Research & Innovation
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold leading-tight text-balance">
              Pioneering Discoveries That Change the World
            </h2>
            <p className="mt-6 text-lg text-stone-300 leading-relaxed">
              Our researchers are tackling humanity&apos;s greatest challenges - from climate change 
              to artificial intelligence, from cancer treatment to sustainable energy solutions.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <div className="font-serif text-5xl font-bold text-white">$2.8B</div>
                <div className="mt-2 text-stone-400">Annual Research Funding</div>
              </div>
              <div>
                <div className="font-serif text-5xl font-bold text-white">180+</div>
                <div className="mt-2 text-stone-400">Research Centers</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-stone-800 p-6">
              <h4 className="font-semibold text-white">AI & Machine Learning</h4>
              <p className="mt-2 text-sm text-stone-400">Leading the future of intelligent systems</p>
            </div>
            <div className="bg-stone-800 p-6">
              <h4 className="font-semibold text-white">Climate Science</h4>
              <p className="mt-2 text-sm text-stone-400">Solutions for a sustainable planet</p>
            </div>
            <div className="bg-stone-800 p-6">
              <h4 className="font-semibold text-white">Biomedical Research</h4>
              <p className="mt-2 text-sm text-stone-400">Advancing human health</p>
            </div>
            <div className="bg-stone-800 p-6">
              <h4 className="font-semibold text-white">Quantum Computing</h4>
              <p className="mt-2 text-sm text-stone-400">Next-generation computing power</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HealthCareSection() {
  const { ref, isInView } = useInView()

  const services = [
    { name: "Primary Care", description: "Comprehensive health services for students and staff", icon: Stethoscope },
    { name: "Mental Health", description: "Counseling and psychological support", icon: Users },
    { name: "Specialty Clinics", description: "Expert care across 50+ medical specialties", icon: Award },
    { name: "Research Hospital", description: "Access to clinical trials and cutting-edge treatments", icon: FlaskConical },
  ]

  return (
    <section id="healthcare" className="bg-white py-24 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
              Health Care
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight text-balance">
              World-Class Medical Care & Research
            </h2>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed">
              Nexora University is home to one of the nation&apos;s leading academic medical centers, 
              providing exceptional patient care while training the next generation of healthcare professionals.
            </p>
            <p className="mt-4 text-lg text-stone-600 leading-relaxed">
              Our integrated approach combines cutting-edge research, innovative treatments, and 
              compassionate care to improve lives in our community and beyond.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <div className="font-serif text-4xl font-bold text-stone-900">5</div>
                <div className="mt-2 text-stone-600">Hospitals</div>
              </div>
              <div>
                <div className="font-serif text-4xl font-bold text-stone-900">50+</div>
                <div className="mt-2 text-stone-600">Specialty Clinics</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div
                key={service.name}
                className={`group bg-stone-50 p-6 hover:bg-stone-900 transition-all duration-500 cursor-pointer ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <service.icon className="h-10 w-10 text-stone-700 group-hover:text-white transition-colors" />
                <h3 className="mt-4 font-serif text-lg font-bold text-stone-900 group-hover:text-white transition-colors">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm text-stone-600 group-hover:text-stone-300 transition-colors">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CampusLifeSection() {
  const { ref, isInView } = useInView()

  const features = [
    { title: "500+", subtitle: "Student Organizations", description: "Find your community among diverse clubs and groups" },
    { title: "12", subtitle: "Residential Colleges", description: "Intimate communities within our larger campus" },
    { title: "30+", subtitle: "Dining Options", description: "World-class cuisine from around the globe" },
    { title: "24/7", subtitle: "Support Services", description: "Always here when you need us" },
  ]

  return (
    <section id="campus" className="bg-stone-50 py-24 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="text-center">
          <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
            Campus Life
          </span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900 text-balance">
            Live, Learn, Thrive
          </h2>
          <p className="mt-6 mx-auto max-w-2xl text-lg text-stone-600 leading-relaxed">
            Life at Nexora extends far beyond the classroom. Our vibrant campus community offers 
            endless opportunities for personal growth, meaningful connections, and unforgettable experiences.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.subtitle}
              className={`text-center p-8 transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="font-serif text-5xl font-bold text-stone-900">{feature.title}</div>
              <div className="mt-2 font-semibold text-stone-700">{feature.subtitle}</div>
              <p className="mt-3 text-sm text-stone-500">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 shadow-sm">
            <Home className="h-10 w-10 text-stone-700" />
            <h3 className="mt-4 font-serif text-xl font-bold text-stone-900">Housing</h3>
            <p className="mt-2 text-stone-600">From traditional dorms to apartment-style living, find your perfect home.</p>
          </div>
          <div className="bg-white p-8 shadow-sm">
            <Users className="h-10 w-10 text-stone-700" />
            <h3 className="mt-4 font-serif text-xl font-bold text-stone-900">Student Groups</h3>
            <p className="mt-2 text-stone-600">Join a cappella, debate, cultural orgs, or start your own club.</p>
          </div>
          <div className="bg-white p-8 shadow-sm">
            <Globe className="h-10 w-10 text-stone-700" />
            <h3 className="mt-4 font-serif text-xl font-bold text-stone-900">Global Community</h3>
            <p className="mt-2 text-stone-600">Connect with peers from 120+ countries and diverse backgrounds.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AthleticsSection() {
  const { ref, isInView } = useInView()

  const sports = [
    { name: "Football", championships: "8 Championships" },
    { name: "Basketball", championships: "12 Championships" },
    { name: "Swimming", championships: "15 Championships" },
    { name: "Track & Field", championships: "20 Championships" },
  ]

  return (
    <section id="athletics" className="relative py-24 md:py-32 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/athletics-bg.jpg" 
          alt="Athletics stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/85" />
      </div>
      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
              Athletics
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold leading-tight text-balance">
              Champions On and Off the Field
            </h2>
            <p className="mt-6 text-lg text-stone-300 leading-relaxed">
              Nexora athletics represents the pinnacle of collegiate competition. Our student-athletes 
              compete at the highest level while maintaining the academic excellence that defines our university.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <div className="font-serif text-5xl font-bold text-white">30+</div>
                <div className="mt-2 text-stone-400">Varsity Sports</div>
              </div>
              <div>
                <div className="font-serif text-5xl font-bold text-white">55</div>
                <div className="mt-2 text-stone-400">National Championships</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {sports.map((sport, index) => (
              <div
                key={sport.name}
                className={`flex items-center justify-between bg-stone-800 p-6 transition-all duration-700 ${
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="flex items-center gap-4">
                  <Trophy className="h-8 w-8 text-stone-400" />
                  <span className="font-serif text-xl font-bold">{sport.name}</span>
                </div>
                <span className="text-stone-400">{sport.championships}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ApplicationModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setTimeout(() => {
        onClose()
        setIsSubmitted(false)
        setFormData({ name: "", email: "", phone: "", address: "" })
      }, 2000)
    }, 1000)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-white w-full max-w-lg mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <div>
            <span className="text-stone-400 text-sm font-semibold tracking-widest uppercase">
              Admission
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold">Apply Now</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        {/* Content */}
        <div className="p-8">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="mt-4 font-serif text-xl font-bold text-stone-900">Application Submitted!</h4>
              <p className="mt-2 text-stone-600">We will contact you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-300 focus:border-stone-900 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-300 focus:border-stone-900 focus:outline-none transition-colors"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-stone-300 focus:border-stone-900 focus:outline-none transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-stone-700 mb-2">
                  Address
                </label>
                <textarea
                  id="address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 border border-stone-300 focus:border-stone-900 focus:outline-none transition-colors resize-none"
                  placeholder="Enter your address"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-stone-900 text-white px-8 py-3 text-sm font-semibold hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export function AdmissionSection() {
  const { ref, isInView } = useInView()
  const [isApplicationOpen, setIsApplicationOpen] = useState(false)

  const stats = [
    { value: "6%", label: "Acceptance Rate" },
    { value: "100%", label: "Need Met" },
    { value: "60%", label: "Receive Aid" },
    { value: "$0", label: "Loans Required" },
  ]

  return (
    <>
      <ApplicationModal isOpen={isApplicationOpen} onClose={() => setIsApplicationOpen(false)} />
      <section id="admission" className="bg-white py-24 md:py-32">
        <div
          ref={ref}
          className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`bg-stone-50 p-8 text-center transition-all duration-700 ${
                      isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 200}ms` }}
                  >
                    <div className="font-serif text-4xl font-bold text-stone-900">{stat.value}</div>
                    <div className="mt-2 text-stone-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
                Admission
              </span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight text-balance">
                Begin Your Journey at Nexora
              </h2>
              <p className="mt-6 text-lg text-stone-600 leading-relaxed">
                Admission to Nexora University is highly selective, but we are committed to building 
                a diverse class of exceptional individuals from all backgrounds. Financial resources 
                should never be a barrier to a Nexora education.
              </p>
              <p className="mt-4 text-lg text-stone-600 leading-relaxed">
                We meet 100% of demonstrated financial need for all admitted students, and our aid 
                packages do not include loans. For many families, Nexora costs less than their state university.
              </p>
              <div className="mt-8">
                <button 
                  onClick={() => setIsApplicationOpen(true)}
                  className="bg-stone-900 text-white px-8 py-3 text-sm font-semibold hover:bg-stone-800 transition-colors"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function EventsSection() {
  const { ref, isInView } = useInView()

  const events = [
    {
      date: "Mar 28",
      title: "Distinguished Lecture: The Future of AI",
      location: "Main Auditorium",
      time: "7:00 PM",
    },
    {
      date: "Mar 30",
      title: "Spring Concert Series: Symphony Orchestra",
      location: "Concert Hall",
      time: "8:00 PM",
    },
    {
      date: "Apr 2",
      title: "Alumni Networking Reception",
      location: "Faculty Club",
      time: "6:00 PM",
    },
    {
      date: "Apr 5",
      title: "Research Symposium: Climate Solutions",
      location: "Science Center",
      time: "9:00 AM",
    },
  ]

  return (
    <section id="events" className="bg-stone-50 py-24 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
              Upcoming Events
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900">
              Experience Nexora
            </h2>
            <p className="mt-4 text-lg text-stone-600 max-w-xl">
              The Nexora calendar is filled with lectures, performances, exhibitions, and gatherings 
              that enrich our intellectual and cultural life.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-4">
          {events.map((event, index) => (
            <div
              key={event.title}
              className={`group flex flex-col md:flex-row md:items-center bg-white p-6 hover:bg-stone-900 transition-all duration-500 cursor-pointer ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              <div className="flex items-center gap-6 md:w-48">
                <Calendar className="h-6 w-6 text-stone-400 group-hover:text-stone-300 transition-colors" />
                <span className="font-serif text-xl font-bold text-stone-900 group-hover:text-white transition-colors">
                  {event.date}
                </span>
              </div>
              <div className="mt-4 md:mt-0 md:flex-1">
                <h3 className="font-serif text-lg font-bold text-stone-900 group-hover:text-white transition-colors">
                  {event.title}
                </h3>
              </div>
              <div className="mt-2 md:mt-0 md:text-right">
                <div className="text-sm text-stone-600 group-hover:text-stone-300 transition-colors">
                  {event.location}
                </div>
                <div className="text-sm text-stone-500 group-hover:text-stone-400 transition-colors">
                  {event.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NewsSection() {
  const { ref, isInView } = useInView()

  const news = [
    {
      category: "Research",
      title: "Nexora Scientists Achieve Breakthrough in Quantum Computing",
      date: "March 24, 2026",
      image: "/images/news-quantum-computing.jpg",
    },
    {
      category: "Campus",
      title: "New State-of-the-Art Library Opens Its Doors",
      date: "March 20, 2026",
      image: "/images/news-library.jpg",
    },
    {
      category: "Alumni",
      title: "Nexora Alumna Wins Nobel Prize in Chemistry",
      date: "March 15, 2026",
      image: "/images/news-nobel-prize.jpg",
    },
  ]

  return (
    <section id="news" className="bg-white py-24 md:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-stone-500 text-sm font-semibold tracking-widest uppercase">
              Latest News
            </span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-stone-900">
              What&apos;s Happening at Nexora
            </h2>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <article
              key={item.title}
              className={`group cursor-pointer transition-all duration-700 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150 + 200}ms` }}
            >
              <div className="aspect-[16/10] mb-6 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="text-sm font-semibold text-stone-500 uppercase tracking-wider">
                {item.category}
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold text-stone-900 group-hover:text-stone-600 transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-stone-500">{item.date}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PolicyModal({ 
  type, 
  onClose 
}: { 
  type: "privacy" | "terms" | null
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

  const content = {
    privacy: {
      title: "Privacy Policy",
      sections: [
        {
          heading: "Information We Collect",
          text: "Nexora University collects personal information that you voluntarily provide when you apply for admission, register for courses, use our services, or communicate with us. This may include your name, contact information, academic records, and other relevant data necessary for university operations."
        },
        {
          heading: "How We Use Your Information",
          text: "We use the information we collect to provide educational services, process applications, communicate important updates, improve our services, and comply with legal obligations. Your data helps us create a personalized educational experience and maintain the safety of our campus community."
        },
        {
          heading: "Information Sharing",
          text: "Nexora University does not sell your personal information. We may share information with authorized third parties who assist in university operations, comply with legal requirements, or when you have given explicit consent. All third parties are bound by strict confidentiality agreements."
        },
        {
          heading: "Data Security",
          text: "We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. This includes encryption, secure servers, and regular security audits of our systems."
        },
        {
          heading: "Your Rights",
          text: "You have the right to access, correct, or delete your personal information. You may also opt out of certain communications. To exercise these rights, please contact our Privacy Office at privacy@nexora.edu."
        }
      ]
    },
    terms: {
      title: "Terms of Use",
      sections: [
        {
          heading: "Acceptance of Terms",
          text: "By accessing and using the Nexora University website and services, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our services. These terms apply to all visitors, students, faculty, staff, and other users of our platforms."
        },
        {
          heading: "Use of Services",
          text: "You agree to use Nexora University services only for lawful purposes and in accordance with these terms. You may not use our services to transmit harmful content, violate intellectual property rights, or engage in any activity that disrupts the educational environment."
        },
        {
          heading: "Intellectual Property",
          text: "All content on the Nexora University website, including text, graphics, logos, images, and software, is the property of Nexora University or its content suppliers and is protected by intellectual property laws. Unauthorized use is strictly prohibited."
        },
        {
          heading: "Account Responsibilities",
          text: "If you create an account with Nexora University, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use."
        },
        {
          heading: "Limitation of Liability",
          text: "Nexora University shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability shall not exceed the amount paid by you, if any, for accessing our services."
        }
      ]
    }
  }

  const data = content[type]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-3xl max-h-[85vh] mx-4 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
        <div className="sticky top-0 bg-stone-900 text-white px-8 py-6 flex items-center justify-between">
          <h3 className="font-serif text-2xl font-bold">{data.title}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-800 transition-colors rounded-sm"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="overflow-y-auto max-h-[calc(85vh-88px)] p-8">
          <p className="text-sm text-stone-500 mb-6">Last updated: March 2026</p>
          {data.sections.map((section, index) => (
            <div key={index} className="mb-8 last:mb-0">
              <h4 className="font-serif text-lg font-bold text-stone-900 mb-3">{section.heading}</h4>
              <p className="text-stone-600 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function FooterSection() {
  const [activePolicy, setActivePolicy] = useState<"privacy" | "terms" | null>(null)

  return (
    <>
      <PolicyModal type={activePolicy} onClose={() => setActivePolicy(null)} />
      <footer className="bg-stone-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <h3 className="font-serif text-2xl font-bold tracking-wide">NEXORA</h3>
              <p className="mt-4 text-stone-400 text-sm leading-relaxed">
                Shaping minds that shape the world since 1892.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider">Academics</h4>
              <ul className="mt-4 space-y-3 text-stone-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Undergraduate</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Graduate</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Professional</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Online Learning</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider">Campus</h4>
              <ul className="mt-4 space-y-3 text-stone-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Campus Life</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Housing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Athletics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase tracking-wider">Connect</h4>
              <ul className="mt-4 space-y-3 text-stone-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Visit Campus</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Alumni Network</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
          </div>
<div className="mt-16 pt-8 border-t border-stone-800">
  <div className="text-center mb-6">
    <p className="text-stone-400 text-sm">Published by Pranav SM, Vignesh MS and Neha Shenoy A</p>
  </div>
  <div className="flex flex-col md:flex-row md:items-center md:justify-between text-sm text-stone-500">
  <p>&copy; 2026 Nexora University. All rights reserved.</p>
  <div className="mt-4 md:mt-0 flex gap-6">
  <button onClick={() => setActivePolicy("privacy")} className="hover:text-white transition-colors">Privacy Policy</button>
  <button onClick={() => setActivePolicy("terms")} className="hover:text-white transition-colors">Terms of Use</button>
  <a href="#" className="hover:text-white transition-colors">Accessibility</a>
  </div>
  </div>
  </div>
  </div>
      </footer>
    </>
  )
}
