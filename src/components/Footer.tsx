import React from 'react';
import { Instagram, Facebook, Music } from 'lucide-react';
import { ChefHat } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brown-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-serif">Délice de Zahra</span>
                <span className="text-xs text-cream-300 -mt-1">Pâtisserie & Gourmandise</span>
              </div>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              Un goût raffiné pour chaque moment. Découvrez l'art de la pâtisserie française 
              avec une touche tunisienne authentique.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-serif text-gold-400">Contact</h3>
            <div className="space-y-2 text-sm text-cream-300">
              <p>📍 Avenue Habib Bourguiba, Tunis</p>
              <p>📞 +216 71 123 456</p>
              <p>✉️ contact@delicedezahra.tn</p>
            </div>
            <div className="space-y-1 text-sm text-cream-300">
              <p className="font-medium">Horaires d'ouverture:</p>
              <p>Lun - Sam: 8h00 - 20h00</p>
              <p>Dimanche: 9h00 - 18h00</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold font-serif text-gold-400">Suivez-nous</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center hover:bg-rose-300 transition-colors duration-300 group"
              >
                <Instagram className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors duration-300 group"
              >
                <Facebook className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors duration-300 group"
              >
                <Music className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
            <p className="text-xs text-cream-400">
              Partagez vos moments gourmands avec #DeliceDeZahra
            </p>
          </div>
        </div>

        <div className="border-t border-brown-700 mt-8 pt-6 text-center">
          <p className="text-sm text-cream-400">
            © 2025 Délice de Zahra. Tous droits réservés. | Fait avec ❤️ en Tunisie
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;