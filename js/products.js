/* Add product photos to assets/images/products/ and replace the image paths below. */
window.SITE_CONFIG = {
  // Enter the business WhatsApp number in international format using digits only.
  whatsappNumber: "2348036743162"
};

window.UchuksStorage = (function () {
  function get(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  }
  function set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }
  return { get: get, set: set };
})();

window.PRODUCTS = [
  {
    id: "Augmentin-antibiotic",
    name: "Augmentin",
    category: "Antibiotics",
    image: "assets/images/products/Augmentin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Amoksiklav-625mg-antibiotic",
    name: "Amoksiklav-625mg",
    category: "Antibiotics",
    image: "assets/images/products/Amoksiklav-625.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Amoksiklav-1000mg-antibiotic",
    name: "Amoksiklav-1000mg",
    category: "Antibiotics",
    image: "assets/images/products/Amoksiklav-1000mg.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ampiclox-antibiotic",
    name: "Ampiclox",
    category: "Antibiotics",
    image: "assets/images/products/product-photo-placeholder.svg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed.",
    verificationStatus: "The former image depicted ampicillin, not Ampiclox. A placeholder is used until a matching image is confirmed."
  },
  {
    id: "Augloclef-625-antibiotic",
    name: "Augloclef-625mg",
    category: "Antibiotics",
    image: "assets/images/products/Augloclef-625.jpeg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Beecham-Ampiclox-antibiotic",
    name: "Beecham-Ampiclox",
    category: "Antibiotics",
    image: "assets/images/products/Beecham-Ampiclox.jpeg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Bactrim-forte(i)-antibiotic",
    name: "Bactrim-forte(i)",
    category: "Antibiotics",
    image: "assets/images/products/Bactrim-forte(i).jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Bactrim-forte(ii)-antibiotic",
    name: "Bactrim-forte(ii)",
    category: "Antibiotics",
    image: "assets/images/products/Bactrim-forte(ii).jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Bactrim-forte(iii)-antibiotic",
    name: "Bactrim-forte(iii)",
    category: "Antibiotics",
    image: "assets/images/products/Bactrim-forte(iii).jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ciprotab-500mg-antibiotic",
    name: "Ciprotab-500mg",
    category: "Antibiotics",
    image: "assets/images/products/Ciprotab-500mg.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ciprotab-TN-antibiotic",
    name: "Ciprotab-TN",
    category: "Antibiotics",
    image: "assets/images/products/Ciprotab-TN.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ciplox-antibiotic",
    name: "Ciplox",
    category: "Antibiotics",
    image: "assets/images/products/Ciplox.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ciprofloxacin-antibiotic-2",
    name: "Ciprofloxacin",
    category: "Antibiotics",
    image: "assets/images/products/Ciproxin.webp",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Doxycap-antibiotic",
    name: "Doxycap",
    category: "Antibiotics",
    image: "assets/images/products/Doxycap.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Doxycap-2-antibiotic",
    name: "Doxycap-II",
    category: "Antibiotics",
    image: "assets/images/products/Doxycap(ii).jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emtrim-480mg-antibiotic",
    name: "Emtrim-480mg",
    category: "Antibiotics",
    image: "assets/images/products/Emtrim-480mg.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emtrim-tab-antibiotic",
    name: "Emtrim-tab",
    category: "Antibiotics",
    image: "assets/images/products/Emtrim-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "L-Flox-antibiotic",
    name: "L-Flox",
    category: "Antibiotics",
    image: "assets/images/products/L-Flox.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Levoxin-500-antibiotic",
    name: "Levoxin-500mg",
    category: "Antibiotics",
    image: "assets/images/products/Levoxin-500.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Levoxin-750-antibiotic",
    name: "Levoxin-750mg",
    category: "Antibiotics",
    image: "assets/images/products/Levoxin-750.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Septrin-antibiotic",
    name: "Septrin",
    category: "Antibiotics",
    image: "assets/images/products/Septrin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Zithromax-antibiotic",
    name: "Zithromax",
    category: "Antibiotics",
    image: "assets/images/products/Zithromax.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Zithromax-500-antibiotic",
    name: "Zithromax-500mg",
    category: "Antibiotics",
    image: "assets/images/products/Zithromax-500.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Zinnat-250mg-antibiotic",
    name: "Zinnat-250mg",
    category: "Antibiotics",
    image: "assets/images/products/Zinnat-250mg.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Zinnat-500mg-antibiotic",
    name: "Zinnat-500mg",
    category: "Antibiotics",
    image: "assets/images/products/Zinnat-500mg.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ciprofloxacin-antibiotic",
    name: "Ciprofloxacin",
    category: "Antibiotics",
    image: "assets/images/products/Ciproxin.webp",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "amatem-antimalarial",
    name: "Amatem Soft Gel",
    category: "Antimalarials",
    image: "assets/images/products/amatem.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Camosunate(1-6)-antimalarial",
    name: "Camosunate(1-6)yrs",
    category: "Antimalarials",
    image: "assets/images/products/Camosunate-baby.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Camosunate-junior-antimalarial",
    name: "Camosunate-junior",
    category: "Antimalarials",
    image: "assets/images/products/Camosunate-junior.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Camosunate-Adult-antimalarial",
    name: "Camosunate-Adult",
    category: "Antimalarials",
    image: "assets/images/products/Camosunate-adult.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Duo-Cotecxin-antimalarial",
    name: "Duo-Cotecxin",
    category: "Antimalarials",
    image: "assets/images/products/Duo-Cotecxin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Amalar-antimalarial",
    name: "Amalar",
    category: "Antimalarials",
    image: "assets/images/products/Amalar.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "LonartDs-antimalarial",
    name: "Lonart DS",
    category: "Antimalarials",
    image: "assets/images/products/LONART-DS.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "P-Alaxin-antimalarial",
    name: "P-Alaxin",
    category: "Antimalarials",
    image: "assets/images/products/P-ALAXIN.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Lokmal-QS-antimalarial",
    name: "Lokmal-QS",
    category: "Antimalarials",
    image: "assets/images/products/Lokmal-QS.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Lokmal-QS-Combi-antimalarial",
    name: "Lokmal-QS-Combi",
    category: "Antimalarials",
    image: "assets/images/products/Lokmal-QS-Combi.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Shal'Artem-antimalarial",
    name: "Shal'Artem",
    category: "Antimalarials",
    image: "assets/images/products/Shal'Artem.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Swidar-antimalarial",
    name: "Swidar",
    category: "Antimalarials",
    image: "assets/images/products/Swidar.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Multiple-antimalarial",
    name: "Multiple Antimalarial",
    category: "Antimalarials",
    image: "assets/images/products/Antimalarial-multiple.png",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Alabukun-Powder-pain-relief",
    name: "Alabukun Powder",
    category: "Pain Relief",
    image: "assets/images/products/Alabukun-Powder.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Acepol-pain-relief",
    name: "Acepol",
    category: "Pain Relief",
    image: "assets/images/products/Acepol.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Acycor-plus-pain-relief",
    name: "Acycor-plus",
    category: "Pain Relief",
    image: "assets/images/products/Acycor-plus.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Boska-pain-relief",
    name: "Boska",
    category: "Pain Relief",
    image: "assets/images/products/Boska.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Brustan-N-pain-relief",
    name: "Brustan-N",
    category: "Pain Relief",
    image: "assets/images/products/Brustan-N.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Brustan-N-syrup-pain-relief",
    name: "Brustan-N-syrup",
    category: "Pain Relief",
    image: "assets/images/products/Brustan-N-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Cataflam-pain-relief",
    name: "Cataflam",
    category: "Pain Relief",
    image: "assets/images/products/Cataflam.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "emzor-Paracetamol-pain-relief",
    name: "Emzor Paracetamol",
    category: "Pain Relief",
    image: "assets/images/products/Emzor-Paracetamol.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emcap-Adult-pain-relief",
    name: "Emcap Adult",
    category: "Pain Relief",
    image: "assets/images/products/Emcap-Adult.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emcap-Children-pain-relief",
    name: "Emcap Children",
    category: "Pain Relief",
    image: "assets/images/products/Emcap-Children.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Felvin-pain-relief",
    name: "Felvin",
    category: "Pain Relief",
    image: "assets/images/products/Felvin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "M&B-Paracetamol-pain-relief",
    name: "M&B-Paracetamol",
    category: "Pain Relief",
    image: "assets/images/products/M&B-Paracetamol.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ibucap-pain-relief",
    name: "Ibucap",
    category: "Pain Relief",
    image: "assets/images/products/Ibucap.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Nurofen-pain-relief",
    name: "Nurofen",
    category: "Pain Relief",
    image: "assets/images/products/Nurofen.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Coflin-fever-flu",
    name: "Coflin",
    category: "Fever and Flu",
    image: "assets/images/products/Coflin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emzolyn-fever-flu",
    name: "Emzolyn",
    category: "Fever and Flu",
    image: "assets/images/products/Emzolyn.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emzolyn-4way-fever-flu",
    name: "Emzolyn 4way",
    category: "Fever and Flu",
    image: "assets/images/products/Emzolyn-4way.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emzolyn-chidren-fever-flu",
    name: "Emzolyn Chidren",
    category: "Fever and Flu",
    image: "assets/images/products/Emzolyn-chidren.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Procold-fever-flu",
    name: "Procold",
    category: "Fever and Flu",
    image: "assets/images/products/Procold.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Piriton-tab-fever-flu",
    name: "Piriton-tab",
    category: "Fever and Flu",
    image: "assets/images/products/Piriton-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Piriton-syrup-children-fever-flu",
    name: "Piriton syrup children",
    category: "Fever and Flu",
    image: "assets/images/products/Piriton-syrup-children.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Flu-J-syrup-fever-flu",
    name: "Flu-J-syrup",
    category: "Fever and Flu",
    image: "assets/images/products/Flu-J-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Loratyn-fever-flu",
    name: "Loratyn",
    category: "Fever and Flu",
    image: "assets/images/products/Loratyn.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Mixagrip-Cold-Flu-fever-flu",
    name: "Mixagrip-Cold-Flu",
    category: "Fever and Flu",
    image: "assets/images/products/Mixagrip-Cold-Flu.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Menthodex-fever-flu",
    name: "Menthodex",
    category: "Fever and Flu",
    image: "assets/images/products/Menthodex.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Rophegan-fever-flu",
    name: "Rophegan",
    category: "Fever and Flu",
    image: "assets/images/products/Rophegan.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Sudrex-Cold-Cough-fever-flu",
    name: "Sudrex-Cold-Cough",
    category: "Fever and Flu",
    image: "assets/images/products/Sudrex-Cold-Cough.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Tuxil-D-fever-flu",
    name: "Tuxil-D",
    category: "Fever and Flu",
    image: "assets/images/products/Tuxil-D.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Tuxil-N-fever-flu",
    name: "Tuxil-N",
    category: "Fever and Flu",
    image: "assets/images/products/Tuxil-N.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Abidec-vitamins",
    name: "Abidec",
    category: "Vitamins",
    image: "assets/images/products/Abidec.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Becombion-vitamins",
    name: "Becombion",
    category: "Vitamins",
    image: "assets/images/products/becombion.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Daravit-Forte-vitamins",
    name: "Daravit Forte",
    category: "Vitamins",
    image: "assets/images/products/Daravit-Forte.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emvite-tab-vitamins",
    name: "Emvite tablet",
    category: "Vitamins",
    image: "assets/images/products/Emvite-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Emvite-syrup-vitamins",
    name: "Emvite syrup",
    category: "Vitamins",
    image: "assets/images/products/Emvite-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Folic-Acid-vitamins",
    name: "Folic-Acid",
    category: "Vitamins",
    image: "assets/images/products/Folic-Acid.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Nutravit-vitamins",
    name: "Nutravit",
    category: "Vitamins",
    image: "assets/images/products/Nutravit.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Obron-6-vitamins",
    name: "Obron-6",
    category: "Vitamins",
    image: "assets/images/products/Obron-6.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Reload-men-vitamins",
    name: "Reload Men",
    category: "Vitamins",
    image: "assets/images/products/Reload-men.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Reload-women-vitamins",
    name: "Reload Women",
    category: "Vitamins",
    image: "assets/images/products/Reload-women.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Reload-kid-vitamins",
    name: "Reload Kids",
    category: "Vitamins",
    image: "assets/images/products/Reload-kid.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-C-1000mg-Zinc-vitamins",
    name: "Vitamin-C 1000mg Zinc",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-C-1000mg-Zinc.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-colored-vitamins",
    name: "Emzor Vitamin C(colored)",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-colored.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-white-vitamins",
    name: "Emzor Vitamin C(white)",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-white.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-drop-vitamins",
    name: "Emzor Vitamin C(drop)",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-drop.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-syrup-vitamins",
    name: "Emzor Vitamin C(syrup)",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Vitamin-E-vitamins",
    name: "Vitamin E (400 IU / 1000 IU)",
    category: "Vitamins",
    image: "assets/images/products/Vitamin-E.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Seven-Seas-vitamins",
    name: "Seven Seas",
    category: "Vitamins",
    image: "assets/images/products/Seven-Seas.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Supramult-vitamins",
    name: "Supramult",
    category: "Vitamins",
    image: "assets/images/products/Supramult.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Super-Apeti-Plus-vitamins",
    name: "Super Apeti Plus",
    category: "Vitamins",
    image: "assets/images/products/Super-Apeti-Plus.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Super-Apeti-Plus-syrup-vitamins",
    name: "Super Apeti Plus Syrup",
    category: "Vitamins",
    image: "assets/images/products/Super-Apeti-Plus-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Wellkid-vitamins",
    name: "Wellkid",
    category: "Vitamins",
    image: "assets/images/products/Wellkid.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Wellkid-tab-vitamins",
    name: "Wellkid Tablet",
    category: "Vitamins",
    image: "assets/images/products/Wellkid-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Wellkid-baby-vitamins",
    name: "Wellkid Baby",
    category: "Vitamins",
    image: "assets/images/products/Wellkid-baby.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Astymin-blood-tonics",
    name: "Astymin",
    category: "Blood Tonics",
    image: "assets/images/products/Astymin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Astymin-tab-blood-tonics",
    name: "Astymin Tablet",
    category: "Blood Tonics",
    image: "assets/images/products/Astymin-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Astyfer-blood-tonics",
    name: "Astyfer",
    category: "Blood Tonics",
    image: "assets/images/products/Astyfer.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Astyfer-tab-blood-tonics",
    name: "Astyfer Tablet",
    category: "Blood Tonics",
    image: "assets/images/products/Astyfer-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Bunto-blood-tonics",
    name: "Bunto",
    category: "Blood Tonics",
    image: "assets/images/products/Bunto.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Bunto-tab-blood-tonics",
    name: "Bunto Tablet",
    category: "Blood Tonics",
    image: "assets/images/products/Bunto-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Jawaron-blood-tonics",
    name: "Jawaron",
    category: "Blood Tonics",
    image: "assets/images/products/Jawaron.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Jawaron-tab-blood-tonics",
    name: "Jawaron Tablet",
    category: "Blood Tonics",
    image: "assets/images/products/Jawaron-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Orheptal-blood-tonics",
    name: "Orheptal",
    category: "Blood Tonics",
    image: "assets/images/products/Orheptal.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ranferon-12-syrup-blood-tonics",
    name: "Ranferon-12",
    category: "Blood Tonics",
    image: "assets/images/products/Ranferon-12-syrup.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Ranferon-12-tab-blood-tonics",
    name: "Ranferon-12 Tablet",
    category: "Blood Tonics",
    image: "assets/images/products/Ranferon-12-tab.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "demo-digestive-health",
    name: "Demonstration Digestive Health",
    category: "Digestive Health",
    image: "assets/images/products/product-photo-placeholder.svg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Calamine-Lotion-skin-care",
    name: "Calamine Lotion",
    category: "Skin Care",
    image: "assets/images/products/Calamine-Lotion.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Epiderm-skin-care",
    name: "Epiderm",
    category: "Skin Care",
    image: "assets/images/products/Epiderm.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Funbact-A-skin-care",
    name: "Funbact-A",
    category: "Skin Care",
    image: "assets/images/products/Funbact-A.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Cika-Ketoconazole-skin-care",
    name: "Cika-Ketoconazole",
    category: "Skin Care",
    image: "assets/images/products/Cika-Ketoconazole.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Neoskin-skin-care",
    name: "Neoskin",
    category: "Skin Care",
    image: "assets/images/products/Neoskin.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Nixoderm-tube-skin-care",
    name: "Nixoderm Tube",
    category: "Skin Care",
    image: "assets/images/products/Nixoderm-tube.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Nixoderm-skin-care",
    name: "Nixoderm",
    category: "Skin Care",
    image: "assets/images/products/Nixoderm.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Penicillin-Ointment-skin-care",
    name: "Penicillin Ointment",
    category: "Skin Care",
    image: "assets/images/products/Penicillin-Ointment.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Skineal-skin-care",
    name: "Skineal",
    category: "Skin Care",
    image: "assets/images/products/Skineal.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "Visiderm-skin-care",
    name: "Visiderm",
    category: "Skin Care",
    image: "assets/images/products/Visiderm.jpg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "demo-Injection",
    name: "Demonstration Injection",
    category: "Injection",
    image: "assets/images/products/product-photo-placeholder.svg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "demo-other",
    name: "Demonstration Other Product",
    category: "Other Products",
    image: "assets/images/products/product-photo-placeholder.svg",
    description: "Demonstration catalogue entry. Product identity and all details are unverified.",
    packInformation: "Pack information to be confirmed."
  },
  {
    id: "aboniki-balm-pain-relief",
    name: "Aboniki Balm",
    category: "Pain Relief",
    image: "assets/images/products/Aboniki-Balm.jpg",
    brandName: "Aboniki",
    dosageForm: "Topical balm",
    packInformation: "25 g jar",
    verificationStatus: "Name, form and pack size transcribed from the project package image; independent verification and current availability are not established."
  },
  {
    id: "afromal-injection-antimalarial",
    name: "Afromal Injection",
    category: "Antimalarials",
    image: "assets/images/products/Afromal-Injection.jpg",
    brandName: "Afromal",
    dosageForm: "Injection",
    verificationStatus: "Product name and injection presentation transcribed from the project package image; ingredients, strength and current availability are not independently verified."
  },
  {
    id: "amoksiklav-oral-suspension-antibiotic",
    name: "Amoksiklav Oral Suspension",
    category: "Antibiotics",
    image: "assets/images/products/Amoksiklav-oral.jpg",
    brandName: "Amoksiklav 2x",
    verificationStatus: "Product name transcribed from the project package image; ingredients, strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "amoxil-125mg-5ml-suspension-antibiotic",
    name: "Amoxil 125 mg/5 mL Oral Suspension",
    category: "Antibiotics",
    image: "assets/images/products/Amoxil-125mg5ml-Suspension-100ml.jpg",
    brandName: "Amoxil",
    genericName: "Amoxicillin",
    activeIngredients: ["Amoxicillin"],
    strength: "125 mg/5 mL",
    dosageForm: "Oral suspension",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "amoxil-250mg-capsules-antibiotic",
    name: "Amoxil 250 mg Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Amoxil-250.jpg",
    brandName: "Amoxil",
    genericName: "Amoxicillin",
    activeIngredients: ["Amoxicillin"],
    strength: "250 mg",
    dosageForm: "Capsules",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "amoxil-500mg-capsules-antibiotic",
    name: "Amoxil 500 mg Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Amoxil-500mg.jpg",
    brandName: "Amoxil",
    genericName: "Amoxicillin",
    activeIngredients: ["Amoxicillin"],
    strength: "500 mg",
    dosageForm: "Capsules",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "artesun-60mg-injection-antimalarial",
    name: "Artesun Injection",
    category: "Antimalarials",
    image: "assets/images/products/Artesun-Injection.jpg",
    brandName: "Artesun",
    dosageForm: "Injection",
    verificationStatus: "Product name and injection presentation transcribed from the project package image; ingredients, strength and current availability are not independently verified."
  },
  {
    id: "ciprotab-d-eye-ear-drops-antibiotic",
    name: "Ciprotab-D",
    category: "Antibiotics",
    image: "assets/images/products/Ciprotab-eye-drop.jpg",
    brandName: "Ciprotab-D",
    verificationStatus: "Name transcribed from the project package image; ingredients, manufacturer and current availability are not independently verified."
  },
  {
    id: "dizprofen-200mg-pain-relief",
    name: "Dizprofen",
    category: "Pain Relief",
    image: "assets/images/products/Dizprofen.jpg",
    brandName: "Dizprofen",
    verificationStatus: "Name transcribed from the project package image; ingredients, manufacturer, strength and current availability are not independently verified."
  },
  {
    id: "doxin-100mg-capsules-antibiotic",
    name: "Doxin 100 mg Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Doxin.jpg",
    brandName: "Doxin",
    genericName: "Doxycycline",
    activeIngredients: ["Doxycycline"],
    strength: "100 mg",
    dosageForm: "Capsules",
    packInformation: "100 capsules",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "e-mal-150mg-2ml-injection-antimalarial",
    name: "E-Mal Injection",
    category: "Antimalarials",
    image: "assets/images/products/E-Mal-Injection.jpg",
    brandName: "E-Mal",
    dosageForm: "Injection",
    verificationStatus: "Product name and injection presentation transcribed from the project package image; ingredients, strength and current availability are not independently verified."
  },
  {
    id: "em-vit-c-100mg-tablets-vitamins",
    name: "Em-Vit-C 100 mg Tablets",
    category: "Vitamins",
    image: "assets/images/products/Em-Vit-C.jpg",
    brandName: "Em-Vit-C",
    genericName: "Ascorbic acid",
    activeIngredients: ["Vitamin C (ascorbic acid)"],
    strength: "100 mg",
    dosageForm: "Tablets",
    packInformation: "100 tablets",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "emcap-extra-pain-relief",
    name: "Emcap Extra",
    category: "Pain Relief",
    image: "assets/images/products/Emcap-extra.jpg",
    brandName: "Emcap Extra",
    activeIngredients: ["Paracetamol", "Caffeine"],
    strength: "500 mg paracetamol / 30 mg caffeine",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "emmox-125mg-5ml-suspension-antibiotic",
    name: "Emmox 125 mg/5 mL Oral Suspension",
    category: "Antibiotics",
    image: "assets/images/products/Emmox-suspension.jpg",
    brandName: "Emmox",
    genericName: "Amoxicillin",
    activeIngredients: ["Amoxicillin"],
    strength: "125 mg/5 mL",
    dosageForm: "Oral suspension",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "emmox-500mg-capsules-antibiotic",
    name: "Emmox 500 mg Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Emmox-tab.jpg",
    brandName: "Emmox",
    genericName: "Amoxicillin",
    activeIngredients: ["Amoxicillin"],
    strength: "500 mg",
    dosageForm: "Capsules",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "emtrim-240mg-5ml-suspension-antibiotic",
    name: "Emtrim 240 mg/5 mL Oral Suspension",
    category: "Antibiotics",
    image: "assets/images/products/Emtrim-suspension.jpg",
    brandName: "Emtrim",
    genericName: "Co-trimoxazole",
    activeIngredients: ["Sulfamethoxazole", "Trimethoprim"],
    strength: "240 mg/5 mL",
    dosageForm: "Oral suspension",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "fastum-gel-2-5-percent-pain-relief",
    name: "Fastum Gel 2.5%",
    category: "Pain Relief",
    image: "assets/images/products/Fastum-Gel.jpg",
    brandName: "Fastum",
    manufacturer: "Menarini International Operations S.A.",
    genericName: "Ketoprofen",
    activeIngredients: ["Ketoprofen"],
    strength: "2.5%",
    dosageForm: "Topical gel",
    packInformation: "50 g tube",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "fleming-625mg-tablets-antibiotic",
    name: "Fleming",
    category: "Antibiotics",
    image: "assets/images/products/Fleming.jpeg",
    brandName: "Fleming",
    genericName: "Amoxicillin / clavulanic acid",
    activeIngredients: ["Amoxicillin", "Clavulanic acid"],
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "larither-injection-antimalarial",
    name: "Larither Injection",
    category: "Antimalarials",
    image: "assets/images/products/Larither-Injection.jpg",
    brandName: "Larither",
    dosageForm: "Injection",
    verificationStatus: "Product name and injection presentation transcribed from the project package image; ingredients, strength and current availability are not independently verified."
  },
  {
    id: "levofloxacin-500mg-tablets-antibiotic",
    name: "Levofloxacin",
    category: "Antibiotics",
    image: "assets/images/products/Levofloxacin.jpg",
    verificationStatus: "Name transcribed from the project package image; manufacturer and current packaging, registration and availability are not independently verified."
  },
  {
    id: "panadol-500mg-pain-relief",
    name: "Panadol 500 mg Tablets",
    category: "Pain Relief",
    image: "assets/images/products/Panadol.jpg",
    brandName: "Panadol",
    genericName: "Paracetamol",
    activeIngredients: ["Paracetamol"],
    strength: "500 mg",
    dosageForm: "Caplets",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "panadol-extra-pain-relief",
    name: "Panadol Extra",
    category: "Pain Relief",
    image: "assets/images/products/Panadol-Extra.jpg",
    brandName: "Panadol Extra",
    activeIngredients: ["Paracetamol", "Caffeine"],
    strength: "500 mg paracetamol / 65 mg caffeine",
    dosageForm: "Tablets",
    packInformation: "16 tablets",
    verificationStatus: "Details transcribed from the project package image; current packaging, registration and availability are not independently verified."
  },
  {
    id: "prexidim-ceftazidime-injection-antibiotic",
    name: "Prexidim",
    category: "Antibiotics",
    image: "assets/images/products/Prexidime.jpg",
    brandName: "Prexidim",
    verificationStatus: "Name transcribed from the project package image; active ingredient, strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "robb-original-balm-pain-relief",
    name: "Robb Original Balm",
    category: "Pain Relief",
    image: "assets/images/products/Robb.jpg",
    brandName: "Robb",
    verificationStatus: "Product name transcribed from the project package image; ingredients, dosage form and current availability are not independently verified."
  },
  {
    id: "rocephin-1g-injection-antibiotic",
    name: "Rocephin",
    category: "Antibiotics",
    image: "assets/images/products/Rocephin.jpg",
    brandName: "Rocephin",
    verificationStatus: "Name transcribed from the project package image; active ingredient, strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "shalartem-oral-suspension-antimalarial",
    name: "Shal'Artem Syrup",
    category: "Antimalarials",
    image: "assets/images/products/Shal'Artem-syrup.jpg",
    brandName: "Shal'Artem",
    verificationStatus: "Name transcribed from the project package image; ingredients, strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "sporidex-500mg-capsules-antibiotic",
    name: "Sporidex Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Sporidex.jpg",
    brandName: "Sporidex",
    genericName: "Cefalexin",
    activeIngredients: ["Cefalexin"],
    dosageForm: "Capsules",
    verificationStatus: "Product name, ingredient and capsule presentation transcribed from the project package image; strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "sporidex-125mg-5ml-suspension-antibiotic",
    name: "Sporidex Oral Suspension",
    category: "Antibiotics",
    image: "assets/images/products/Sporidex-suspension.jpg",
    brandName: "Sporidex",
    genericName: "Cefalexin",
    activeIngredients: ["Cefalexin"],
    dosageForm: "Oral suspension",
    verificationStatus: "Product name, ingredient and oral suspension presentation transcribed from the project package image; strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "tetracycline-250mg-capsules-antibiotic",
    name: "Tetracycline",
    category: "Antibiotics",
    image: "assets/images/products/Tetracycline.jpg",
    brandName: "Derm's",
    verificationStatus: "Name transcribed from the project package image; ingredients, strength, manufacturer and current availability are not independently verified."
  },
  {
    id: "ziclox-250mg-250mg-capsules-antibiotic",
    name: "Ziclox 250 mg/250 mg Capsules",
    category: "Antibiotics",
    image: "assets/images/products/Ziclox.webp",
    brandName: "Ziclox",
    activeIngredients: ["Ampicillin", "Cloxacillin"],
    strength: "250 mg ampicillin / 250 mg cloxacillin",
    verificationStatus: "Product name, ingredients and strength transcribed from the project package image; manufacturer, packaging and current availability are not independently verified."
  }
];

