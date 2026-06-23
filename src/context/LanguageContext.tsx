import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'en' | 'hi' | 'fr' | 'es';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home', 'nav.menu': 'Menu', 'nav.reserve': 'Reserve', 'nav.order': 'Order',
    'home.welcome': 'Welcome to', 'home.story': 'Our Story', 'home.storyText': 'Nestled in the heart of the city, Maison Dorée is a sanctuary of culinary excellence where tradition meets innovation. Our chefs craft each dish with passion, precision, and the finest ingredients sourced from around the world.',
    'home.signature': 'Signature Dishes', 'home.chef': "Chef's Recommendations", 'home.specials': "Today's Specials",
    'home.offers': 'Featured Offers', 'home.reserve': 'Reserve a Table', 'home.order': 'Order Online',
    'menu.search': 'Search dishes...', 'menu.all': 'All', 'menu.veg': 'Veg', 'menu.nonveg': 'Non-Veg', 'menu.jain': 'Jain', 'menu.vegan': 'Vegan',
    'menu.filterBy': 'Filter by', 'menu.price': 'Price', 'menu.spice': 'Spice Level',
    'item.add': 'Add to Order', 'item.calories': 'calories', 'item.ingredients': 'Ingredients', 'item.allergens': 'Allergens',
    'badge.bestseller': 'Bestseller', 'badge.favorite': 'Favorite', 'badge.recommended': 'Recommended', 'badge.new': 'New', 'badge.chef-special': "Chef's Special",
    'footer.tagline': 'Where Every Meal Becomes a Memory',
  },
  hi: {
    'nav.home': 'होम', 'nav.menu': 'मेनू', 'nav.reserve': 'रिज़र्व', 'nav.order': 'ऑर्डर',
    'home.welcome': 'पधारें', 'home.story': 'हमारी कहानी', 'home.storyText': 'शहर के बीचों-बीच स्थित, मेज़ों डोरी एक पाक उत्कृष्टता का केंद्र है जहाँ परंपरा नवाचार से मिलती है।',
    'home.signature': 'विशेष व्यंजन', 'home.chef': 'शेफ की सिफारिश', 'home.specials': 'आज के स्पेशल',
    'home.offers': 'विशेष ऑफर', 'home.reserve': 'टेबल बुक करें', 'home.order': 'ऑनलाइन ऑर्डर',
    'menu.search': 'व्यंजन खोजें...', 'menu.all': 'सभी', 'menu.veg': 'शाकाहारी', 'menu.nonveg': 'मांसाहारी', 'menu.jain': 'जेन', 'menu.vegan': 'वीगन',
    'menu.filterBy': 'फ़िल्टर', 'menu.price': 'मूल्य', 'menu.spice': 'मसाला स्तर',
    'item.add': 'ऑर्डर में जोड़ें', 'item.calories': 'कैलोरी', 'item.ingredients': 'सामग्री', 'item.allergens': 'एलर्जन',
    'badge.bestseller': 'बेस्टसेलर', 'badge.favorite': 'पसंदीदा', 'badge.recommended': 'अनुशंसित', 'badge.new': 'नया', 'badge.chef-special': 'शेफ स्पेशल',
    'footer.tagline': 'जहाँ हर भोजन एक याद बन जाता है',
  },
  fr: {
    'nav.home': 'Accueil', 'nav.menu': 'Menu', 'nav.reserve': 'Réserver', 'nav.order': 'Commander',
    'home.welcome': 'Bienvenue à', 'home.story': 'Notre Histoire', 'home.storyText': 'Au cœur de la ville, Maison Dorée est un sanctuaire d\'excellence culinaire où tradition rencontre innovation.',
    'home.signature': 'Plats Signature', 'home.chef': 'Recommandations du Chef', 'home.specials': 'Spécialités du Jour',
    'home.offers': 'Offres Spéciales', 'home.reserve': 'Réserver une Table', 'home.order': 'Commander en Ligne',
    'menu.search': 'Rechercher...', 'menu.all': 'Tous', 'menu.veg': 'Végétarien', 'menu.nonveg': 'Non-Végétarien', 'menu.jain': 'Jain', 'menu.vegan': 'Végan',
    'menu.filterBy': 'Filtrer', 'menu.price': 'Prix', 'menu.spice': 'Niveau d\'épice',
    'item.add': 'Ajouter', 'item.calories': 'calories', 'item.ingredients': 'Ingrédients', 'item.allergens': 'Allergènes',
    'badge.bestseller': 'Best-seller', 'badge.favorite': 'Favori', 'badge.recommended': 'Recommandé', 'badge.new': 'Nouveau', 'badge.chef-special': 'Spécialité du Chef',
    'footer.tagline': 'Où Chaque Repas Devient un Souvenir',
  },
  es: {
    'nav.home': 'Inicio', 'nav.menu': 'Menú', 'nav.reserve': 'Reservar', 'nav.order': 'Ordenar',
    'home.welcome': 'Bienvenido a', 'home.story': 'Nuestra Historia', 'home.storyText': 'En el corazón de la ciudad, Maison Dorée es un santuario de excelencia culinaria.',
    'home.signature': 'Platos Signature', 'home.chef': 'Recomendaciones del Chef', 'home.specials': 'Especiales de Hoy',
    'home.offers': 'Ofertas Destacadas', 'home.reserve': 'Reservar Mesa', 'home.order': 'Ordenar en Línea',
    'menu.search': 'Buscar platos...', 'menu.all': 'Todos', 'menu.veg': 'Vegetariano', 'menu.nonveg': 'No Vegetariano', 'menu.jain': 'Jain', 'menu.vegan': 'Vegano',
    'menu.filterBy': 'Filtrar', 'menu.price': 'Precio', 'menu.spice': 'Nivel de Picante',
    'item.add': 'Agregar', 'item.calories': 'calorías', 'item.ingredients': 'Ingredientes', 'item.allergens': 'Alérgenos',
    'badge.bestseller': 'Más Vendido', 'badge.favorite': 'Favorito', 'badge.recommended': 'Recomendado', 'badge.new': 'Nuevo', 'badge.chef-special': 'Especial del Chef',
    'footer.tagline': 'Donde Cada Comida Se Convierte En Un Recuerdo',
  },
};

const LanguageContext = createContext<LanguageContextType>({ lang: 'en', setLang: () => {}, t: (k) => k });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  const t = (key: string) => translations[lang][key] || translations['en'][key] || key;
  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
