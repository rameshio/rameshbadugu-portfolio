import SplitText from './SplitText';
import { Code2, Cpu, Eye, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: 'Backend & Frontend',
    icon: <Code2 className="text-gray-700" size={24} />,
    description: 'Building Spring Boot microservices, REST APIs, and modern UIs.',
    skills: [
      'Java 8+', 'Spring Boot', 'Spring Security', 'Spring Cloud Stream',
      'Microservices', 'REST APIs', 'Node.js', 'TypeScript',
      'JavaScript', 'SQL', 'React.js', 'Angular', 'HTML5', 'CSS3'
    ]
  },
  {
    title: 'Cloud & Infrastructure',
    icon: <Cpu className="text-gray-700" size={24} />,
    description: 'Deploying resilient cloud-native services and data pipelines.',
    skills: [
      'AWS (EKS)', 'Red Hat OpenShift', 'PCF', 'Docker',
      'Kubernetes', 'Terraform', 'Redis', 'RabbitMQ',
      'MySQL', 'Cassandra', 'Keycloak', 'OAuth 2.0', 'Resilience4j'
    ]
  },
  {
    title: 'DevOps & Testing',
    icon: <Terminal className="text-gray-700" size={24} />,
    description: 'CI/CD automation, observability, and automated test coverage.',
    skills: [
      'Jenkins', 'GitLab CI/CD', 'ELK Stack', 'Maven',
      'Git', 'SonarQube', 'JUnit', 'Mockito',
      'Cucumber', 'JaCoCo', 'Postman', 'Swagger/OpenAPI', 'JIRA'
    ]
  },
  {
    title: 'AI & Agents',
    icon: <Eye className="text-gray-700" size={24} />,
    description: 'Generative AI integration and MCP-based agent automation.',
    skills: [
      'Amazon Bedrock', 'OpenAI APIs', 'AI Agents', 'MCP',
      'Prompt Engineering', 'Human-in-the-Loop Approvals', 'Playwright',
      'Ollama', 'RAG (Foundational)', 'LangChain', 'LangGraph'
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 max-w-6xl mx-auto">
      {/* Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="glass-chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-gray-600">Core Competencies</span>
        </div>
        <SplitText text="My Skills" className="font-display font-bold text-3xl md:text-4xl text-gray-900 tracking-tight" tag="h2" delay={30} />
        <div className="w-12 h-1 bg-gray-900 rounded-full mt-6" />
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="liquid-glass p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-200 flex flex-col justify-between"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gray-100 text-gray-700">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-gray-900">
                    {category.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills Tags Grid */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="glass-chip px-3.5 py-1.5 rounded-lg text-xs font-medium text-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