window.PRODUCTS.forEach(function (product) {
  const valueText = function (value) {
    return Array.isArray(value) ? value.filter(Boolean).join(", ") : value;
  };
  const details = [];
  if (product.genericName) details.push("generic name: " + valueText(product.genericName));
  if (product.activeIngredients) details.push("active ingredient(s): " + valueText(product.activeIngredients));
  if (product.strength) details.push("strength: " + valueText(product.strength));
  if (product.dosageForm) details.push("dosage form: " + valueText(product.dosageForm));
  if (product.manufacturer) details.push("manufacturer: " + valueText(product.manufacturer));
  if (product.packInformation && !/to be confirmed|not verified|unverified/i.test(product.packInformation)) {
    details.push("pack information: " + valueText(product.packInformation));
  }

  if (/to be confirmed|not verified|unverified/i.test(product.packInformation || "")) {
    product.packInformation = "";
  }
  product.shortDescription = details.length
    ? product.name + " is listed in the " + product.category + " catalogue. " + details.slice(0, 3).join("; ") + "."
    : product.name + " is listed in the " + product.category + " catalogue.";
  product.productInformation = details.length
    ? "Recorded catalogue details: " + details.join("; ") + "."
    : "";
  product.description = details.length
    ? product.shortDescription + " Details are transcribed from project catalogue sources and should be confirmed against current packaging."
    : product.shortDescription + " Product-specific details are not verified; confirm product identity and packaging with the business.";
  if (!product.verificationStatus) {
    product.verificationStatus = "Existing catalogue name and category retained; product-specific details are independently verified.";
  }
});

