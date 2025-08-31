import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Heart } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 fade-in">
            Délice de <span className="text-gold-400">Zahra</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light slide-up opacity-90">
            Un goût raffiné pour chaque moment
          </p>
          <p className="text-lg mb-10 max-w-2xl mx-auto leading-relaxed slide-up opacity-80">
            Découvrez l'art de la pâtisserie française sublimé par la tradition tunisienne. 
            Chaque création est un voyage gustatif unique, préparé avec passion et savoir-faire.
          </p>
          <Link
            to="/gourmandises"
            className="inline-flex items-center bg-gradient-to-r from-rose-400 to-rose-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transition-all duration-300 hover:scale-105 hover:shadow-xl group"
          >
            Découvrez nos créations
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-4">
              Pourquoi choisir Délice de Zahra ?
            </h2>
            <p className="text-lg text-brown-600 max-w-2xl mx-auto">
              Notre engagement envers l'excellence se reflète dans chaque détail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">
                Qualité Premium
              </h3>
              <p className="text-brown-600 leading-relaxed">
                Ingrédients sélectionnés avec soin, techniques artisanales traditionnelles 
                pour une qualité exceptionnelle.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">
                Créations Uniques
              </h3>
              <p className="text-brown-600 leading-relaxed">
                Fusion harmonieuse entre l'élégance française et l'authenticité 
                des saveurs tunisiennes.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-300 to-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-brown-800 mb-3">
                Fait avec Passion
              </h3>
              <p className="text-brown-600 leading-relaxed">
                Chaque pâtisserie est préparée avec amour et dévouement pour 
                créer des moments inoubliables.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-4">
              Nos Spécialités
            </h2>
            <p className="text-lg text-brown-600 max-w-2xl mx-auto">
              Un aperçu de nos créations les plus appréciées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Macarons Artisanaux',
                image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                description: 'Délicats macarons aux saveurs raffinées'
              },
              {
                name: 'Tarte aux Fruits',
                image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                description: 'Tartes fraîches aux fruits de saison'
              },
              {
                name: 'Gâteaux Personnalisés',
                image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
                description: 'Créations sur mesure pour vos événements'
              }
            ].map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-serif font-semibold mb-1">{item.name}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gourmandises"
              className="inline-flex items-center bg-gradient-to-r from-gold-400 to-gold-500 text-brown-800 px-8 py-3 rounded-full font-semibold hover:from-gold-500 hover:to-gold-600 transition-all duration-300 hover:scale-105 hover:shadow-lg group"
            >
              Voir toutes nos gourmandises
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;