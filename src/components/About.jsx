import SplitText from './SplitText';
export default function About() {
  return (
    <section 
      id="about" 
      className="liquid-glass relative my-10 mx-6 md:mx-auto py-20 px-6 md:px-12 max-w-6xl rounded-[2rem]"
    >
      {/* Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <div className="glass-chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
          <span className="text-xs font-semibold tracking-widest uppercase text-gray-600">My Background</span>
        </div>
        <SplitText text="About Me" className="font-display font-bold text-3xl md:text-4xl text-gray-900 tracking-tight" tag="h2" delay={30} />
        <div className="w-12 h-1 bg-gray-900 rounded-full mt-6" />
      </div>

      <div className="max-w-4xl mx-auto space-y-8 text-center md:text-left">
        <p className="text-gray-600 font-sans leading-relaxed text-lg">
          I am a Full Stack Java Developer with 4+ years of experience building Spring Boot microservices, REST APIs, and React.js frontends across financial services (Vanguard Group, Infosys) and retail healthcare (CVS Health via Insight Global), while pursuing an M.S. in Artificial Intelligence.
        </p>
        
        <p className="text-gray-600 font-sans leading-relaxed text-lg">
          My engineering background spans cloud-native infrastructure and delivery—including AWS EKS, Red Hat OpenShift, Docker, Kubernetes, Terraform, Redis, RabbitMQ, OAuth 2.0, and CI/CD pipelines—as well as integrating Generative AI features using Amazon Bedrock and OpenAI APIs.
        </p>

        <p className="text-gray-600 font-sans leading-relaxed text-lg">
          Alongside enterprise backend and frontend engineering, I build MCP-powered AI agents and human-in-the-loop automation systems, including Igris AI Commander (Telegram AI agent) and IBot (a multi-agent desktop assistant).
        </p>
      </div>
    </section>
  );
}