window.smartProductSearch = (function () {
  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function distance(left, right) {
    if (left === right) return 0;
    if (Math.abs(left.length - right.length) > 2) return 3;

    let previousPrevious = [];
    let previous = Array.from({ length: right.length + 1 }, function (_, index) {
      return index;
    });

    for (let row = 1; row <= left.length; row += 1) {
      const current = [row];
      for (let column = 1; column <= right.length; column += 1) {
        const cost = left[row - 1] === right[column - 1] ? 0 : 1;
        let value = Math.min(
          previous[column] + 1,
          current[column - 1] + 1,
          previous[column - 1] + cost
        );
        if (
          row > 1 &&
          column > 1 &&
          left[row - 1] === right[column - 2] &&
          left[row - 2] === right[column - 1]
        ) {
          value = Math.min(value, previousPrevious[column - 2] + 1);
        }
        current.push(value);
      }
      previousPrevious = previous;
      previous = current;
    }

    return previous[right.length];
  }

  function normalizedFields(values) {
    return values.flatMap(function (value) {
      return (Array.isArray(value) ? value : [value]).filter(Boolean).map(normalize);
    }).filter(Boolean);
  }

  function productIdentityFields(product) {
    return normalizedFields([
      product.name,
      product.brand,
      product.brandName,
      product.brandNames,
      product.genericName,
      product.genericNames,
      product.activeIngredient,
      product.activeIngredients,
      product.manufacturer,
      product.manufacturerName,
      product.manufacturers,
      product.company,
      product.dosageForm,
      product.strength,
      product.searchKeywords,
      product.category
    ]);
  }

  function productFields(product) {
    const packInformation = typeof product.packInformation === "string" &&
      !/to be confirmed|not verified|unverified/i.test(product.packInformation)
      ? product.packInformation
      : "";
    return productIdentityFields(product).concat(normalizedFields([
      packInformation
    ]));
  }

  function bestTokenMatch(queryToken, candidateTokens) {
    let best = null;
    candidateTokens.forEach(function (candidate) {
      let score = null;
      if (candidate === queryToken) {
        score = 0;
      } else if (queryToken.length >= 2 && candidate.startsWith(queryToken)) {
        score = 1;
      } else if (queryToken.length >= 3 && candidate.includes(queryToken)) {
        score = 2;
      } else if (queryToken.length >= 5 && candidate.length >= 5) {
        const edits = distance(queryToken, candidate);
        const shorter = Math.min(queryToken.length, candidate.length);
        const longest = Math.max(queryToken.length, candidate.length);
        const limit = shorter < 9 ? 1 : 2;
        if (edits <= limit && edits / longest <= 0.2) {
          score = 4 + edits;
        }
      }
      if (score !== null && (!best || score < best.score)) {
        best = { score: score, token: candidate };
      }
    });
    return best;
  }

  function search(query, products, limit) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) return [];
    const queryTokens = normalizedQuery.split(" ");
    const formTokens = new Set([
      "cap", "caps", "capsule", "capsules", "tab", "tabs", "tablet", "tablets",
      "syrup", "injection", "cream", "drops", "drop", "suspension"
    ]);

    return products.map(function (product) {
      const name = normalize(product.name);
      const identityFields = productIdentityFields(product);
      const fields = productFields(product);
      const nameTokens = name.split(" ").filter(Boolean);
      const exactName = name === normalizedQuery;
      const nameStarts = name.startsWith(normalizedQuery);
      const nameContains = normalizedQuery.length >= 3 && name.includes(normalizedQuery);
      const exactField = fields.some(function (field) { return field === normalizedQuery; });
      const fieldStarts = identityFields.some(function (field) {
        return field.split(" ").some(function (token) { return token.startsWith(normalizedQuery); });
      });
      const fieldContains = normalizedQuery.length >= 3 && fields.some(function (field) {
        return field.includes(normalizedQuery);
      });
      let score = null;
      let matchedTokens = [];
      let spellingSuggestion = false;

      if (exactName) {
        score = 0;
      } else if (normalizedQuery.length === 1) {
        if (nameStarts) score = 1;
      } else if (nameStarts) {
        score = 1;
      } else if (nameContains) {
        score = 2;
      } else if (exactField) {
        score = 3;
      } else if (fieldStarts) {
        score = 4;
      } else if (fieldContains) {
        score = 5;
      } else {
        const identityTokens = identityFields.flatMap(function (field) {
          return field.split(" ").filter(Boolean);
        });
        const tokenMatches = queryTokens.map(function (token) {
          return bestTokenMatch(token, identityTokens);
        });
        const unmatchedAreForms = tokenMatches.every(function (match, index) {
          return match || formTokens.has(queryTokens[index]);
        });
        const hasNameMatch = tokenMatches.some(function (match, index) {
          return match && nameTokens.some(function (token) {
            return token === match.token || token.startsWith(match.token);
          }) && !formTokens.has(queryTokens[index]);
        });

        if (tokenMatches.every(Boolean) || (unmatchedAreForms && hasNameMatch)) {
          matchedTokens = tokenMatches.filter(Boolean).map(function (match) { return match.token; });
          spellingSuggestion = tokenMatches.some(function (match, index) {
            return match && match.score >= 4 && match.token !== queryTokens[index];
          });
          score = 10 + tokenMatches.reduce(function (total, match) {
            return total + (match ? match.score : 0);
          }, 0) + (unmatchedAreForms && !tokenMatches.every(Boolean) ? 1 : 0);
        }
      }

      return score === null ? null : {
        product: product,
        score: score,
        matchedTokens: matchedTokens,
        spellingSuggestion: spellingSuggestion
      };
    }).filter(Boolean).sort(function (left, right) {
      return left.score - right.score || left.product.name.localeCompare(right.product.name);
    }).slice(0, limit || products.length);
  }

  function highlightName(name, query, matchedTokens) {
    const escape = window.escapeHTML;
    const words = normalize(query).split(" ").filter(Boolean);
    if (!words.length) return escape(name);
    let highlighted = false;
    const matched = new Set((matchedTokens || []).map(normalize));
    const result = String(name).split(/([^a-zA-Z0-9]+)/).map(function (part) {
      const normalizedPart = normalize(part);
      if (!normalizedPart || (!matched.has(normalizedPart) && !words.some(function (word) {
        return normalizedPart.includes(word);
      }))) return escape(part);
      highlighted = true;
      return "<mark>" + escape(part) + "</mark>";
    }).join("");

    return highlighted ? result : escape(name);
  }

  function displayValue(product, keys) {
    for (let index = 0; index < keys.length; index += 1) {
      const value = product[keys[index]];
      if (Array.isArray(value) && value.length) return value.filter(Boolean).join(", ");
      if (typeof value === "string" && value.trim()) return value.trim();
    }
    return "";
  }

  function productMetadata(product) {
    return [
      ["Brand", displayValue(product, ["brand", "brandName", "brandNames"])],
      ["Manufacturer", displayValue(product, ["manufacturer", "manufacturerName", "manufacturers", "company"])],
      ["Active ingredient", displayValue(product, ["activeIngredient", "activeIngredients"])],
      ["Generic", displayValue(product, ["genericName", "genericNames"])],
      ["Form", displayValue(product, ["dosageForm"])],
      ["Strength", displayValue(product, ["strength"])]
    ].filter(function (entry) { return entry[1]; });
  }

  function suggestionDetails(product, query, matchedTokens) {
    const details = productMetadata(product).map(function (entry) {
      return window.escapeHTML(entry[0]) + ": " + highlightName(entry[1], query, matchedTokens);
    });
    if (!details.length && product.category) {
      details.push(highlightName(product.category, query, matchedTokens));
    }
    return details.join(" · ");
  }

  function attach(form, input, options) {
    if (!form || !input || !Array.isArray(window.PRODUCTS)) return;
    const settings = options || {};
    const suggestionId = input.id + "-suggestions";
    let suggestions = form.querySelector(".product-search__suggestions");
    if (!suggestions) {
      suggestions = document.createElement("div");
      suggestions.className = "product-search__suggestions";
      suggestions.id = suggestionId;
      suggestions.setAttribute("role", "listbox");
      suggestions.hidden = true;
      form.appendChild(suggestions);
    }
    input.setAttribute("autocomplete", "off");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", suggestionId);
    input.setAttribute("aria-expanded", "false");

    let matches = [];
    let activeIndex = -1;
    let debounceTimer;

    function close() {
      window.clearTimeout(debounceTimer);
      form.classList.remove("is-loading");
      suggestions.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      activeIndex = -1;
    }

    function setActive(index) {
      const optionsList = Array.from(suggestions.querySelectorAll("[role='option']"));
      if (!optionsList.length) return;
      activeIndex = (index + optionsList.length) % optionsList.length;
      optionsList.forEach(function (option, optionIndex) {
        const isActive = optionIndex === activeIndex;
        option.setAttribute("aria-selected", String(isActive));
        if (isActive) {
          input.setAttribute("aria-activedescendant", option.id);
          option.scrollIntoView({ block: "nearest" });
        }
      });
    }

    function render() {
      const query = input.value.trim();
      matches = query ? search(query, window.PRODUCTS, settings.limit || 6) : [];
      activeIndex = -1;
      form.classList.remove("is-loading");
      if (!query) {
        suggestions.innerHTML = "";
        close();
        return;
      }
      if (!matches.length) {
        if (settings.emptyMessage === false) {
          suggestions.innerHTML = "";
          close();
          return;
        }
        const message = "No matching products found for \"" + query +
          "\". Please check the spelling or contact our team for assistance.";
        const href = window.whatsappHrefForMessage
          ? window.whatsappHrefForMessage("Hello, I am unable to find a product in the catalogue. My search was: " + query)
          : "chat.html";
        suggestions.innerHTML = '<p class="product-search__empty" role="status">' +
          window.escapeHTML(message) + '</p><a class="product-search__contact" href="' +
          window.escapeHTML(href) + '" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>';
        suggestions.hidden = false;
        input.setAttribute("aria-expanded", "true");
        return;
      }
      const isSpellingOnly = matches.every(function (match) {
        return match.spellingSuggestion;
      });
      const heading = isSpellingOnly
        ? '<p class="product-search__heading">Did you mean? <span>Spelling matches only; not medical alternatives.</span></p>'
        : "";
      suggestions.innerHTML = heading + matches.map(function (match, index) {
        const product = match.product;
        return '<a class="product-search__option" id="' + suggestionId + "-" + index +
          '" role="option" aria-selected="false" href="product-detail.html?id=' +
          encodeURIComponent(product.id) + '"><img class="product-search__image" src="' +
          window.escapeHTML(product.image || "assets/images/products/product-photo-placeholder.svg") +
          '" alt="" loading="lazy"><span class="product-search__option-copy"><strong>' +
          highlightName(product.name, query, match.matchedTokens) + '</strong><small>' +
          suggestionDetails(product, query, match.matchedTokens) + '</small></span></a>';
      }).join("");
      suggestions.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", function () {
      window.clearTimeout(debounceTimer);
      form.classList.toggle("is-loading", Boolean(input.value.trim()));
      debounceTimer = window.setTimeout(render, 110);
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        window.clearTimeout(debounceTimer);
        form.classList.remove("is-loading");
        if (!suggestions.hidden) {
          event.preventDefault();
          close();
        }
        return;
      }
      if (suggestions.hidden || !matches.length) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (activeIndex < 0 && event.key === "ArrowUp") {
          setActive(suggestions.querySelectorAll("[role='option']").length - 1);
        } else {
          setActive(activeIndex + (event.key === "ArrowDown" ? 1 : -1));
        }
      } else if (event.key === "Enter" && activeIndex >= 0) {
        event.preventDefault();
        window.location.href = suggestions.querySelectorAll("[role='option']")[activeIndex].href;
      }
    });
    input.addEventListener("focus", function () {
      if (input.value.trim()) render();
    });
    suggestions.addEventListener("click", function (event) {
      if (event.target.closest("[role='option']")) close();
    });
    document.addEventListener("click", function (event) {
      if (!form.contains(event.target)) close();
    });
    form.addEventListener("submit", function (event) {
      if (activeIndex >= 0 && !suggestions.hidden) {
        event.preventDefault();
        window.location.href = suggestions.querySelectorAll("[role='option']")[activeIndex].href;
      }
    });
  }

  return {
    normalize: normalize,
    distance: distance,
    search: search,
    attach: attach,
    highlightName: highlightName,
    productMetadata: productMetadata
  };
})();

