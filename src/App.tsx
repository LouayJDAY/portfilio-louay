import { useState } from "react";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Separator } from "./components/ui/separator";
import { ProjectCard } from "./components/ProjectCard";
import { SkillCard } from "./components/SkillCard";
import { ExperienceCard } from "./components/ExperienceCard";
import { ContactForm } from "./components/ContactForm";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { Toaster } from "./components/ui/sonner";
import { 
  Code2, 
  Palette, 
  Database, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter,
  Menu,
  X,
  Download
} from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const projects = [
    {
      title: "Application E-Commerce",
      description: "Plateforme de commerce en ligne complète avec panier, paiement et gestion des commandes.",
      image: "https://images.unsplash.com/photo-1677214467820-ab069619bbb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ258ZW58MXx8fHwxNzYxMTE5MTk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["React", "TypeScript", "Stripe", "Tailwind"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Application Mobile Social",
      description: "Réseau social mobile avec fonctionnalités de partage, messagerie et notifications en temps réel.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYxMDUyMzA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["React Native", "Firebase", "Redux"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Dashboard Analytics",
      description: "Tableau de bord interactif pour visualiser et analyser des données en temps réel.",
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTAxMTg0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Next.js", "Chart.js", "PostgreSQL"],
      demoUrl: "#",
      githubUrl: "#"
    }
  ];

  const skills = [
    {
      title: "Frontend",
      icon: Code2,
      skills: ["React & Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"]
    },
    {
      title: "Design",
      icon: Palette,
      skills: ["UI/UX Design", "Figma", "Adobe XD", "Responsive Design"]
    },
    {
      title: "Backend",
      icon: Database,
      skills: ["Node.js", "PostgreSQL", "API REST", "MongoDB"]
    }
  ];

  const experiences = [
    {
      company: "Tech Innovation Inc.",
      position: "Développeur Full Stack Senior",
      period: "2022 - Présent",
      description: "Développement d'applications web modernes et évolutives pour des clients internationaux.",
      achievements: [
        "Amélioration des performances de 40% sur l'application principale",
        "Migration réussie vers une architecture microservices",
        "Mentorat de 3 développeurs juniors"
      ],
      technologies: ["React", "Node.js", "AWS", "Docker"]
    },
    {
      company: "Digital Solutions Ltd",
      position: "Développeur Frontend",
      period: "2020 - 2022",
      description: "Création d'interfaces utilisateur modernes et responsive pour des applications web.",
      achievements: [
        "Développement de 15+ projets clients",
        "Mise en place d'un système de design componentisé",
        "Réduction du temps de chargement de 50%"
      ],
      technologies: ["React", "Vue.js", "SASS", "Jest"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <BackgroundEffects />
      <Toaster />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <span className="font-bold">Mon Portfolio</span>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection("about")} className="hover:text-primary transition-colors">
                À propos
              </button>
              <button onClick={() => scrollToSection("skills")} className="hover:text-primary transition-colors">
                Compétences
              </button>
              <button onClick={() => scrollToSection("projects")} className="hover:text-primary transition-colors">
                Projets
              </button>
              <button onClick={() => scrollToSection("experience")} className="hover:text-primary transition-colors">
                Expérience
              </button>
              <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <button onClick={() => scrollToSection("about")} className="block w-full text-left hover:text-primary transition-colors">
                À propos
              </button>
              <button onClick={() => scrollToSection("skills")} className="block w-full text-left hover:text-primary transition-colors">
                Compétences
              </button>
              <button onClick={() => scrollToSection("projects")} className="block w-full text-left hover:text-primary transition-colors">
                Projets
              </button>
              <button onClick={() => scrollToSection("experience")} className="block w-full text-left hover:text-primary transition-colors">
                Expérience
              </button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left hover:text-primary transition-colors">
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <Badge className="mb-4">Disponible pour des projets</Badge>
              <h1 className="mb-4">
                Bonjour, je suis <span className="text-primary">Louay</span>
              </h1>
              <h2 className="mb-6 text-muted-foreground">
                Développeur Full Stack & Designer UI/UX
              </h2>
              <p className="mb-8 text-muted-foreground max-w-2xl">
                Passionné par la création d'expériences numériques exceptionnelles. 
                Je conçois et développe des applications web modernes, performantes et accessibles.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Button onClick={() => scrollToSection("contact")}>
                  <Mail className="w-4 h-4 mr-2" />
                  Me contacter
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger CV
                </Button>
              </div>
              <div className="flex gap-4 mt-8 justify-center lg:justify-start">
                <a href="#" className="hover:text-primary transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="public/images/profile2.png"
                  alt="Portrait professionnel"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">À propos de moi</h2>
            <p className="text-muted-foreground mb-4">
              Avec plus de 5 ans d'expérience dans le développement web, je me spécialise dans 
              la création d'applications performantes et élégantes. Mon approche combine expertise 
              technique et sens du design pour créer des produits qui répondent aux besoins des utilisateurs.
            </p>
            <p className="text-muted-foreground">
              Toujours à l'affût des dernières technologies, j'aime relever de nouveaux défis et 
              collaborer avec des équipes passionnées pour donner vie à des projets ambitieux.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Compétences</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technologies et outils que je maîtrise pour créer des applications exceptionnelles
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {skills.map((skill, index) => (
              <SkillCard key={index} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Projets récents</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une sélection de projets sur lesquels j'ai travaillé
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Expérience professionnelle</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Mon parcours et mes réalisations
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-6">
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} {...experience} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Contactez-moi</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Vous avez un projet en tête ? N'hésitez pas à me contacter
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">
              © 2025 Alex Martin. Tous droits réservés.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}