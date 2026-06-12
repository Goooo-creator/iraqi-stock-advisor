import { useState, useMemo } from 'react';
import { useCartStore } from '../store/cartStore';
import productsData from '../data/products.json';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchTerm, setSearchTerm] = useState('');
  const addItem = useCartStore((state) => state.addItem);
  const getItemCount = useCartStore((state) => state.getItemCount);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['الكل', ...new Set(productsData.products.map(p => p.category))];
    return cats;
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return productsData.products.filter(product => {
      const matchesCategory = selectedCategory === 'الكل' || product.category === selectedCategory;
      const matchesSearch = product.name.includes(searchTerm) || product.category.includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleAddToCart = (product) => {
    addItem(product);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-2">المتجر</h1>
          <p className="text-amber-50">تصفح مجموعتنا الواسعة من المنتجات المختارة</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Search */}
            <div className="mb-8">
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800/50 border border-amber-500/20 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
              />
            </div>

            {/* Categories */}
            <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-4">الفئات</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-right px-4 py-2 rounded-lg transition ${
                      selectedCategory === category
                        ? 'bg-amber-500 text-white'
                        : 'text-gray-300 hover:bg-slate-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Cart Info */}
            <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-6 mt-6">
              <h3 className="text-lg font-bold text-amber-400 mb-2">السلة</h3>
              <p className="text-gray-300">
                عدد المنتجات: <span className="font-bold text-amber-400">{getItemCount()}</span>
              </p>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-slate-800/50 border border-amber-500/20 rounded-lg overflow-hidden hover:border-amber-500/50 transition transform hover:scale-105"
                  >
                    {/* Product Image */}
                    <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 h-48 flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="p-6">
                      {/* Category Badge */}
                      <div className="inline-block bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                        {product.category}
                      </div>

                      {/* Product Name */}
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                        {product.name}
                      </h3>

                      {/* Price Range */}
                      <p className="text-amber-400 font-bold text-lg mb-2">
                        {product.price_range}
                      </p>

                      {/* Stock Info */}
                      <p className="text-gray-400 text-sm mb-4">
                        المخزون: <span className="text-amber-400">{product.stock}</span>
                      </p>

                      {/* Notes if any */}
                      {product.notes && (
                        <p className="text-amber-300 text-sm mb-4 italic">
                          💡 {product.notes}
                        </p>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 rounded-lg transition"
                        >
                          أضف للسلة
                        </button>
                        <button className="flex-1 border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white font-bold py-2 rounded-lg transition">
                          التفاصيل
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">لم يتم العثور على منتجات</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