window.escapeHTML = function (value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
};

window.productPageHref = function (product) {
  return "product-detail.html?id=" + encodeURIComponent(product.id);
};

window.whatsappHrefForMessage = function (message) {
  const number = String(window.SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!number) return "chat.html";
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
};

window.whatsappMessageForProduct = function (product) {
  const message = ["Hello, I would like to enquire about " + product.name + "."];
  const brand = product.brand || product.brandName || product.brandNames;
  const manufacturer = product.manufacturer || product.manufacturerName ||
    product.manufacturers || product.company;
  const brandText = Array.isArray(brand) ? brand.filter(Boolean).join(", ") : brand;
  const manufacturerText = Array.isArray(manufacturer)
    ? manufacturer.filter(Boolean).join(", ")
    : manufacturer;
  if (brandText) message.push("Brand: " + brandText + ".");
  if (manufacturerText) message.push("Manufacturer: " + manufacturerText + ".");
  message.push("Product page: " + new URL(window.productPageHref(product), window.location.href).href);
  return message.join(" ");
};

window.whatsappHrefForProduct = function (product) {
  const number = String(window.SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!number) return "chat.html?product=" + encodeURIComponent(product.id);
  return window.whatsappHrefForMessage(window.whatsappMessageForProduct(product));
};

window.productCardMarkup = function (product, compact) {
  const escape = window.escapeHTML;
  const catalogueActions = compact ? "" : `
        <div class="product-card__catalogue-actions">
          <button class="product-card__action" type="button" data-favourite-id="${escape(product.id)}" aria-label="Add ${escape(product.name)} to favourites">Favourite</button>
          <button class="product-card__action" type="button" data-enquiry-id="${escape(product.id)}" aria-label="Add ${escape(product.name)} to enquiry list">Add to enquiry</button>
        </div>`;
  return `
    <article class="product-card${compact ? " product-card--compact" : ""}">
      <a class="product-card__image product-image" href="product-detail.html?id=${encodeURIComponent(product.id)}" tabindex="-1" aria-hidden="true">
        <img src="${escape(product.image)}" alt="" loading="lazy">
        <span class="product-image__fallback"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><small>Product photo not supplied</small></span>
        <span class="product-image__tag">Demo</span>
      </a>
      <div class="product-card__body">
        <span class="product-category">${escape(product.category)}</span>
        <h3><a href="product-detail.html?id=${encodeURIComponent(product.id)}">${escape(product.name)}</a></h3>
        <p class="product-pack">${escape(product.packInformation)}</p>
        ${catalogueActions}
        <a class="button button--green button--small button--full" href="${escape(window.whatsappHrefForProduct(product))}" data-whatsapp-link data-product-id="${escape(product.id)}">WhatsApp Inquiry</a>
      </div>
    </article>`;
};

