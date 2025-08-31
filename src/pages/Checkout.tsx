import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CreditCard, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { state, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
    deliveryMethod: 'pickup', // pickup or delivery
    paymentMethod: 'cash', // cash or card
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate order processing
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      toast.success('Votre commande a été enregistrée avec succès!');
      
      // Redirect to home after 3 seconds
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 1000);
  };

  const formatPrice = (price: number) => {
    return (price / 1000).toFixed(3);
  };

  const deliveryFee = formData.deliveryMethod === 'delivery' ? 5000 : 0;
  const totalWithDelivery = getTotalPrice() + deliveryFee;

  if (state.items.length === 0 && !orderPlaced) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-semibold text-brown-800 mb-4">
            Votre panier est vide
          </h1>
          <Link
            to="/gourmandises"
            className="inline-flex items-center bg-gradient-to-r from-rose-400 to-rose-500 text-white px-6 py-3 rounded-full font-medium hover:from-rose-500 hover:to-rose-600 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour aux produits
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="pt-16 lg:pt-20 min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center bg-white p-8 rounded-2xl shadow-lg">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-2xl font-serif font-semibold text-brown-800 mb-4">
            Commande Confirmée!
          </h1>
          <p className="text-brown-600 mb-6">
            Merci pour votre commande. Nous vous contacterons bientôt pour confirmer 
            les détails de {formData.deliveryMethod === 'pickup' ? 'récupération' : 'livraison'}.
          </p>
          <div className="bg-cream-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-brown-600">
              Un email de confirmation sera envoyé à <strong>{formData.email}</strong>
            </p>
          </div>
          <p className="text-sm text-brown-500">
            Redirection automatique vers l'accueil...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            to="/gourmandises"
            className="inline-flex items-center text-brown-600 hover:text-rose-500 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour aux produits
          </Link>
        </div>

        <h1 className="text-3xl md:text-4xl font-serif font-bold text-brown-800 mb-8">
          Finaliser votre commande
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
              {/* Personal Information */}
              <div>
                <h2 className="text-xl font-serif font-semibold text-brown-800 mb-4">
                  Informations personnelles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brown-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="elegant-input"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="elegant-input"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="elegant-input"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="elegant-input"
                      placeholder="+216 XX XXX XXX"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Method */}
              <div>
                <h2 className="text-xl font-serif font-semibold text-brown-800 mb-4">
                  Mode de récupération
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="relative">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="pickup"
                      checked={formData.deliveryMethod === 'pickup'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.deliveryMethod === 'pickup'
                        ? 'border-rose-400 bg-rose-50'
                        : 'border-cream-300 hover:border-rose-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-6 h-6 text-rose-500" />
                        <div>
                          <p className="font-medium text-brown-800">Récupération en magasin</p>
                          <p className="text-sm text-brown-600">Gratuit</p>
                        </div>
                      </div>
                    </div>
                  </label>

                  <label className="relative">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      value="delivery"
                      checked={formData.deliveryMethod === 'delivery'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.deliveryMethod === 'delivery'
                        ? 'border-rose-400 bg-rose-50'
                        : 'border-cream-300 hover:border-rose-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 text-rose-500" />
                        <div>
                          <p className="font-medium text-brown-800">Livraison à domicile</p>
                          <p className="text-sm text-brown-600">5.000 TND</p>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Address (only if delivery) */}
              {formData.deliveryMethod === 'delivery' && (
                <div>
                  <h2 className="text-xl font-serif font-semibold text-brown-800 mb-4">
                    Adresse de livraison
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-brown-700 mb-2">
                        Adresse complète *
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleInputChange}
                        className="elegant-input"
                        placeholder="Rue, numéro, étage..."
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-brown-700 mb-2">
                          Ville *
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          className="elegant-input"
                          placeholder="Tunis"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-brown-700 mb-2">
                          Code postal
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          className="elegant-input"
                          placeholder="1000"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Payment Method */}
              <div>
                <h2 className="text-xl font-serif font-semibold text-brown-800 mb-4">
                  Mode de paiement
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="relative">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.paymentMethod === 'cash'
                        ? 'border-rose-400 bg-rose-50'
                        : 'border-cream-300 hover:border-rose-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">€</span>
                        </div>
                        <div>
                          <p className="font-medium text-brown-800">Paiement en espèces</p>
                          <p className="text-sm text-brown-600">À la {formData.deliveryMethod === 'pickup' ? 'récupération' : 'livraison'}</p>
                        </div>
                      </div>
                    </div>
                  </label>

                  <label className="relative">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    <div className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      formData.paymentMethod === 'card'
                        ? 'border-rose-400 bg-rose-50'
                        : 'border-cream-300 hover:border-rose-300'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <CreditCard className="w-6 h-6 text-rose-500" />
                        <div>
                          <p className="font-medium text-brown-800">Carte bancaire</p>
                          <p className="text-sm text-brown-600">À la {formData.deliveryMethod === 'pickup' ? 'récupération' : 'livraison'}</p>
                        </div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-brown-700 mb-2">
                  Notes spéciales (optionnel)
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="elegant-input resize-none"
                  placeholder="Instructions spéciales, allergies, préférences..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white py-4 rounded-full font-semibold text-lg hover:from-rose-500 hover:to-rose-600 transition-all duration-300 hover:shadow-lg"
              >
                Confirmer la commande
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-serif font-semibold text-brown-800 mb-6">
                Récapitulatif de commande
              </h2>

              {/* Items */}
              <div className="space-y-4 mb-6">
                {state.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-brown-800 text-sm">{item.name}</p>
                      <p className="text-xs text-brown-600">Quantité: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-rose-500 text-sm">
                      {formatPrice(parseFloat(item.price.replace('.', '')) * item.quantity)} TND
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-cream-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-brown-600">Sous-total:</span>
                  <span className="text-brown-800">{formatPrice(getTotalPrice())} TND</span>
                </div>
                
                {formData.deliveryMethod === 'delivery' && (
                  <div className="flex justify-between text-sm">
                    <span className="text-brown-600">Livraison:</span>
                    <span className="text-brown-800">{formatPrice(deliveryFee)} TND</span>
                  </div>
                )}
                
                <div className="flex justify-between text-lg font-semibold pt-2 border-t border-cream-200">
                  <span className="text-brown-800">Total:</span>
                  <span className="text-rose-500">{formatPrice(totalWithDelivery)} TND</span>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-cream-200">
                <h3 className="font-semibold text-brown-800 mb-4">Besoin d'aide?</h3>
                <div className="space-y-2 text-sm text-brown-600">
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-rose-400" />
                    <span>+216 71 123 456</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-rose-400" />
                    <span>contact@delicedezahra.tn</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;