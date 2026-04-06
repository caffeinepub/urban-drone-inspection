import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  AlertCircle,
  BarChart3,
  Brain,
  Building,
  Building2,
  CheckCircle,
  ChevronDown,
  Clock,
  Database,
  Factory,
  FileText,
  Gauge,
  Globe,
  HardHat,
  Layers,
  Leaf,
  Loader2,
  Mail,
  Map as MapIcon,
  MapPin,
  Menu,
  PenTool,
  Phone,
  Radio,
  Route,
  Shield,
  Target,
  Truck,
  Users,
  Wind,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { type LeadFormData, useSubmitLead } from "./hooks/useQueries";

const queryClient = new QueryClient();

function DroneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Drone icon"
      role="img"
    >
      <title>Drone icon</title>
      <rect x="14" y="18" width="12" height="4" rx="2" fill="currentColor" />
      <circle cx="8" cy="12" r="4" fill="currentColor" opacity="0.8" />
      <circle cx="32" cy="12" r="4" fill="currentColor" opacity="0.8" />
      <circle cx="8" cy="28" r="4" fill="currentColor" opacity="0.8" />
      <circle cx="32" cy="28" r="4" fill="currentColor" opacity="0.8" />
      <line
        x1="8"
        y1="12"
        x2="14"
        y2="18"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="32"
        y1="12"
        x2="26"
        y2="18"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="8"
        y1="28"
        x2="14"
        y2="22"
        stroke="currentColor"
        strokeWidth="2"
      />
      <line
        x1="32"
        y1="28"
        x2="26"
        y2="22"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="20" cy="20" r="3" fill="white" />
    </svg>
  );
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", id: "services" },
    { label: "Process", id: "process" },
    { label: "Use Cases", id: "use-cases" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 text-text-heading"
            data-ocid="nav.link"
          >
            <DroneIcon className="w-8 h-8 text-brand-blue" />
            <span className="font-bold text-lg tracking-tight">
              Drone<span className="text-brand-blue">-as-a-Service</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium text-text-body hover:text-brand-blue transition-colors"
                data-ocid={`nav.${link.id}.link`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="ml-2 px-5 py-2 bg-brand-blue text-white text-sm font-semibold rounded-md hover:bg-brand-navy transition-colors"
              data-ocid="nav.request_quote.button"
            >
              Request Quote
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 text-text-body"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-brand-border bg-white px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => {
                scrollTo(link.id);
                setMenuOpen(false);
              }}
              className="text-left text-sm font-medium text-text-body hover:text-brand-blue transition-colors py-1"
              data-ocid={`nav.mobile.${link.id}.link`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              scrollTo("contact");
              setMenuOpen(false);
            }}
            className="mt-2 px-5 py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-md hover:bg-brand-navy transition-colors text-center"
            data-ocid="nav.mobile.request_quote.button"
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[580px] lg:min-h-[680px] flex items-center"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-drone-city.dim_1600x800.jpg')",
        }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.48)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <Badge className="mb-5 bg-brand-blue/90 text-white border-0 text-xs font-semibold tracking-wider uppercase px-3 py-1">
            Urban Drone Inspection Services
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Urban Planning Drone Inspection for Smarter City Development
          </h1>
          <p className="text-lg text-gray-200 mb-8 leading-relaxed">
            High-accuracy aerial mapping, drone 3D modeling, and geospatial
            intelligence for planners, engineers, and municipalities.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="px-7 py-3.5 bg-brand-blue text-white font-semibold rounded-md hover:bg-brand-navy transition-colors text-base shadow-lg"
              data-ocid="hero.request_quote.button"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => scrollTo("services")}
              className="px-7 py-3.5 border-2 border-white text-white font-semibold rounded-md hover:bg-white hover:text-text-heading transition-colors text-base"
              data-ocid="hero.learn_more.button"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const features = [
    {
      icon: <MapIcon className="w-7 h-7" />,
      title: "Aerial Mapping",
      desc: "High-resolution orthomosaic maps and precise elevation data for accurate site evaluation.",
    },
    {
      icon: <Database className="w-7 h-7" />,
      title: "GIS-Ready Data",
      desc: "Structured geospatial datasets compatible with all major planning and GIS software platforms.",
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: "Drone Inspection",
      desc: "Comprehensive urban drone inspections delivering actionable intelligence for infrastructure teams.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-5">
            Drone Data for Urban Planning and Infrastructure Decisions
          </h2>
          <p className="text-text-body leading-relaxed mb-4">
            Drone-as-a-Service supports urban planning projects with aerial
            mapping, drone inspection, and GIS-ready data that improve land-use
            decisions, infrastructure planning, transportation analysis, and
            environmental assessment. Our urban drones capture high-resolution
            imagery, orthomosaic maps, and precise elevation data that help
            planners evaluate site conditions faster and more accurately.
          </p>
          <p className="text-text-body leading-relaxed">
            We support repeatable aerial survey workflows for phased urban
            development, infrastructure planning, and municipal analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-lg p-6 shadow-card border border-brand-border flex flex-col gap-3"
            >
              <div className="w-12 h-12 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-text-heading">{f.title}</h3>
              <p className="text-text-body text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UrbanEnvironmentSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-5">
              Built for Complex Urban Environments
            </h2>
            <p className="text-text-body leading-relaxed mb-6">
              Our drone systems operate efficiently across dense city zones,
              transport corridors, construction areas, and mixed-use
              developments. Equipped with obstacle avoidance, stable flight
              control, and 4K imaging, they capture reliable data in busy urban
              environments where traditional surveying is slower and more
              disruptive.
            </p>
            <div className="space-y-3">
              {[
                "Obstacle avoidance in dense city environments",
                "4K high-resolution imagery capture",
                "Stable flight across wind-affected corridors",
                "Real-time data streaming and monitoring",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-brand-blue mt-0.5 flex-shrink-0" />
                  <span className="text-text-body text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-bold tracking-widest uppercase rounded mb-4">
              Planner-Friendly Technology
            </div>
            <h3 className="text-2xl font-bold text-text-heading mb-4">
              Advanced Sensor Suite for Planning Teams
            </h3>
            <p className="text-text-body leading-relaxed mb-5">
              Our drone modeling workflow produces accurate 2D outputs, 3D
              terrain models, orthomosaic maps, and geotagged imagery for
              planning teams. LiDAR, thermal imaging, and multispectral sensors
              provide layered site intelligence for zoning studies, corridor
              planning, and urban asset monitoring.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: <Layers className="w-5 h-5" />,
                  label: "LiDAR Scanning",
                },
                {
                  icon: <Gauge className="w-5 h-5" />,
                  label: "Thermal Imaging",
                },
                {
                  icon: <BarChart3 className="w-5 h-5" />,
                  label: "Multispectral",
                },
                {
                  icon: <MapIcon className="w-5 h-5" />,
                  label: "Orthomosaic Maps",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 p-3 rounded-md bg-brand-blue-xlight border border-brand-border"
                >
                  <span className="text-brand-blue">{item.icon}</span>
                  <span className="text-sm font-semibold text-text-heading">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SafetySection() {
  const safetyCards = [
    {
      icon: <Shield className="w-7 h-7" />,
      title: "Obstacle Avoidance",
      desc: "Advanced sensors detect and navigate around urban structures, vehicles, and infrastructure in real time.",
    },
    {
      icon: <Radio className="w-7 h-7" />,
      title: "Controlled Airspace Operations",
      desc: "All flights comply with local airspace regulations and coordinate with relevant aviation authorities.",
    },
    {
      icon: <Wind className="w-7 h-7" />,
      title: "Minimal Site Disruption",
      desc: "Drone inspections eliminate the need for road closures, scaffolding, or personnel in hazardous zones.",
    },
  ];

  return (
    <section className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-4">
            Prioritizing Safety in Urban Drone Operations
          </h2>
          <p className="text-text-body leading-relaxed">
            Our drones safely inspect areas that are difficult or hazardous for
            manual teams, including rooftops, transport corridors, elevated
            structures, and congested infrastructure zones. This reduces field
            exposure while improving inspection speed and accuracy.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {safetyCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-lg p-7 shadow-card border border-brand-border text-center"
            >
              <div className="w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mx-auto mb-4">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-text-heading mb-2">
                {card.title}
              </h3>
              <p className="text-text-body text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      num: 1,
      title: "Site Assessment",
      desc: "We review project objectives, airspace requirements, and survey boundaries.",
    },
    {
      num: 2,
      title: "Flight Planning",
      desc: "Drone flight paths are designed for safe and complete urban coverage.",
    },
    {
      num: 3,
      title: "Data Capture",
      desc: "Aerial imagery, video, thermal, or LiDAR data is collected based on project needs.",
    },
    {
      num: 4,
      title: "Processing & Modeling",
      desc: "Captured data is converted into orthomosaics, elevation models, and 3D outputs.",
    },
    {
      num: 5,
      title: "Reporting & Delivery",
      desc: "Clients receive GIS-ready files, visual reports, and planning-ready deliverables.",
    },
  ];

  return (
    <section
      id="process"
      className="py-20"
      style={{ backgroundColor: "oklch(0.38 0.13 248)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Our Urban Planning Drone Inspection Process
          </h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Our process is structured to deliver accurate, usable data from
            project start to final reporting.
          </p>
        </div>

        {/* Desktop: horizontal stepper */}
        <div className="hidden lg:flex items-stretch gap-0">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="flex-1 relative"
              data-ocid={`process.step.${step.num}`}
            >
              {/* Chevron background */}
              <div
                className="h-full min-h-[160px] flex flex-col justify-start pt-7 pb-7 px-6"
                style={{
                  backgroundColor:
                    i % 2 === 0
                      ? "oklch(0.42 0.14 248)"
                      : "oklch(0.46 0.13 248)",
                  clipPath:
                    i < steps.length - 1
                      ? "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)"
                      : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 16px 50%)",
                  paddingLeft: i === 0 ? "1.5rem" : "2rem",
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-full bg-brand-blue flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {step.num}
                  </div>
                  <span className="text-white font-semibold text-sm">
                    {step.title}
                  </span>
                </div>
                <p className="text-blue-100 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: vertical list */}
        <div className="lg:hidden flex flex-col gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex gap-4 items-start"
              data-ocid={`process.step.mobile.${step.num}`}
            >
              <div className="w-9 h-9 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-0.5">
                {step.num}
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const cases = [
    {
      icon: <Building2 className="w-7 h-7" />,
      title: "City Modeling",
      desc: "Create accurate city drone maps for land-use planning and digital city visualization.",
    },
    {
      icon: <Route className="w-7 h-7" />,
      title: "Corridor Mapping",
      desc: "Survey roads, bridges, rail corridors, and transport routes.",
    },
    {
      icon: <Gauge className="w-7 h-7" />,
      title: "Urban Asset Drone Monitoring",
      desc: "Monitor utilities, drainage systems, road conditions, and public assets.",
    },
    {
      icon: <Layers className="w-7 h-7" />,
      title: "Land Classification",
      desc: "Support zoning analysis and development planning with geospatial mapping.",
    },
    {
      icon: <HardHat className="w-7 h-7" />,
      title: "Construction Planning",
      desc: "Track active developments and future expansion zones.",
    },
    {
      icon: <Leaf className="w-7 h-7" />,
      title: "Environmental Review",
      desc: "Assess vegetation, drainage, and terrain conditions before development.",
    },
  ];

  return (
    <section id="use-cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            Urban Planning Use Cases
          </h2>
          <p className="text-text-body max-w-2xl mx-auto">
            Practical applications of drone-based inspection and mapping for
            every stage of urban development.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <div
              key={c.title}
              className="bg-white rounded-lg border border-brand-border p-6 shadow-card hover:shadow-card-hover transition-shadow group"
              data-ocid={`use-cases.item.${i + 1}`}
            >
              <div className="w-12 h-12 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {c.icon}
              </div>
              <h3 className="text-lg font-bold text-text-heading mb-2">
                {c.title}
              </h3>
              <p className="text-text-body text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutputsGallerySection() {
  const outputs = [
    {
      img: "/assets/generated/orthomosaic-map-preview.dim_800x500.jpg",
      title: "Orthomosaic MapIcon Preview",
      desc: "High-resolution aerial maps used for land-use and zoning analysis",
    },
    {
      img: "/assets/generated/3d-model-snapshot.dim_800x500.jpg",
      title: "3D Model Snapshot",
      desc: "Realistic city and site models for visualization and planning",
    },
    {
      img: "/assets/generated/gis-data-layers.dim_800x500.jpg",
      title: "GIS Data Layers",
      desc: "Structured datasets ready for spatial analysis and mapping workflows",
    },
  ];

  return (
    <section className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            Explore Real Urban Planning Drone Outputs
          </h2>
          <p className="text-text-body max-w-2xl mx-auto">
            Get a clear view of the data and insights our drone inspections
            deliver for urban planning projects.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {outputs.map((o, i) => (
            <div
              key={o.title}
              className="bg-white rounded-lg border border-brand-border shadow-card overflow-hidden"
              data-ocid={`outputs.item.${i + 1}`}
            >
              <div className="aspect-[8/5] overflow-hidden">
                <img
                  src={o.img}
                  alt={o.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-text-heading mb-1.5">
                  {o.title}
                </h3>
                <p className="text-text-body text-sm leading-relaxed">
                  {o.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    "Faster than manual surveying",
    "Safer than physical site inspection",
    "Accurate aerial data over large areas",
    "Better visibility in dense urban zones",
    "Repeatable monitoring across project stages",
    "Lower operational disruption",
    "Improved planning precision",
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-4">
              Operational Benefits of Drone-Based Urban Planning
            </h2>
            <p className="text-text-body leading-relaxed">
              Drone-based urban planning delivers measurable improvements across
              speed, safety, and accuracy — enabling better decisions at every
              phase of city development.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b, i) => (
              <div
                key={b}
                className="flex items-start gap-3 p-4 rounded-md border border-brand-border bg-brand-blue-xlight"
                data-ocid={`benefits.item.${i + 1}`}
              >
                <CheckCircle className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-text-heading">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AudienceSection() {
  const audiences = [
    { icon: <Building className="w-6 h-6" />, label: "Municipal Authorities" },
    { icon: <MapIcon className="w-6 h-6" />, label: "Urban Planners" },
    { icon: <HardHat className="w-6 h-6" />, label: "Civil Engineers" },
    {
      icon: <Wrench className="w-6 h-6" />,
      label: "Infrastructure Consultants",
    },
    { icon: <Factory className="w-6 h-6" />, label: "Land Developers" },
    { icon: <Zap className="w-6 h-6" />, label: "Utility Operators" },
    { icon: <Globe className="w-6 h-6" />, label: "Smart City Project Teams" },
    { icon: <Truck className="w-6 h-6" />, label: "Transportation Planners" },
  ];

  return (
    <section className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            Who Can Use Urban Planning Drone Services
          </h2>
          <p className="text-text-body">
            Our urban planning drone services support:
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {audiences.map((a, i) => (
            <div
              key={a.label}
              className="bg-white rounded-lg border border-brand-border p-5 flex flex-col items-center gap-3 text-center shadow-card hover:shadow-card-hover transition-shadow"
              data-ocid={`audience.item.${i + 1}`}
            >
              <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                {a.icon}
              </div>
              <span className="text-sm font-semibold text-text-heading leading-snug">
                {a.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SmartCitySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-6">
              <Brain className="w-8 h-8" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-5">
              Smart City Data Integration
            </h2>
            <p className="text-text-body leading-relaxed mb-4">
              For advanced urban projects, drone-collected data can support AI
              smart city inspection software by improving infrastructure
              visibility, identifying changes over time, and supporting
              predictive planning decisions.
            </p>
            <p className="text-text-body leading-relaxed mb-6">
              This enables better urban asset monitoring across roads,
              buildings, drainage systems, and public infrastructure.
            </p>
            <Badge className="bg-brand-blue text-white border-0 text-sm px-4 py-1.5 font-semibold">
              AI Smart City Inspection Software
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeliverablesSection() {
  const deliverables = [
    {
      icon: <MapIcon className="w-6 h-6" />,
      title: "Orthomosaic Maps",
      desc: "for land-use and zoning analysis",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "DSM / DTM Elevation Models",
      desc: "for terrain and infrastructure planning",
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "3D Site & City Models",
      desc: "for visualization and development planning",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: "GIS-Ready Data Layers",
      desc: "for spatial analysis workflows",
    },
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "CAD-Compatible Files",
      desc: "for engineering and design integration",
    },
  ];

  return (
    <section className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            What You Receive After Inspection
          </h2>
          <p className="text-text-body max-w-2xl mx-auto">
            Structured, planning-ready outputs designed for engineers, GIS
            specialists, and municipal teams.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
          {deliverables.map((d, i) => (
            <div
              key={d.title}
              className="bg-white rounded-lg border border-brand-border p-5 text-center shadow-card"
              data-ocid={`deliverables.item.${i + 1}`}
            >
              <div className="w-12 h-12 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue mx-auto mb-3">
                {d.icon}
              </div>
              <h3 className="text-sm font-bold text-text-heading mb-1">
                {d.title}
              </h3>
              <p className="text-xs text-text-body leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <div className="flex items-center gap-2 bg-white border border-brand-border rounded-md px-5 py-3 shadow-xs">
            <Clock className="w-5 h-5 text-brand-blue flex-shrink-0" />
            <span className="text-sm font-medium text-text-heading">
              Delivered in{" "}
              <span className="text-brand-blue font-semibold">24–48 hours</span>
              , depending on project scope. Custom deliverables available.
            </span>
          </div>
        </div>

        <div className="mt-6 bg-brand-blue/8 border border-brand-blue/20 rounded-lg p-6">
          <p className="text-center text-text-body text-sm leading-relaxed">
            <span className="font-bold text-text-heading">
              Why This Matters:{" "}
            </span>
            Instead of raw data, you receive structured, decision-ready outputs
            that can be directly used for inspections, insurance claims,
            maintenance planning, and asset management.
          </p>
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const reasons = [
    "Experienced urban drone operators",
    "High-accuracy drone inspection workflows",
    "GIS-compatible outputs",
    "Flexible project coverage",
    "Scalable for city-wide surveys",
    "Fast reporting turnaround",
  ];

  return (
    <section
      className="py-20"
      style={{ backgroundColor: "oklch(0.38 0.13 248)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
            Why Choose Drone-as-a-Service
          </h2>
          <p className="text-blue-200 max-w-xl mx-auto">
            Trusted by planners, engineers, and municipalities for precision
            drone inspection and data delivery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {reasons.map((r, i) => (
            <div
              key={r}
              className="flex items-center gap-3 p-4 rounded-md bg-white/10 border border-white/20"
              data-ocid={`why-choose.item.${i + 1}`}
            >
              <CheckCircle className="w-5 h-5 text-blue-300 flex-shrink-0" />
              <span className="text-white font-medium text-sm">{r}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "How are drones used in urban planning?",
      a: "Drones capture aerial imagery, terrain data, and infrastructure visuals that help planners assess land use, transportation, utilities, and environmental conditions.",
    },
    {
      q: "What deliverables are provided from a drone inspection?",
      a: "Clients receive orthomosaic maps, elevation models, 3D outputs, geotagged imagery, and GIS-ready files for seamless integration with planning software.",
    },
    {
      q: "Can drones inspect large urban areas efficiently?",
      a: "Yes, drones can cover extensive city zones quickly, safely, and with minimal disruption compared to manual surveying methods.",
    },
    {
      q: "How accurate are drone surveys for urban planning decisions?",
      a: "High-resolution cameras, LiDAR, and multispectral sensors provide precise spatial data suitable for detailed planning, zoning, and infrastructure assessments.",
    },
    {
      q: "Who can benefit from urban planning drone services?",
      a: "Municipal authorities, civil engineers, infrastructure consultants, urban planners, land developers, utility operators, and smart city teams.",
    },
    {
      q: "What is the typical process for a drone-based urban planning survey?",
      a: "From site assessment and flight planning to data capture, processing, and GIS-ready reporting, our structured workflow ensures accurate, actionable outputs.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-text-body">
            Quick answers to common questions about our urban planning drone
            services.
          </p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="space-y-3"
          data-ocid="faq.panel"
        >
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.q}
              value={faq.q}
              className="border border-brand-border rounded-lg px-2 bg-brand-blue-xlight"
              data-ocid="faq.item.1"
            >
              <AccordionTrigger className="text-left font-semibold text-text-heading text-sm sm:text-base px-4 py-4 hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-text-body text-sm leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

type FormState = "idle" | "loading" | "success" | "error";

function QuoteFormSection() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<LeadFormData>({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const submitLead = useSubmitLead();

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.trim()) newErrors.email = "Email address is required.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      newErrors.email = "Please enter a valid email.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.projectType)
      newErrors.projectType = "Please select a project type.";
    if (!form.message.trim())
      newErrors.message = "Please describe your project.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setFormState("loading");
    try {
      await submitLead.mutateAsync(form);
      setFormState("success");
      setForm({ name: "", email: "", phone: "", projectType: "", message: "" });
    } catch {
      setFormState("error");
    }
  }

  function update(field: keyof LeadFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field])
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
  }

  const projectTypes = [
    "City Modeling",
    "Corridor Mapping",
    "Urban Asset Monitoring",
    "Land Classification",
    "Construction Planning",
    "Environmental Review",
    "Other",
  ];

  return (
    <section id="contact" className="py-20 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-heading mb-3">
            Request a Quote
          </h2>
          <p className="text-text-body max-w-xl mx-auto">
            Tell us about your project and we&apos;ll get back to you within 24
            hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-text-heading mb-4">
                Get In Touch
              </h3>
              <p className="text-text-body text-sm leading-relaxed mb-6">
                Our team of urban drone inspection specialists is ready to
                discuss your project. Reach out through any of the channels
                below, or complete the quote form.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-0.5">
                    Phone
                  </div>
                  <div className="text-sm text-text-heading font-medium">
                    +1 (800) 555-0190
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-0.5">
                    Email
                  </div>
                  <div className="text-sm text-text-heading font-medium">
                    info@droneasaservice.io
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md bg-brand-blue/10 flex items-center justify-center text-brand-blue flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-0.5">
                    Coverage
                  </div>
                  <div className="text-sm text-text-heading font-medium">
                    Nationwide — All Urban Zones
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 p-5 bg-brand-blue rounded-lg">
              <p className="text-white text-sm font-medium leading-relaxed">
                🕐 &nbsp;Response within <strong>24 hours</strong>. Quote
                turnaround in <strong>48 hours</strong>.
              </p>
            </div>
          </div>

          {/* Right: form card */}
          <div className="lg:col-span-3">
            <div
              className="bg-white rounded-lg border border-brand-border shadow-card-hover p-7"
              data-ocid="quote.card"
            >
              {formState === "success" ? (
                <div
                  className="text-center py-10"
                  data-ocid="quote.success_state"
                >
                  <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-text-heading mb-2">
                    Thank you!
                  </h3>
                  <p className="text-text-body">
                    We&apos;ll be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormState("idle")}
                    className="mt-6 px-5 py-2 border border-brand-border rounded-md text-sm text-text-body hover:text-brand-blue hover:border-brand-blue transition-colors"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  data-ocid="quote.modal"
                >
                  {formState === "error" && (
                    <div
                      className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-md px-4 py-3 text-sm"
                      data-ocid="quote.error_state"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      Something went wrong. Please try again.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-sm font-semibold text-text-heading mb-1.5"
                        htmlFor="q-name"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="q-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Jane Smith"
                        className={`w-full px-3 py-2.5 rounded-md border text-sm text-text-heading placeholder:text-text-body/60 focus:outline-none focus:ring-2 focus:ring-brand-blue/40 transition ${
                          errors.name
                            ? "border-red-400 bg-red-50"
                            : "border-brand-border bg-white"
                        }`}
                        data-ocid="quote.input"
                      />
                      {errors.name && (
                        <p
                          className="mt-1 text-xs text-red-600"
                          data-ocid="quote.name_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        className="block text-sm font-semibold text-text-heading mb-1.5"
                        htmlFor="q-email"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="jane@company.com"
                        className={`w-full px-3 py-2.5 rounded-md border text-sm text-text-heading placeholder:text-text-body/60 focus:outline-none focus:ring-2 focus:ring-brand-blue/40 transition ${
                          errors.email
                            ? "border-red-400 bg-red-50"
                            : "border-brand-border bg-white"
                        }`}
                        data-ocid="quote.input"
                      />
                      {errors.email && (
                        <p
                          className="mt-1 text-xs text-red-600"
                          data-ocid="quote.email_error"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block text-sm font-semibold text-text-heading mb-1.5"
                        htmlFor="q-phone"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-3 py-2.5 rounded-md border text-sm text-text-heading placeholder:text-text-body/60 focus:outline-none focus:ring-2 focus:ring-brand-blue/40 transition ${
                          errors.phone
                            ? "border-red-400 bg-red-50"
                            : "border-brand-border bg-white"
                        }`}
                        data-ocid="quote.input"
                      />
                      {errors.phone && (
                        <p
                          className="mt-1 text-xs text-red-600"
                          data-ocid="quote.phone_error"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        className="block text-sm font-semibold text-text-heading mb-1.5"
                        htmlFor="q-project-type"
                      >
                        Project Type <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="q-project-type"
                          value={form.projectType}
                          onChange={(e) =>
                            update("projectType", e.target.value)
                          }
                          className={`w-full appearance-none px-3 py-2.5 rounded-md border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/40 transition pr-8 ${
                            errors.projectType
                              ? "border-red-400 bg-red-50 text-text-heading"
                              : "border-brand-border bg-white text-text-heading"
                          } ${!form.projectType ? "text-text-body/60" : ""}`}
                          data-ocid="quote.select"
                        >
                          <option value="" disabled>
                            Select type...
                          </option>
                          {projectTypes.map((pt) => (
                            <option key={pt} value={pt}>
                              {pt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-text-body absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                      {errors.projectType && (
                        <p
                          className="mt-1 text-xs text-red-600"
                          data-ocid="quote.projecttype_error"
                        >
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-sm font-semibold text-text-heading mb-1.5"
                      htmlFor="q-message"
                    >
                      Project Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="q-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="Describe your project scope, location, and any specific requirements..."
                      className={`w-full px-3 py-2.5 rounded-md border text-sm text-text-heading placeholder:text-text-body/60 focus:outline-none focus:ring-2 focus:ring-brand-blue/40 transition resize-none ${
                        errors.message
                          ? "border-red-400 bg-red-50"
                          : "border-brand-border bg-white"
                      }`}
                      data-ocid="quote.textarea"
                    />
                    {errors.message && (
                      <p
                        className="mt-1 text-xs text-red-600"
                        data-ocid="quote.message_error"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full py-3.5 bg-brand-blue text-white font-semibold rounded-md hover:bg-brand-navy transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-70"
                    data-ocid="quote.submit_button"
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Request a Free Quote"
                    )}
                  </button>
                  {formState === "loading" && (
                    <p
                      className="text-center text-xs text-text-body"
                      data-ocid="quote.loading_state"
                    >
                      Sending your request...
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Process", id: "process" },
    { label: "Use Cases", id: "use-cases" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];
  const services = [
    "City Modeling",
    "Corridor Mapping",
    "Urban Asset Monitoring",
    "Land Classification",
  ];

  return (
    <footer style={{ backgroundColor: "oklch(0.38 0.13 248)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <DroneIcon className="w-8 h-8 text-blue-300" />
              <span className="font-bold text-white text-base">
                Drone-as-a-Service
              </span>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed">
              Precision drone inspection and aerial mapping for urban planning,
              infrastructure, and smart city projects.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(l.id)}
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                    data-ocid={`footer.${l.id}.link`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => scrollTo("use-cases")}
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                    data-ocid="footer.services.link"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-300 flex-shrink-0" />
                <span className="text-blue-200 text-sm">
                  info@droneasaservice.io
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-300 flex-shrink-0" />
                <span className="text-blue-200 text-sm">+1 (800) 555-0190</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-300 flex-shrink-0" />
                <span className="text-blue-200 text-sm">
                  Nationwide Coverage
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-200 text-sm">
            &copy; {year} Drone-as-a-Service. All rights reserved.
          </p>
          <p className="text-blue-200/70 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-100 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen font-sans">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <UrbanEnvironmentSection />
          <SafetySection />
          <ProcessSection />
          <UseCasesSection />
          <OutputsGallerySection />
          <BenefitsSection />
          <AudienceSection />
          <SmartCitySection />
          <DeliverablesSection />
          <WhyChooseSection />
          <FAQSection />
          <QuoteFormSection />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default App;
