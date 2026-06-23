import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ChevronLeft, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { menuCategories, getAllMenuItems, type MenuItem } from '../data/menu';
import MenuCard from '../components/MenuCard';

const allItems = getAllMenuItems();
type DietFilter = 'all' | 'veg' | 'nonveg' | 'jain' | 'vegan';
type SortBy = 'default' | 'popularity' | 'price-low' | 'price-high';

export default function MenuPage() {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [sortBy, setSortBy] = useState<SortBy>('default');
  const [selectedSub, setSelectedSub] = useState<string>('All');
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = menuCategories.find(c => c.id === categoryId);

  const items = useMemo(() => {
    let result: MenuItem[] = [];
    if (categoryId) { result = allItems[categoryId] || []; }
    else { result = Object.values(allItems).flat(); }

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(item => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.subcategory.toLowerCase().includes(q));
    }
    if (dietFilter === 'veg') result = result.filter(i => i.isVeg);
    else if (dietFilter === 'nonveg') result = result.filter(i => !i.isVeg);
    else if (dietFilter === 'jain') result = result.filter(i => i.isJain);
    else if (dietFilter === 'vegan') result = result.filter(i => i.isVegan);
    if (selectedSub !== 'All') { result = result.filter(i => i.subcategory === selectedSub); }

    if (sortBy === 'popularity') result.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    else if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);

    return result;
  }, [categoryId, search, dietFilter, selectedSub, sortBy]);

  const subcategories = currentCategory ? ['All', ...currentCategory.subcategories] : ['All'];
  const tc = isLight ? 'text-gray-800' : 'text-ivory';
  const sc = isLight ? 'text-gray-500' : 'text-ivory/40';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          {categoryId && (
            <Link to="/menu" className={`p-2 rounded-full border transition-all ${isLight ? 'border-gray-200 text-gray-500 hover:text-gold' : 'border-gold/20 text-gold/60 hover:text-gold'}`}>
              <ChevronLeft size={18} />
            </Link>
          )}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {currentCategory && <span className="text-2xl">{currentCategory.icon}</span>}
              <h1 className={`font-display text-2xl sm:text-3xl ${tc}`}>{currentCategory ? currentCategory.name : 'Full Menu'}</h1>
            </div>
            {currentCategory && <p className={`text-sm ${sc} mt-0.5`}>{currentCategory.description}</p>}
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`p-2.5 rounded-full border transition-all ${isLight ? 'border-gray-200 text-gray-500' : 'border-gold/20 text-gold/60'}`}>
            <SlidersHorizontal size={18} />
          </button>
        </div>

        <div className="relative mb-4">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/30" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder={t('menu.search')}
            className={`w-full pl-11 pr-10 py-3.5 rounded-xl border text-sm focus:outline-none focus:border-gold/30 transition-colors ${isLight ? 'bg-white border-gray-200 text-gray-800 placeholder:text-gray-400' : 'bg-dark-card border-dark-border text-ivory placeholder:text-ivory/30'}`} />
          {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/30 hover:text-ivory/60"><X size={16} /></button>}
        </div>

        {showFilters && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mb-6 glass-card rounded-xl p-4 space-y-4">
            <div>
              <p className="text-xs text-gold/60 tracking-wider uppercase mb-3">{t('menu.filterBy')}</p>
              <div className="flex flex-wrap gap-2">
                {(['all', 'veg', 'nonveg', 'jain', 'vegan'] as DietFilter[]).map(filter => (
                  <button key={filter} onClick={() => setDietFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${dietFilter === filter ? 'bg-gold text-matte-black border-gold' : isLight ? 'border-gray-200 text-gray-600 hover:border-gold/40' : 'border-gold/20 text-ivory/60 hover:border-gold/40'}`}>
                    {t(`menu.${filter === 'nonveg' ? 'nonveg' : filter}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gold/60 tracking-wider uppercase mb-3 flex items-center gap-1"><ArrowUpDown size={10} /> Sort By</p>
              <div className="flex flex-wrap gap-2">
                {([['default', 'Default'], ['popularity', 'Popularity'], ['price-low', 'Price: Low'], ['price-high', 'Price: High']] as [SortBy, string][]).map(([val, label]) => (
                  <button key={val} onClick={() => setSortBy(val)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${sortBy === val ? 'bg-gold text-matte-black border-gold' : isLight ? 'border-gray-200 text-gray-600 hover:border-gold/40' : 'border-gold/20 text-ivory/60 hover:border-gold/40'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentCategory && (
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 -mx-4 px-4">
            {subcategories.map(sub => (
              <button key={sub} onClick={() => setSelectedSub(sub)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium border transition-all whitespace-nowrap ${selectedSub === sub ? 'bg-gold text-matte-black border-gold' : isLight ? 'border-gray-200 text-gray-600 hover:border-gold/30' : 'border-dark-border text-ivory/50 hover:border-gold/30'}`}>
                {sub}
              </button>
            ))}
          </div>
        )}

        {!categoryId && !search && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-10">
            {menuCategories.map(cat => (
              <Link key={cat.id} to={`/menu/${cat.id}`} className="glass-card rounded-xl p-4 text-center group hover:border-gold/30 transition-all">
                <div className="text-2xl mb-2">{cat.icon}</div>
                <p className={`text-xs font-display ${isLight ? 'text-gray-800 group-hover:text-gold' : 'text-ivory group-hover:text-gold'} transition-colors`}>{cat.name}</p>
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-4">
          <p className={`text-xs ${sc}`}>{items.length} items</p>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => <MenuCard key={item.id} item={item} index={i} />)}
        </div>

        {items.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">{'\u{1F37D}\uFE0F'}</div>
            <p className={`font-elegant text-lg italic ${sc}`}>No dishes found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
