import React, { useState } from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('tous');
  const { addItem } = useCart();

  const categories = [
    { id: 'tous', label: 'Tous' },
    { id: 'gateaux', label: 'Gâteaux' },
    { id: 'macarons', label: 'Macarons' },
    { id: 'tartes', label: 'Tartes' },
    { id: 'petits-fours', label: 'Petits Fours' },
  ];

  const products = [
    {
      id: 1,
      name: 'Gâteau Opéra',
      category: 'gateaux',
      price: '45.000',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Gâteau classique français aux couches de biscuit Joconde, ganache chocolat et glaçage miroir.',
      rating: 5
    },
    {
      id: 2,
      name: 'Macarons Assortis',
      category: 'macarons',
      price: '3.500',
      image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Boîte de 6 macarons aux saveurs variées: vanille, chocolat, framboise, pistache.',
      rating: 5
    },
    {
      id: 3,
      name: 'Tarte aux Fraises',
      category: 'tartes',
      price: '28.000',
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Tarte fraîche garnie de fraises de saison sur crème pâtissière vanille.',
      rating: 5
    },
    {
      id: 4,
      name: 'Éclair au Chocolat',
      category: 'petits-fours',
      price: '8.500',
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Éclair traditionnel fourré à la crème au chocolat et glacé au fondant.',
      rating: 4
    },
    {
      id: 5,
      name: 'Millefeuille Classique',
      category: 'gateaux',
      price: '12.000',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Feuilletage croustillant garni de crème pâtissière et glacé au fondant blanc.',
      rating: 5
    },
    {
      id: 6,
      name: 'Tarte Citron Meringuée',
      category: 'tartes',
      price: '32.000',
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Tarte au citron acidulée surmontée d\'une meringue dorée et légère.',
      rating: 5
    },
    {
      id: 7,
      name: 'Macarons Spéciaux',
      category: 'macarons',
      price: '4.200',
      image: 'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Macarons aux saveurs tunisiennes: fleur d\'oranger, datte, miel et amande.',
      rating: 5
    },
    {
      id: 8,
      name: 'Profiteroles',
      category: 'petits-fours',
      price: '15.000',
      image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Choux garnis de crème vanille, nappés de sauce chocolat chaud.',
      rating: 4
    },
    {
      id: 9,
      name: 'Forêt Noire',
      category: 'gateaux',
      price: '38.000',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      description: 'Gâteau au chocolat, cerises griottines, chantilly et copeaux de chocolat.',
      rating: 5
    }
  ];

  const filteredProducts = selectedCategory === 'tous' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-gold-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success(`${product.name} ajouté au panier!`);
  };
  return (
    <div className="pt-16 lg:pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-cream-100 to-rose-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brown-800 mb-6">
            Nos Gourmandises
          </h1>
          <p className="text-lg text-brown-600 max-w-2xl mx-auto">
            Découvrez notre collection de pâtisseries artisanales, 
            créées avec passion et savoir-faire traditionnel.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-rose-400 text-white shadow-lg'
                    : 'bg-cream-100 text-brown-700 hover:bg-rose-100 hover:text-rose-600'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm font-semibold text-brown-800">
                      {product.price} TND
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-serif font-semibold text-brown-800">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-1">
                      {renderStars(product.rating)}
                    </div>
                  </div>
                  
                  <p className="text-brown-600 text-sm leading-relaxed mb-4">
                    {product.description}
                  </p>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white py-3 rounded-full font-semibold hover:from-rose-500 hover:to-rose-600 transition-all duration-300 hover:shadow-lg flex items-center justify-center group"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;