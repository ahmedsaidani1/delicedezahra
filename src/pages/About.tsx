import React from 'react';
import { Heart, Award, Users, Clock } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-cream-100 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-brown-800 mb-6">
                À Propos de <span className="text-rose-500">Délice de Zahra</span>
              </h1>
              <p className="text-lg text-brown-600 leading-relaxed mb-6">
                Née de la passion pour l'art culinaire et l'amour des saveurs authentiques, 
                Délice de Zahra est bien plus qu'une simple pâtisserie. C'est un voyage 
                gustatif qui unit l'élégance de la pâtisserie française à la richesse 
                des traditions tunisiennes.
              </p>
              <p className="text-brown-600 leading-relaxed">
                Fondée par Zahra, une artisan pâtissière passionnée, notre maison perpétue 
                l'art de la gourmandise avec un savoir-faire transmis de génération en génération.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Notre atelier"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-lg text-brown-600 max-w-2xl mx-auto">
              Les principes qui guident notre passion pour l'excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">Passion</h3>
              <p className="text-brown-600 text-sm leading-relaxed">
                Chaque création est le fruit d'une passion sincère pour l'art pâtissier.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">Excellence</h3>
              <p className="text-brown-600 text-sm leading-relaxed">
                Nous visons l'excellence dans chaque détail, de la sélection des ingrédients à la présentation.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">Tradition</h3>
              <p className="text-brown-600 text-sm leading-relaxed">
                Respect des techniques traditionnelles alliées à l'innovation moderne.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">Fraîcheur</h3>
              <p className="text-brown-600 text-sm leading-relaxed">
                Préparation quotidienne avec des ingrédients frais et de première qualité.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-cream-100 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Notre histoire"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-6">
                Notre Histoire
              </h2>
              <div className="space-y-4 text-brown-600 leading-relaxed">
                <p>
                  L'histoire de Délice de Zahra commence dans une petite cuisine familiale, 
                  où les recettes se transmettaient de mère en fille. Zahra, inspirée par 
                  sa grand-mère et formée aux techniques françaises, a décidé de créer 
                  un pont entre deux cultures culinaires.
                </p>
                <p>
                  Après des années de perfectionnement en France et un retour aux sources 
                  en Tunisie, elle ouvre sa première pâtisserie avec une vision claire : 
                  offrir des créations qui racontent une histoire, celle de la rencontre 
                  entre tradition et modernité.
                </p>
                <p>
                  Aujourd'hui, Délice de Zahra est reconnue pour ses créations uniques 
                  qui célèbrent le mariage harmonieux des saveurs méditerranéennes et 
                  de l'art pâtissier français.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-4">
              Notre Savoir-Faire
            </h2>
            <p className="text-lg text-brown-600 max-w-2xl mx-auto">
              L'excellence naît de la maîtrise des techniques et de la qualité des ingrédients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-brown-800">
                Ingrédients d'Exception
              </h3>
              <ul className="space-y-3 text-brown-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-rose-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Beurre français AOP pour une texture incomparable</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-rose-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Chocolat Valrhona et cacao pur pour nos ganaches</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-rose-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Fruits frais de saison sélectionnés quotidiennement</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-rose-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Épices et essences naturelles d'origine contrôlée</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-brown-800">
                Techniques Artisanales
              </h3>
              <ul className="space-y-3 text-brown-600">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Pétrissage et façonnage entièrement manuels</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Cuisson traditionnelle au four à sole</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Décoration minutieuse et personnalisée</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-gold-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Respect des temps de repos et de maturation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;