window.smartSearchResultMarkup = function (product, query, matchedTokens) {
  const escape = window.escapeHTML;
  const metadata = window.smartProductSearch.productMetadata(product).map(function (entry) {
    return '<p><strong>' + escape(entry[0]) + ':</strong> ' +
      window.smartProductSearch.highlightName(entry[1], query, matchedTokens) + '</p>';
  }).join("");
  const pack = typeof product.packInformation === "string" &&
    product.packInformation.trim() &&
    !/to be confirmed|not verified/i.test(product.packInformation)
    ? '<p class="product-pack">' + escape(product.packInformation) + '</p>'
    : "";
  const productHref = window.productPageHref(product);
  return `
    <article class="product-card smart-search-result">
      <a class="product-card__image product-image" href="${escape(productHref)}" tabindex="-1" aria-hidden="true">
        <img src="${escape(product.image || "assets/images/products/product-photo-placeholder.svg")}" alt="" loading="lazy">
        <span class="product-image__fallback"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg><small>Product photo not supplied</small></span>
        <span class="product-image__tag">Demo</span>
      </a>
      <div class="product-card__body">
        <span class="product-category">${window.smartProductSearch.highlightName(product.category, query, matchedTokens)}</span>
        <h3><a href="${escape(productHref)}">${window.smartProductSearch.highlightName(product.name, query, matchedTokens)}</a></h3>
        <div class="smart-search-result__details">${metadata}</div>
        ${pack}
        <div class="product-card__catalogue-actions">
          <button class="product-card__action" type="button" data-favourite-id="${escape(product.id)}" aria-label="Add ${escape(product.name)} to favourites">Favourite</button>
          <button class="product-card__action" type="button" data-enquiry-id="${escape(product.id)}" aria-label="Add ${escape(product.name)} to enquiry list">Add to enquiry</button>
        </div>
        <div class="smart-search-result__actions">
          <a class="button button--outline button--small button--full" href="${escape(productHref)}">View Product</a>
          <a class="button button--green button--small button--full" href="${escape(window.whatsappHrefForProduct(product))}" data-whatsapp-link data-product-id="${escape(product.id)}">Enquire on WhatsApp</a>
        </div>
      </div>
    </article>`;
};

