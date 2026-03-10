import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import { motion } from "framer-motion";
import { CheckCircle, MapPin, Briefcase, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface JobPageProps {
  title: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  type: string;
}

const JobPage = ({ title, description, responsibilities, requirements, type }: JobPageProps) => {
  return (
    <Layout>
      <PageBanner
        title={title}
        breadcrumbs={[{ label: "Home", path: "/" }, { label: "Career", path: "/career" }, { label: title }]}
        backgroundImage="/images/banner-about.jpg"
      />

      <section className="py-24 bg-background">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="flex items-center gap-1.5 text-sm bg-card border border-border text-muted-foreground px-4 py-2 rounded-full">
                <MapPin size={14} className="text-primary" /> Remote
              </span>
              <span className="flex items-center gap-1.5 text-sm bg-card border border-border text-muted-foreground px-4 py-2 rounded-full">
                <Briefcase size={14} className="text-primary" /> {type}
              </span>
              <span className="flex items-center gap-1.5 text-sm bg-card border border-border text-muted-foreground px-4 py-2 rounded-full">
                <Clock size={14} className="text-primary" /> Immediate
              </span>
            </div>

            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">{description}</p>

            <div className="mb-10 bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">Responsibilities</h3>
              <ul className="space-y-3">
                {responsibilities.map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{r}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mb-10 bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">Requirements</h3>
              <ul className="space-y-3">
                {requirements.map((r, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{r}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/contactus"
                className="inline-flex items-center gap-2 btn-gradient text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20"
              >
                Apply Now
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/career"
                className="inline-flex items-center gap-2 border border-border text-foreground px-8 py-4 rounded-full font-semibold text-lg hover:border-primary hover:text-primary transition-all"
              >
                Back to Careers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export const GraphicDesignerPage = () => (
  <JobPage
    title="Graphic Designer"
    type="Internship"
    description="We're looking for a creative Graphic Designer to join our team and help create stunning visual content for our clients."
    responsibilities={[
      "Create visual concepts using design software",
      "Develop graphics for social media, websites, and marketing materials",
      "Collaborate with the marketing team on brand identity",
      "Maintain brand consistency across all design deliverables",
      "Stay updated with design trends and best practices",
    ]}
    requirements={[
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)",
      "Strong creative and artistic skills",
      "Understanding of color theory and typography",
      "Portfolio showcasing relevant work",
      "Good communication and collaboration skills",
    ]}
  />
);

export const VideoEditorPage = () => (
  <JobPage
    title="Video Editor"
    type="Internship"
    description="Join us as a Video Editor to create compelling video content that engages audiences and tells stories."
    responsibilities={[
      "Edit raw footage into polished videos",
      "Add effects, transitions, and graphics",
      "Color correct and enhance video quality",
      "Create short-form content for social media",
      "Collaborate with the creative team on video concepts",
    ]}
    requirements={[
      "Proficiency in video editing software (Premiere Pro, After Effects, Final Cut)",
      "Understanding of video formats and codecs",
      "Strong sense of timing and storytelling",
      "Creative eye for visual composition",
      "Ability to work under deadlines",
    ]}
  />
);

export const UIUXDesignerPage = () => (
  <JobPage
    title="UI/UX Designer"
    type="Internship"
    description="We're seeking a UI/UX Designer passionate about creating intuitive and beautiful user experiences."
    responsibilities={[
      "Design wireframes, prototypes, and high-fidelity mockups",
      "Conduct user research and usability testing",
      "Create user flows and information architecture",
      "Collaborate with developers on implementation",
      "Maintain and improve design systems",
    ]}
    requirements={[
      "Proficiency in Figma, Sketch, or Adobe XD",
      "Understanding of UI/UX design principles",
      "Knowledge of responsive and mobile-first design",
      "Strong problem-solving and analytical skills",
      "Portfolio demonstrating design process and outcomes",
    ]}
  />
);

export const FullstackDeveloperPage = () => (
  <JobPage
    title="Full Stack Developer"
    type="Full-time"
    description="Join our engineering team as a Full Stack Developer to build scalable web applications and digital solutions."
    responsibilities={[
      "Develop and maintain web applications",
      "Write clean, efficient, and reusable code",
      "Collaborate with designers and product team",
      "Implement responsive and accessible UI components",
      "Optimize applications for performance and scalability",
    ]}
    requirements={[
      "Strong knowledge of HTML, CSS, JavaScript, and React",
      "Experience with Node.js and backend technologies",
      "Familiarity with databases (SQL/NoSQL)",
      "Understanding of RESTful APIs and version control (Git)",
      "Problem-solving mindset and attention to detail",
    ]}
  />
);

export const WordPressDeveloperPage = () => (
  <JobPage
    title="WordPress Developer"
    type="Internship"
    description="We're looking for a WordPress Developer to create and maintain custom WordPress websites for our clients."
    responsibilities={[
      "Build custom WordPress themes and plugins",
      "Customize existing themes and templates",
      "Optimize websites for speed and SEO",
      "Integrate third-party APIs and services",
      "Provide technical support and maintenance",
    ]}
    requirements={[
      "Strong knowledge of WordPress, PHP, HTML, CSS, and JavaScript",
      "Experience with page builders (Elementor, WPBakery)",
      "Understanding of WooCommerce",
      "Knowledge of WordPress security best practices",
      "Ability to troubleshoot and debug issues",
    ]}
  />
);
