import SplitText from './SplitText';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Java Developer',
    company: 'Vanguard Group',
    period: 'Nov 2024 – Dec 2025',
    description: 'Digital Wealth Management Platform — portfolios, transactions, market data, fund transfers.',
    achievements: [
      'Developed Spring Boot microservices and REST APIs for portfolio management, transaction history, and fund transfers, with React.js frontend components integrated to those APIs.',
      'Added Redis caching and asynchronous processing to improve API response times; built event-driven Node.js middleware for real-time transaction updates and push notifications.',
      'Contributed to Generative AI features (investment summaries, chatbot interactions) using Amazon Bedrock and OpenAI APIs.',
      'Supported deployments on AWS EKS, maintained Terraform configurations, and used Jenkins CI/CD and the ELK Stack for builds, logging, and troubleshooting; supported OAuth 2.0 security.'
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'Node.js', 'Redis', 'Amazon Bedrock', 'OpenAI APIs', 'AWS EKS', 'Terraform', 'Jenkins', 'ELK Stack', 'OAuth 2.0']
  },
  {
    role: 'Java Backend Developer',
    company: 'Insight Global (Client: CVS Health), USA',
    period: 'May 2023 – Nov 2024',
    description: 'CVS ExtraCare Loyalty Program — personalized offers and rewards platform.',
    achievements: [
      'Contributed to migrating Spring Boot microservices from PCF to Red Hat OpenShift using Docker and Kubernetes (ConfigMaps, Secrets, deployment configs); supported Java and Spring Boot upgrades.',
      'Developed REST APIs with Spring Boot, documented in Swagger/OpenAPI; moved in-memory caching to Redis, added RabbitMQ messaging, and used Resilience4j circuit breakers.',
      'Wrote JUnit, Mockito, and Cucumber tests with JaCoCo coverage; fixed vulnerabilities and SonarQube findings in Jenkins pipelines.'
    ],
    tech: ['Java', 'Spring Boot', 'Red Hat OpenShift', 'Docker', 'Kubernetes', 'Redis', 'RabbitMQ', 'Resilience4j', 'Swagger/OpenAPI', 'JUnit', 'Mockito', 'Cucumber', 'SonarQube']
  },
  {
    role: 'Software Engineer (Junior Java Full Stack Developer)',
    company: 'Infosys, India',
    period: 'Nov 2020 – Dec 2022',
    description: 'Payment Processing Application Modernization — financial services.',
    achievements: [
      'Helped migrate legacy payment modules to Spring Boot microservices (Java 8); developed REST endpoints and Angular/React.js components connected to MySQL and Cassandra.',
      'Supported OAuth 2.0 with Spring Security; wrote JUnit tests, fixed SonarQube issues and QA defects; used Maven, Git, Jenkins, and GitLab CI/CD in an Agile team.'
    ],
    tech: ['Java 8', 'Spring Boot', 'Spring Security', 'Angular', 'React.js', 'MySQL', 'Cassandra', 'OAuth 2.0', 'JUnit', 'Maven', 'Jenkins', 'GitLab CI/CD']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6 md:px-12 max-w-5xl mx-auto">
      {/* Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="glass-chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-gray-600">My Journey</span>
        </div>
        <SplitText text="Professional Experience" className="font-display font-bold text-3xl md:text-4xl text-gray-900 tracking-tight" tag="h2" delay={30} />
        <div className="w-12 h-1 bg-gray-900 rounded-full mt-6" />
      </div>

      {/* Timeline track container */}
      <div className="relative border-l border-gray-200 ml-4 md:ml-32 space-y-12">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative">
            {/* Timeline Dot Marker */}
            <div className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-700 z-20 shadow-[0_0_0_5px_rgba(219,234,254,0.75)]" />
            
            {/* Date Tag Left Aligned (Desktop Only) */}
            <div className="hidden md:block absolute -left-36 top-7 w-28 text-right pr-6 font-display font-semibold text-sm text-gray-600 tracking-wide">
              {exp.period}
            </div>

            {/* Content Card container */}
            <div className="liquid-glass ml-8 md:ml-10 p-6 md:p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-200">
              
              {/* Date tag mobile view */}
              <div className="md:hidden flex items-center gap-1.5 font-display text-xs font-semibold text-gray-600 mb-3">
                <Calendar size={14} />
                {exp.period}
              </div>

              {/* Title & Metadata */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display font-bold text-lg md:text-xl text-gray-900">
                    {exp.role}
                  </h3>
                  <span className="font-sans text-sm font-medium text-gray-500 flex items-center gap-1.5 mt-1">
                    <Briefcase size={14} className="text-gray-400" />
                    {exp.company}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 font-sans">
                {exp.description}
              </p>

              {/* Achievement Bullet Points */}
              <ul className="space-y-3 font-sans">
                {exp.achievements.map((ach, aIdx) => (
                  <li key={aIdx} className="flex items-start gap-2 text-gray-600 text-xs md:text-sm">
                    <ChevronRight size={14} className="text-gray-400 mt-1 shrink-0" />
                    <span className="leading-relaxed">{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
