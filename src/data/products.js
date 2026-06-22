export const products = [
  {
    _id: "1",
    name: "Pet Calcium Supplement",
    slug: "pet-calcium-supplement",
    category: "Supplements",
    brand: "VetCare",
    price: 450,
    discountPrice: 399,
    stock: 20,
    image: {
      url: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800",
    },
    prescriptionRequired: false,
    isActive: true,
    description:
      "Calcium supplement for dogs and cats to support bone health and growth.",
  },
  {
    _id: "2",
    name: "Deworming Tablet for Dogs",
    slug: "deworming-tablet-for-dogs",
    category: "Dog Medicine",
    brand: "PetLife",
    price: 280,
    discountPrice: 240,
    stock: 35,
    image: {
      url: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=800",
    },
    prescriptionRequired: true,
    isActive: true,
    description:
      "Veterinary deworming tablet for dogs. Prescription confirmation required.",
  },
  {
    _id: "3",
    name: "Tick & Flea Spray",
    slug: "tick-flea-spray",
    category: "Grooming",
    brand: "AnimalCare",
    price: 550,
    discountPrice: 499,
    stock: 15,
    image: {
      url: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800",
    },
    prescriptionRequired: false,
    isActive: true,
    description: "Effective spray for tick and flea protection for pets.",
  },
  {
    _id: "4",
    name: "Cattle Mineral Mixture",
    slug: "cattle-mineral-mixture",
    category: "Cattle Medicine",
    brand: "AgroVet",
    price: 700,
    discountPrice: 649,
    stock: 50,
    image: {
      url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800",
    },
    prescriptionRequired: false,
    isActive: true,
    description:
      "Mineral supplement for cattle to improve health and productivity.",
  },
];