window.watchProductImages = function (container) {
  container.querySelectorAll(".product-image img").forEach(function (image) {
    const wrapper = image.closest(".product-image");
    image.addEventListener("load", function () {
      wrapper.classList.add("is-loaded");
    }, { once: true });
    image.addEventListener("error", function () {
      wrapper.classList.add("is-missing");
    }, { once: true });
    if (image.complete) {
      wrapper.classList.add(image.naturalWidth ? "is-loaded" : "is-missing");
    }
  });
};

window.UchuksCatalogueTools = (function () {
  const favouritesKey = "uchuks-favourites";
  const enquiryKey = "uchuks-enquiry";
  const favourites = () => window.UchuksStorage.get(favouritesKey, []);
  const enquiry = () => window.UchuksStorage.get(enquiryKey, {});

  function validIds(values) {
    const ids = new Set((window.PRODUCTS || []).map(function (product) { return product.id; }));
    return values.filter(function (id) { return ids.has(id); });
  }

  function toggleFavourite(id) {
    let ids = validIds(favourites());
    ids = ids.includes(id) ? ids.filter(function (value) { return value !== id; }) : ids.concat(id);
    window.UchuksStorage.set(favouritesKey, ids);
    updateCounts();
    return ids.includes(id);
  }

  function addToEnquiry(id) {
    const items = enquiry();
    items[id] = Math.max(1, Number(items[id] || 0) + 1);
    window.UchuksStorage.set(enquiryKey, items);
    updateCounts();
  }

  function updateCounts() {
    const favouriteCount = document.getElementById("favourite-count");
    const enquiryCount = document.getElementById("enquiry-count");
    if (favouriteCount) favouriteCount.textContent = validIds(favourites()).length;
    if (enquiryCount) enquiryCount.textContent = Object.keys(enquiry()).length;
  }

  function isFavourite(id) {
    return validIds(favourites()).includes(id);
  }

  function setFavouriteLabels(container) {
    if (!container) return;
    container.querySelectorAll("[data-favourite-id]").forEach(function (button) {
      const active = isFavourite(button.dataset.favouriteId);
      button.textContent = active ? "Saved" : "Favourite";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function buildEnquiryDrawer() {
    if (document.getElementById("enquiry-drawer")) return;
    const drawer = document.createElement("aside");
    drawer.id = "enquiry-drawer";
    drawer.className = "enquiry-drawer";
    drawer.setAttribute("aria-label", "Wholesale enquiry list");
    drawer.setAttribute("aria-hidden", "true");
    drawer.innerHTML = `
      <div class="enquiry-drawer__header"><h2>Wholesale enquiry list</h2><button type="button" id="close-enquiry" aria-label="Close enquiry list">×</button></div>
      <div class="enquiry-drawer__body" id="enquiry-items"></div>
      <button class="button button--green button--full" type="button" id="send-enquiry" disabled>Send WhatsApp enquiry</button>
      <button class="enquiry-drawer__clear" type="button" id="clear-enquiry">Clear enquiry list</button>`;
    document.body.appendChild(drawer);

    document.getElementById("close-enquiry").addEventListener("click", closeDrawer);
    document.getElementById("clear-enquiry").addEventListener("click", function () {
      window.UchuksStorage.set(enquiryKey, {});
      renderDrawer();
      updateCounts();
    });
  }

  function renderDrawer() {
    buildEnquiryDrawer();
    const body = document.getElementById("enquiry-items");
    const items = enquiry();
    const products = window.PRODUCTS.filter(function (product) { return Object.prototype.hasOwnProperty.call(items, product.id); });
    body.innerHTML = products.length ? products.map(function (product) {
      return `<div class="enquiry-item" data-enquiry-row="${window.escapeHTML(product.id)}">
        <strong>${window.escapeHTML(product.name)}</strong>
        <label>Quantity <input type="number" min="1" step="1" value="${Number(items[product.id]) || 1}" data-enquiry-quantity="${window.escapeHTML(product.id)}"></label>
        <button type="button" data-remove-enquiry="${window.escapeHTML(product.id)}">Remove</button>
      </div>`;
    }).join("") : '<p>Your enquiry list is empty.</p>';
    document.getElementById("send-enquiry").disabled = !products.length;
  }

  function openDrawer() {
    buildEnquiryDrawer();
    renderDrawer();
    const sendButton = document.getElementById("send-enquiry");
    if (!sendButton.dataset.ready) {
      sendButton.dataset.ready = "true";
      sendButton.addEventListener("click", function () {
        const items = enquiry();
        const products = window.PRODUCTS.filter(function (product) {
          return Object.prototype.hasOwnProperty.call(items, product.id);
        });
        if (!products.length) return;
        const lines = products.map(function (product) {
          return "- " + product.name + " - Quantity: " + (Number(items[product.id]) || 1);
        });
        const message = "Hello, I would like to request a wholesale quotation for:\n" + lines.join("\n") +
          "\n\nThis is an enquiry only. Please confirm current price and availability.";
        window.open(window.whatsappHrefForMessage(message), "_blank", "noopener,noreferrer");
      });
    }
    document.getElementById("enquiry-drawer").classList.add("is-open");
    document.getElementById("enquiry-drawer").setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    const drawer = document.getElementById("enquiry-drawer");
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
  }

  document.addEventListener("click", function (event) {
    const favouriteButton = event.target.closest("[data-favourite-id]");
    if (favouriteButton) {
      toggleFavourite(favouriteButton.dataset.favouriteId);
      setFavouriteLabels(document);
      return;
    }
    const enquiryButton = event.target.closest("[data-enquiry-id]");
    if (enquiryButton) {
      addToEnquiry(enquiryButton.dataset.enquiryId);
      enquiryButton.textContent = "Added";
      return;
    }
    const removeButton = event.target.closest("[data-remove-enquiry]");
    if (removeButton) {
      const items = enquiry();
      delete items[removeButton.dataset.removeEnquiry];
      window.UchuksStorage.set(enquiryKey, items);
      renderDrawer();
      updateCounts();
    }
  });

  document.addEventListener("change", function (event) {
    if (!event.target.matches("[data-enquiry-quantity]")) return;
    const items = enquiry();
    items[event.target.dataset.enquiryQuantity] = Math.max(1, parseInt(event.target.value, 10) || 1);
    event.target.value = items[event.target.dataset.enquiryQuantity];
    window.UchuksStorage.set(enquiryKey, items);
  });

  document.addEventListener("DOMContentLoaded", function () {
    updateCounts();
    const openButton = document.getElementById("open-enquiry");
    if (openButton) openButton.addEventListener("click", openDrawer);
    const sendButton = document.getElementById("send-enquiry");
  });

  return {
    favourites: favourites,
    toggleFavourite: toggleFavourite,
    isFavourite: isFavourite,
    setFavouriteLabels: setFavouriteLabels,
    updateCounts: updateCounts,
    openDrawer: openDrawer,
    renderDrawer: renderDrawer
  };
})();

document.addEventListener("DOMContentLoaded", function () {
  const featured = document.getElementById("featured-products");
  if (featured) {
    featured.innerHTML = window.PRODUCTS.slice(0, 5).map(function (product) {
      return window.productCardMarkup(product, true);
    }).join("");
    window.watchProductImages(featured);
  }

  const productList = document.getElementById("product-list");
  if (!productList) return;

  const categories = Array.from(new Set(window.PRODUCTS.map(function (product) {
    return product.category;
  })));
  const categoryList = document.getElementById("category-list");
  categoryList.innerHTML = categories.map(function (category) {
    return `<button class="category-button" type="button" data-category="${window.escapeHTML(category)}" aria-pressed="false">${window.escapeHTML(category)}</button>`;
  }).join("");

  const searchForm = document.getElementById("catalogue-search");
  const searchInput = document.getElementById("product-search");
  const emptyState = document.getElementById("empty-state");
  const searchResultsNote = document.getElementById("search-results-note");
  const searchResultsHeading = document.getElementById("search-results-heading");
  const noResultsWhatsApp = document.getElementById("no-results-whatsapp");
  const clearSearch = document.getElementById("product-search-clear");
  const imageUpload = document.getElementById("product-image-upload");
  const imageUploadTrigger = document.getElementById("product-image-upload-trigger");
  const imagePreview = document.getElementById("search-image-preview");
  const imagePreviewImage = document.getElementById("search-image-preview-image");
  const imagePreviewStatus = document.getElementById("search-image-status");
  const imageWhatsApp = document.getElementById("search-image-whatsapp");
  let previewUrl = "";
  let favouritesOnly = false;
  window.smartProductSearch.attach(searchForm, searchInput, { emptyMessage: false });
  const categoryButtons = Array.from(document.querySelectorAll(".category-button"));
  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  let activeCategory = categories.includes(requestedCategory) ? requestedCategory : "all";
  searchInput.value = params.get("search") || "";
  categoryButtons.forEach(function (button) {
    const selected = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  const azNavigation = document.getElementById("az-navigation");
  if (azNavigation) {
    const letters = Array.from(new Set(window.PRODUCTS.map(function (product) {
      return product.name.trim().charAt(0).toUpperCase();
    }))).sort();
    azNavigation.innerHTML = letters.map(function (letter) {
      return `<button type="button" data-letter="${window.escapeHTML(letter)}" aria-label="Show products beginning with ${window.escapeHTML(letter)}">${window.escapeHTML(letter)}</button>`;
    }).join("");
  }

  const showAll = document.getElementById("show-all-products");
  const showFavourites = document.getElementById("show-favourites");
  if (showAll && showFavourites) {
    showAll.addEventListener("click", function () {
      favouritesOnly = false;
      showAll.classList.add("is-active");
      showAll.setAttribute("aria-pressed", "true");
      showFavourites.classList.remove("is-active");
      showFavourites.setAttribute("aria-pressed", "false");
      renderProducts();
    });
    showFavourites.addEventListener("click", function () {
      favouritesOnly = true;
      showFavourites.classList.add("is-active");
      showFavourites.setAttribute("aria-pressed", "true");
      showAll.classList.remove("is-active");
      showAll.setAttribute("aria-pressed", "false");
      renderProducts();
    });
  }

  function renderProducts() {
    const query = searchInput.value.trim();
    const matches = query
      ? window.smartProductSearch.search(query, window.PRODUCTS)
      : window.PRODUCTS.map(function (product) { return { product: product, spellingSuggestion: false }; });
    const favouriteIds = window.UchuksCatalogueTools.favourites();
    const filteredMatches = matches
      .filter(function (match) {
        return activeCategory === "all" || match.product.category === activeCategory;
      })
      .filter(function (match) {
        return !favouritesOnly || favouriteIds.includes(match.product.id);
      })
      .sort(function (a, b) {
        return a.product.name.localeCompare(b.product.name, undefined, { sensitivity: "base" });
      });
    const filteredProducts = filteredMatches.map(function (match) { return match.product; });

    clearSearch.hidden = !query;
    productList.classList.toggle("is-search-results", Boolean(query));
    productList.innerHTML = filteredMatches.map(function (match) {
      return query
        ? window.smartSearchResultMarkup(match.product, query, match.matchedTokens)
        : window.productCardMarkup(match.product, false);
    }).join("");
    window.watchProductImages(productList);
    window.UchuksCatalogueTools.setFavouriteLabels(productList);
    emptyState.hidden = filteredProducts.length > 0;
    searchResultsNote.hidden = true;
    searchResultsNote.textContent = "";
    searchResultsHeading.hidden = true;
    searchResultsHeading.textContent = "";
    if (query && filteredMatches.length && filteredMatches.every(function (match) {
      return match.spellingSuggestion;
    })) {
      searchResultsHeading.textContent = "Did you mean?";
      searchResultsHeading.hidden = false;
      searchResultsNote.textContent = "Spelling matches are based on catalogue names and details only; they are not medical alternatives.";
      searchResultsNote.hidden = false;
    }
    if (query && noResultsWhatsApp) {
      noResultsWhatsApp.href = window.whatsappHrefForMessage(
        "Hello, I could not find a product in the catalogue. My search was: " + query
      );
    }
  }

  imageUploadTrigger.addEventListener("click", function () {
    imageUpload.click();
  });
  imageUpload.addEventListener("change", function () {
    const file = imageUpload.files && imageUpload.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
      imagePreviewStatus.textContent = "Please select an image file.";
      imageUpload.value = "";
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    imagePreviewImage.src = previewUrl;
    imagePreview.hidden = false;
    imagePreviewStatus.textContent = "";
    imageWhatsApp.href = window.whatsappHrefForMessage(
      "Hello, I would like manual help identifying or verifying a medicine in the photo I will attach in WhatsApp. Image identification is not available on the website."
    );
  });
  document.getElementById("search-image-remove").addEventListener("click", function () {
    imageUpload.value = "";
    imagePreviewImage.removeAttribute("src");
    imagePreview.hidden = true;
    imagePreviewStatus.textContent = "";
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      previewUrl = "";
    }
  });
  document.addEventListener("pagehide", function () {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, { once: true });

  clearSearch.addEventListener("click", function () {
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input", { bubbles: true }));
    searchInput.focus();
  });

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.category;
      categoryButtons.forEach(function (item) {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderProducts();
    });
  });

  if (azNavigation) {
    azNavigation.addEventListener("click", function (event) {
      const button = event.target.closest("[data-letter]");
      if (!button) return;
      const letter = button.dataset.letter;
      azNavigation.querySelectorAll("[data-letter]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      const matches = Array.from(productList.querySelectorAll(".product-card"));
      const target = matches.find(function (card) {
        const heading = card.querySelector("h3");
        return heading && heading.textContent.trim().charAt(0).toUpperCase() === letter;
      });
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nextUrl = new URL(window.location.href);
    if (searchInput.value.trim()) nextUrl.searchParams.set("search", searchInput.value.trim());
    else nextUrl.searchParams.delete("search");
    window.history.replaceState({}, "", nextUrl);
    renderProducts();
  });

  searchInput.addEventListener("input", renderProducts);
  renderProducts();
});
