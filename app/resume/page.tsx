"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Mail, Phone, MapPin, Linkedin } from "lucide-react"

export default function ResumePage() {
  const handleDownload = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button and download - only visible on screen */}
      <div className="print:hidden bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <ArrowLeft className="h-5 w-5" />
            Back to Portfolio
          </Link>
          <Button onClick={handleDownload} variant="secondary" className="gap-2">
            <Download className="h-4 w-4" />
            Download/Print Resume
          </Button>
        </div>
      </div>

      {/* Resume Content */}
      <div className="container mx-auto p-8 max-w-4xl">
        <div className="bg-white">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Mauricio Raúl Tapia</h1>
            <div className="flex flex-wrap justify-center gap-4 text-gray-600 text-sm">
              <div className="flex items-center gap-1">
                <Mail className="h-4 w-4" />
                mauricio.r.tapia@gmail.com
              </div>
              <div className="flex items-center gap-1">
                <Phone className="h-4 w-4" />
                +54 9 223 306 6607
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Tandil, Argentina
              </div>
              <div className="flex items-center gap-1">
                <Linkedin className="h-4 w-4" />
                <a
                  href="https://www.linkedin.com/in/mauricio-tapia-3445b520/"
                  className="text-blue-600 hover:underline"
                >
                  linkedin.com/in/mauricio-tapia-3445b520
                </a>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Senior software developer with over 18 years of experience in development and more than 10 years as a
              freelance entrepreneur delivering end-to-end software solutions. Strong background in backend development
              (Python, PHP, Node.js) and frontend development (JavaScript, TypeScript, Angular, ReactJS). Experienced
              in UX implementation with HTML5, CSS, SASS, and modern UI libraries. Hands-on experience with cloud
              platforms (AWS, Google Cloud, Firebase), microservices, clean architecture, and agile methodologies.
              Proven track record in project management and technical leadership.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Languages:</h3>
                <p className="text-gray-700 mb-4">PHP, Python, Node.js, JavaScript, TypeScript</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Frontend:</h3>
                <p className="text-gray-700 mb-4">Angular, ReactJS, React Native</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Backend:</h3>
                <p className="text-gray-700 mb-4">Node.js (Express, LoopBack)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">PHP Frameworks:</h3>
                <p className="text-gray-700 mb-4">Drupal, Joomla, WordPress, Yii2, Laravel, CakePHP, Symfony, Zend</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Databases:</h3>
                <p className="text-gray-700 mb-4">MongoDB, PostgreSQL, MySQL, SQL Server, Firestore</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">UI Libraries:</h3>
                <p className="text-gray-700 mb-4">Bootstrap, Material UI, Ant Design, Tailwind CSS</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">DevOps & Cloud:</h3>
                <p className="text-gray-700 mb-4">AWS (CDK, EC2, Lambda), Google Cloud, Firebase, Docker, GitHub Actions, Apache, Nginx</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Architecture & Testing:</h3>
                <p className="text-gray-700 mb-4">SOLID, Clean/Hexagonal Architecture, Microservices, Event-Driven, Vitest, Jest, Playwright</p>
              </div>
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">
              Professional Experience
            </h2>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Findex</h3>
                  <p className="text-lg text-purple-600 font-medium">Freelance Full Stack Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Remote</p>
                  <p>2023 – 2026</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>
                  <strong>Core Platform (BOS):</strong> Enterprise workflow automation platform with visual drag-and-drop editor. Monorepo with 22 applications and 50 shared packages.
                </li>
                <li>Built four SPAs (including Design Studio with React Flow) and four Micro-Frontends via Module Federation.</li>
                <li>Nine REST APIs built with Node.js + Express, deployed as serverless functions on AWS Lambda.</li>
                <li>Implemented Repository pattern, functional DI, dynamic plugin system, Azure AD auth with JWT, WebSockets, and full observability (Sentry, PostHog, Grafana).</li>
                <li>
                  <strong>TaskX:</strong> TypeScript monorepo with serverless AWS backend and Angular frontend with React micro-frontends.
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Proyecto404</h3>
                  <p className="text-lg text-purple-600 font-medium">Freelance Full Stack Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Remote</p>
                  <p>2020 – 2023</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>
                  <strong>Proyecto404:</strong> News kiosk platform focused on analytics and smart research for the financial sector. Tech stack: ReactJS + Node.js.
                </li>
                <li>
                  <strong>BaNorte Chat Assistant:</strong> Development of chat assistant for Banorte's mobile and web applications. Tech stack: ReactJS.
                </li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Various Clients (via A-Digital and others)</h3>
                  <p className="text-lg text-purple-600 font-medium">Freelance Full Stack Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Remote</p>
                  <p>2012 – 2022</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Real estate platforms: Menorcasa, Redorka, Fincas Moncloa, booking systems and property management dashboards (Firebase, MongoDB, ReactJS).</li>
                <li>ShowUnited: Social network for artists and musicians (ReactJS, React Native, Node.js).</li>
                <li>GoGround: NCAA transportation logistics apps (PHP 7).</li>
                <li>Tienda León SRL: Sales and transport logistics systems (Angular 8).</li>
                <li>Asomafrut: Affiliate management panel (Angular 10).</li>
                <li>E-commerce stores and online newspaper (WordPress, ReactJS).</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Hardineros Systems / Fundasamin</h3>
                  <p className="text-lg text-purple-600 font-medium">Software Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Argentina</p>
                  <p>2012 – 2016</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Medical informatics solutions for hospitals: Otamendi, Trinidad, Cruce, Cullen.</li>
                <li>Development of the CESCAS monitoring system.</li>
                <li>Responsibilities across backend, frontend, and system integrations.</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Avatarla</h3>
                  <p className="text-lg text-purple-600 font-medium">Web Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Argentina</p>
                  <p>2011 – 2012</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Web application development using WordPress and Drupal.</li>
                <li>Participation in projects for Disney and ongoing web support.</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Synapsis (ENDESA Project)</h3>
                  <p className="text-lg text-purple-600 font-medium">SAP/ABAP Programmer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Argentina</p>
                  <p>2010 – 2011</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>SAP/ABAP development for the SAP Window project at ENDESA.</li>
              </ul>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">DeltaOrion Group</h3>
                  <p className="text-lg text-purple-600 font-medium">PHP Developer</p>
                </div>
                <div className="text-right text-gray-600">
                  <p>Argentina</p>
                  <p>2008 – 2010</p>
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                <li>Development of applications for REST API communication for government tax systems.</li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">Education</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Systems Engineering (Incomplete)</h3>
                    <p className="text-gray-600">Faculty of Exact Sciences, UNICEN — Buenos Aires, Argentina</p>
                  </div>
                  <p className="text-gray-600">2004 – 2017</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      High School – Computer Technician with Programming Skills
                    </h3>
                    <p className="text-gray-600">Technical Education School N°3 "D.F. Sarmiento" — Mar del Plata, Argentina</p>
                  </div>
                  <p className="text-gray-600">2001 – 2003</p>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Languages */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">Languages</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• Spanish (Native)</li>
                <li>• English (Upper-Intermediate B2, ongoing C1 studies)</li>
              </ul>
            </section>

            {/* References */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-600 pb-2">References</h2>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>Ariel Fernández — linkedin.com/in/ariel-leonardo-fernandez</li>
                <li>Elina Pérez — ar.linkedin.com/in/elina-perez-b6874423</li>
                <li>Gustavo Sorroche — ar.linkedin.com/in/gustavo-sorroche-49831a52</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
