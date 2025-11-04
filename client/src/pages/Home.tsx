import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { CheckCircle2, Clock, Lightbulb, Shield, Wrench, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé avec succès ! Nous vous contacterons bientôt.");
    setFormData({ nom: "", email: "", telephone: "", message: "" });
  };

  const services = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Installation Électrique",
      description: "Installation complète de systèmes électriques pour résidences et commerces, conformes aux normes en vigueur.",
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Dépannage d'Urgence",
      description: "Service d'intervention rapide 24/7 pour tous vos problèmes électriques urgents.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Mise aux Normes",
      description: "Vérification et mise en conformité de vos installations électriques selon les normes NF C 15-100.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Éclairage LED",
      description: "Installation de solutions d'éclairage LED économiques et écologiques pour réduire votre consommation.",
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Diagnostic Électrique",
      description: "Diagnostic complet de vos installations pour identifier les risques et optimiser la sécurité.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Maintenance Préventive",
      description: "Contrats de maintenance pour assurer la longévité et la sécurité de vos installations.",
    },
  ];

  const projets = [
    {
      title: "Rénovation Complète",
      description: "Installation électrique complète d'une maison de 200m²",
      image: "/hero-electrical.jpg",
    },
    {
      title: "Commerce Local",
      description: "Mise aux normes d'un local commercial de 150m²",
      image: "/service-1.jpg",
    },
    {
      title: "Immeuble Résidentiel",
      description: "Rénovation du tableau électrique d'un immeuble de 12 appartements",
      image: "/service-2.jpg",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section
        id="accueil"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 pt-16"
      >
        <div className="absolute inset-0 bg-[url('/hero-electrical.jpg')] bg-cover bg-center opacity-10" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Installation Électrique
              <span className="block text-primary mt-2">Professionnelle</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Elec'RMA vous accompagne dans tous vos projets électriques avec expertise, 
              fiabilité et conformité aux normes les plus strictes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Demander un Devis
              </Button>
              <Button size="lg" variant="outline" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>
                Nos Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des solutions électriques complètes pour répondre à tous vos besoins, 
              du résidentiel au commercial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                    {service.icon}
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="apropos" className="py-20 bg-accent/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Pourquoi Choisir Elec'RMA ?
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Expertise Certifiée</h3>
                    <p className="text-muted-foreground">
                      Nos électriciens sont certifiés et formés aux dernières normes de sécurité électrique.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Garantie Qualité</h3>
                    <p className="text-muted-foreground">
                      Tous nos travaux sont garantis et respectent scrupuleusement les normes NF C 15-100.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Disponibilité 24/7</h3>
                    <p className="text-muted-foreground">
                      Service d'urgence disponible jour et nuit pour vos interventions critiques.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/service-1.jpg"
                alt="Électricien au travail"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos Réalisations
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez quelques-uns de nos projets récents et la qualité de notre travail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projets.map((projet, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={projet.image}
                    alt={projet.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{projet.title}</CardTitle>
                  <CardDescription>{projet.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-accent/30">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Contactez-Nous
              </h2>
              <p className="text-lg text-muted-foreground">
                Besoin d'un devis ou d'une intervention ? Remplissez le formulaire ci-dessous.
              </p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-foreground mb-2">
                      Nom complet
                    </label>
                    <Input
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      required
                      placeholder="Jean Dupont"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="jean.dupont@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-foreground mb-2">
                      Téléphone
                    </label>
                    <Input
                      id="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                      required
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      placeholder="Décrivez votre projet ou votre besoin..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Envoyer le Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
