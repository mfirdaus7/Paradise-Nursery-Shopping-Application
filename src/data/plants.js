// Product data is kept separate from UI components so it is easy to maintain.
export const plantCategories = [
  {
    id: "air-purifying",
    name: "Air-Purifying Plants",
    description: "Freshen your space with leafy natural companions.",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        price: 28,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80",
        description: "A hardy, low-maintenance favourite for any room.",
      },
      {
        id: 2,
        name: "Peace Lily",
        price: 32,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80",
        description: "Elegant green leaves with delicate white blooms.",
      },
      {
        id: 3,
        name: "Areca Palm",
        price: 45,
        image: "https://images.unsplash.com/photo-1597055181300-d6c5f0f3b1a0?auto=format&fit=crop&w=900&q=80",
        description: "A graceful tropical palm for bright interiors.",
      },
      {
        id: 4,
        name: "Spider Plant",
        price: 22,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=900&q=80",
        description: "An easy-growing plant with arching striped leaves.",
      },
      {
        id: 5,
        name: "Boston Fern",
        price: 26,
        image: "https://images.unsplash.com/photo-1597055181300-d6c5f0f3b1a0?auto=format&fit=crop&w=900&q=80",
        description: "Soft, full fronds bring a lush woodland feel.",
      },
      {
        id: 6,
        name: "Rubber Plant",
        price: 39,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
        description: "Glossy, bold leaves make a striking statement.",
      },
    ],
  },
  {
    id: "low-maintenance",
    name: "Low-Maintenance Plants",
    description: "Beautiful greenery that is happy with a little care.",
    plants: [
      {
        id: 7,
        name: "ZZ Plant",
        price: 34,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80",
        description: "Glossy foliage that tolerates lower light.",
      },
      {
        id: 8,
        name: "Golden Pothos",
        price: 24,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80",
        description: "Trailing vines with cheerful golden variegation.",
      },
      {
        id: 9,
        name: "Jade Plant",
        price: 20,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80",
        description: "A compact succulent with plump oval leaves.",
      },
      {
        id: 10,
        name: "Aloe Vera",
        price: 18,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
        description: "Sculptural succulent that loves a sunny spot.",
      },
      {
        id: 11,
        name: "Chinese Evergreen",
        price: 30,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
        description: "Decorative patterned leaves with easy-going care.",
      },
      {
        id: 12,
        name: "Cast Iron Plant",
        price: 36,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80",
        description: "A resilient plant for busy plant parents.",
      },
    ],
  },
  {
    id: "statement-plants",
    name: "Statement Plants",
    description: "Eye-catching shapes and foliage for standout corners.",
    plants: [
      {
        id: 13,
        name: "Monstera Deliciosa",
        price: 55,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=80",
        description: "Iconic split leaves with a tropical silhouette.",
      },
      {
        id: 14,
        name: "Bird of Paradise",
        price: 68,
        image: "https://images.unsplash.com/photo-1597055181300-d6c5f0f3b1a0?auto=format&fit=crop&w=900&q=80",
        description: "Large upright leaves create a bold focal point.",
      },
      {
        id: 15,
        name: "Fiddle Leaf Fig",
        price: 62,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
        description: "Sculptural violin-shaped leaves for modern spaces.",
      },
      {
        id: 16,
        name: "Calathea Orbifolia",
        price: 48,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80",
        description: "Rounded leaves with beautiful silvery stripes.",
      },
      {
        id: 17,
        name: "Alocasia Polly",
        price: 42,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=80",
        description: "Arrow-shaped leaves with dramatic pale veins.",
      },
      {
        id: 18,
        name: "Philodendron Birkin",
        price: 38,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80",
        description: "Dark foliage decorated with fine cream pinstripes.",
      },
    ],
  },
];

export const allPlants = plantCategories.flatMap((category) =>
  category.plants.map((plant) => ({
    ...plant,
    categoryId: category.id,
    categoryName: category.name,
  }))
);