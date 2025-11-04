import { Mail, MapPin, Phone, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Elec'RMA</span>
            </div>
            <p className="text-muted-foreground">
              Votre partenaire de confiance pour tous vos besoins en installation électrique professionnelle.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span>contact@elecrma.fr</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Paris, Île-de-France</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Horaires</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>Lundi - Vendredi: 8h - 18h</p>
              <p>Samedi: 9h - 13h</p>
              <p>Dimanche: Fermé</p>
              <p className="text-secondary font-semibold mt-3">Urgences 24/7</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} Elec'RMA. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
