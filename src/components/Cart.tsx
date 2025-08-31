import React from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { state, removeItem, updateQuantity, closeCart, getTotalPrice } = useCart();

  const formatPrice = (price: number) => {
    return (price / 1000).toFixed(3);
  };

  if (!state.isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity duration-300"
        onClick={closeCart}
      />
      
      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-rose-500" />
            <h2 className="text-xl font-serif font-semibold text-brown-800">
              Votre Panier
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-cream-100 rounded-full transition-colors duration-200"
          >
            <X className="w-6 h-6 text-brown-600" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {state.items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-cream-300 mx-auto mb-4" />
              <p className="text-brown-600 mb-4">Votre panier est vide</p>
              <Link
                to="/gourmandises"
                onClick={closeCart}
                className="inline-block bg-gradient-to-r from-rose-400 to-rose-500 text-white px-6 py-2 rounded-full font-medium hover:from-rose-500 hover:to-rose-600 transition-all duration-300"
              >
                Découvrir nos produits
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 bg-cream-50 p-4 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-brown-800 text-sm">{item.name}</h3>
                    <p className="text-rose-500 font-semibold text-sm">{item.price} TND</p>
                    
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-cream-200 hover:bg-cream-300 rounded-full flex items-center justify-center transition-colors duration-200"
                      >
                        <Minus className="w-4 h-4 text-brown-600" />
                      </button>
                      
                      <span className="w-8 text-center font-medium text-brown-800">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-cream-200 hover:bg-cream-300 rounded-full flex items-center justify-center transition-colors duration-200"
                      >
                        <Plus className="w-4 h-4 text-brown-600" />
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-cream-200 p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-serif font-semibold text-brown-800">Total:</span>
              <span className="text-xl font-bold text-rose-500">
                {formatPrice(getTotalPrice())} TND
              </span>
            </div>
            
            <Link
              to="/checkout"
              onClick={closeCart}
              className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white py-3 rounded-full font-semibold hover:from-rose-500 hover:to-rose-600 transition-all duration-300 hover:shadow-lg flex items-center justify-center"
            >
              Procéder au checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;