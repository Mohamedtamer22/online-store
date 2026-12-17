/**
 * NOVA Store — product catalogue
 * Single source of truth consumed by the home page, shop, product pages, search and bag.
 *
 * Fields
 *  id, name, brand, category ("men" | "women" | "gifts"), type ("tops" | "overshirts" | "bottoms" | "gifts")
 *  family, color { name, hex }, swatches [{ id, name, hex }]  — colourways of the same design
 *  price, oldPrice?, rating, reviews, image, badge, isNew, featured, added ("YYYY-MM-DD")
 *  sizes [..], stock, description, fabric, fit, care, details [..], tags [..]
 */
window.PRODUCTS = [
  {
    "id": "riviera-shirt",
    "name": "Riviera Abstract Print Shirt",
    "brand": "Nova Studio",
    "category": "men",
    "type": "tops",
    "family": "riviera",
    "color": {
      "name": "Lagoon",
      "hex": "#2f9d8f"
    },
    "swatches": [
      {
        "id": "riviera-shirt",
        "name": "Lagoon",
        "hex": "#2f9d8f"
      },
      {
        "id": "emerald-riviera-shirt",
        "name": "Emerald",
        "hex": "#2a9d6f"
      },
      {
        "id": "lime-coast-shirt",
        "name": "Lime",
        "hex": "#a3c93a"
      }
    ],
    "price": 58,
    "oldPrice": 78,
    "rating": 4.8,
    "reviews": 124,
    "image": "./assets/images/products/f1.jpg",
    "badge": "Bestseller",
    "isNew": false,
    "featured": true,
    "added": "2026-03-02",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 18,
    "description": "A resort-ready short-sleeve shirt cut from an airy viscose–linen blend, finished with a bold abstract print and a relaxed camp collar.",
    "fabric": "Viscose–linen blend (65% viscose, 35% linen)",
    "fit": "Relaxed fit — true to size",
    "care": "Machine wash cold, line dry",
    "details": [
      "Viscose–linen blend (65% viscose, 35% linen)",
      "Camp collar, French seams and corozo buttons",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "resort",
      "men",
      "tops",
      "lagoon"
    ]
  },
  {
    "id": "emerald-riviera-shirt",
    "name": "Emerald Riviera Print Shirt",
    "brand": "Nova Studio",
    "category": "men",
    "type": "tops",
    "family": "riviera",
    "color": {
      "name": "Emerald",
      "hex": "#2a9d6f"
    },
    "swatches": [
      {
        "id": "riviera-shirt",
        "name": "Lagoon",
        "hex": "#2f9d8f"
      },
      {
        "id": "emerald-riviera-shirt",
        "name": "Emerald",
        "hex": "#2a9d6f"
      },
      {
        "id": "lime-coast-shirt",
        "name": "Lime",
        "hex": "#a3c93a"
      }
    ],
    "price": 58,
    "rating": 4.7,
    "reviews": 38,
    "image": "./assets/images/products/emerald-riviera-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-20",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 7,
    "description": "A resort-ready short-sleeve shirt cut from an airy viscose–linen blend, finished with a bold abstract print and a relaxed camp collar.",
    "fabric": "Viscose–linen blend (65% viscose, 35% linen)",
    "fit": "Relaxed fit — true to size",
    "care": "Machine wash cold, line dry",
    "details": [
      "Viscose–linen blend (65% viscose, 35% linen)",
      "Camp collar, French seams and corozo buttons",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "resort",
      "men",
      "tops",
      "emerald"
    ]
  },
  {
    "id": "lime-coast-shirt",
    "name": "Lime Coast Print Shirt",
    "brand": "Nova Studio",
    "category": "men",
    "type": "tops",
    "family": "riviera",
    "color": {
      "name": "Lime",
      "hex": "#a3c93a"
    },
    "swatches": [
      {
        "id": "riviera-shirt",
        "name": "Lagoon",
        "hex": "#2f9d8f"
      },
      {
        "id": "emerald-riviera-shirt",
        "name": "Emerald",
        "hex": "#2a9d6f"
      },
      {
        "id": "lime-coast-shirt",
        "name": "Lime",
        "hex": "#a3c93a"
      }
    ],
    "price": 56,
    "oldPrice": 68,
    "rating": 4.6,
    "reviews": 21,
    "image": "./assets/images/products/lime-coast-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-28",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 24,
    "description": "A resort-ready short-sleeve shirt cut from an airy viscose–linen blend, finished with a bold abstract print and a relaxed camp collar.",
    "fabric": "Viscose–linen blend (65% viscose, 35% linen)",
    "fit": "Relaxed fit — true to size",
    "care": "Machine wash cold, line dry",
    "details": [
      "Viscose–linen blend (65% viscose, 35% linen)",
      "Camp collar, French seams and corozo buttons",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "resort",
      "men",
      "tops",
      "lime"
    ]
  },
  {
    "id": "maldives-shirt",
    "name": "Maldives Floral Camp Shirt",
    "brand": "Kite Supply",
    "category": "men",
    "type": "tops",
    "family": "maldives",
    "color": {
      "name": "Ocean",
      "hex": "#3b9fc4"
    },
    "swatches": [
      {
        "id": "maldives-shirt",
        "name": "Ocean",
        "hex": "#3b9fc4"
      },
      {
        "id": "coral-hibiscus-shirt",
        "name": "Coral",
        "hex": "#e8798f"
      },
      {
        "id": "lily-pond-shirt",
        "name": "Lily Pond",
        "hex": "#a3cfa0"
      },
      {
        "id": "seafoam-hibiscus-shirt",
        "name": "Seafoam",
        "hex": "#6ec6c8"
      }
    ],
    "price": 64,
    "rating": 4.7,
    "reviews": 86,
    "image": "./assets/images/products/f2.jpg",
    "badge": "",
    "isNew": true,
    "featured": false,
    "added": "2026-05-12",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 15,
    "description": "An easy camp-collar shirt in soft, breathable cotton, printed with a hand-painted tropical floral that feels like a holiday.",
    "fabric": "100% breathable cotton",
    "fit": "Relaxed camp fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% breathable cotton",
      "Digitally printed with low-impact dyes",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "men",
      "tops",
      "ocean"
    ]
  },
  {
    "id": "coral-hibiscus-shirt",
    "name": "Coral Hibiscus Camp Shirt",
    "brand": "Kite Supply",
    "category": "women",
    "type": "tops",
    "family": "maldives",
    "color": {
      "name": "Coral",
      "hex": "#e8798f"
    },
    "swatches": [
      {
        "id": "maldives-shirt",
        "name": "Ocean",
        "hex": "#3b9fc4"
      },
      {
        "id": "coral-hibiscus-shirt",
        "name": "Coral",
        "hex": "#e8798f"
      },
      {
        "id": "lily-pond-shirt",
        "name": "Lily Pond",
        "hex": "#a3cfa0"
      },
      {
        "id": "seafoam-hibiscus-shirt",
        "name": "Seafoam",
        "hex": "#6ec6c8"
      }
    ],
    "price": 62,
    "oldPrice": 78,
    "rating": 4.8,
    "reviews": 44,
    "image": "./assets/images/products/coral-hibiscus-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": true,
    "added": "2026-04-18",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 19,
    "description": "An easy camp-collar shirt in soft, breathable cotton, printed with a hand-painted tropical floral that feels like a holiday.",
    "fabric": "100% breathable cotton",
    "fit": "Relaxed camp fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% breathable cotton",
      "Digitally printed with low-impact dyes",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "women",
      "tops",
      "coral"
    ]
  },
  {
    "id": "lily-pond-shirt",
    "name": "Lily Pond Camp Shirt",
    "brand": "Kite Supply",
    "category": "men",
    "type": "tops",
    "family": "maldives",
    "color": {
      "name": "Lily Pond",
      "hex": "#a3cfa0"
    },
    "swatches": [
      {
        "id": "maldives-shirt",
        "name": "Ocean",
        "hex": "#3b9fc4"
      },
      {
        "id": "coral-hibiscus-shirt",
        "name": "Coral",
        "hex": "#e8798f"
      },
      {
        "id": "lily-pond-shirt",
        "name": "Lily Pond",
        "hex": "#a3cfa0"
      },
      {
        "id": "seafoam-hibiscus-shirt",
        "name": "Seafoam",
        "hex": "#6ec6c8"
      }
    ],
    "price": 64,
    "rating": 4.6,
    "reviews": 19,
    "image": "./assets/images/products/lily-pond-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-05-02",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 22,
    "description": "An easy camp-collar shirt in soft, breathable cotton, printed with a hand-painted tropical floral that feels like a holiday.",
    "fabric": "100% breathable cotton",
    "fit": "Relaxed camp fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% breathable cotton",
      "Digitally printed with low-impact dyes",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "men",
      "tops",
      "lily pond"
    ]
  },
  {
    "id": "seafoam-hibiscus-shirt",
    "name": "Seafoam Hibiscus Shirt",
    "brand": "Kite Supply",
    "category": "women",
    "type": "tops",
    "family": "maldives",
    "color": {
      "name": "Seafoam",
      "hex": "#6ec6c8"
    },
    "swatches": [
      {
        "id": "maldives-shirt",
        "name": "Ocean",
        "hex": "#3b9fc4"
      },
      {
        "id": "coral-hibiscus-shirt",
        "name": "Coral",
        "hex": "#e8798f"
      },
      {
        "id": "lily-pond-shirt",
        "name": "Lily Pond",
        "hex": "#a3cfa0"
      },
      {
        "id": "seafoam-hibiscus-shirt",
        "name": "Seafoam",
        "hex": "#6ec6c8"
      }
    ],
    "price": 60,
    "rating": 4.7,
    "reviews": 27,
    "image": "./assets/images/products/seafoam-hibiscus-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": false,
    "added": "2026-05-22",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 13,
    "description": "An easy camp-collar shirt in soft, breathable cotton, printed with a hand-painted tropical floral that feels like a holiday.",
    "fabric": "100% breathable cotton",
    "fit": "Relaxed camp fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% breathable cotton",
      "Digitally printed with low-impact dyes",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "print",
      "summer",
      "camp shirt",
      "short sleeve",
      "women",
      "tops",
      "seafoam"
    ]
  },
  {
    "id": "bloom-camp-shirt",
    "name": "Vintage Bloom Camp Shirt",
    "brand": "Aster & Co.",
    "category": "women",
    "type": "tops",
    "family": "bloom",
    "color": {
      "name": "Berry",
      "hex": "#a85a98"
    },
    "swatches": [
      {
        "id": "bloom-camp-shirt",
        "name": "Berry",
        "hex": "#a85a98"
      },
      {
        "id": "lilac-bloom-shirt",
        "name": "Lilac",
        "hex": "#a678d8"
      },
      {
        "id": "garden-grove-shirt",
        "name": "Grove",
        "hex": "#7f9a3d"
      }
    ],
    "price": 56,
    "oldPrice": 70,
    "rating": 4.6,
    "reviews": 58,
    "image": "./assets/images/products/f3.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-06",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 16,
    "description": "A vintage-inspired botanical camp shirt with a fluid drape, mother-of-pearl buttons and a relaxed, throw-on fit.",
    "fabric": "100% viscose crepe",
    "fit": "Relaxed fit with a fluid drape",
    "care": "Hand wash cold, hang dry",
    "details": [
      "100% viscose crepe",
      "Mother-of-pearl buttons and a curved hem",
      "Hand wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "botanical",
      "print",
      "camp shirt",
      "vintage",
      "women",
      "tops",
      "berry"
    ]
  },
  {
    "id": "lilac-bloom-shirt",
    "name": "Lilac Bloom Camp Shirt",
    "brand": "Aster & Co.",
    "category": "women",
    "type": "tops",
    "family": "bloom",
    "color": {
      "name": "Lilac",
      "hex": "#a678d8"
    },
    "swatches": [
      {
        "id": "bloom-camp-shirt",
        "name": "Berry",
        "hex": "#a85a98"
      },
      {
        "id": "lilac-bloom-shirt",
        "name": "Lilac",
        "hex": "#a678d8"
      },
      {
        "id": "garden-grove-shirt",
        "name": "Grove",
        "hex": "#7f9a3d"
      }
    ],
    "price": 56,
    "rating": 4.7,
    "reviews": 31,
    "image": "./assets/images/products/lilac-bloom-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-25",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 21,
    "description": "A vintage-inspired botanical camp shirt with a fluid drape, mother-of-pearl buttons and a relaxed, throw-on fit.",
    "fabric": "100% viscose crepe",
    "fit": "Relaxed fit with a fluid drape",
    "care": "Hand wash cold, hang dry",
    "details": [
      "100% viscose crepe",
      "Mother-of-pearl buttons and a curved hem",
      "Hand wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "botanical",
      "print",
      "camp shirt",
      "vintage",
      "women",
      "tops",
      "lilac"
    ]
  },
  {
    "id": "garden-grove-shirt",
    "name": "Garden Grove Camp Shirt",
    "brand": "Aster & Co.",
    "category": "women",
    "type": "tops",
    "family": "bloom",
    "color": {
      "name": "Grove",
      "hex": "#7f9a3d"
    },
    "swatches": [
      {
        "id": "bloom-camp-shirt",
        "name": "Berry",
        "hex": "#a85a98"
      },
      {
        "id": "lilac-bloom-shirt",
        "name": "Lilac",
        "hex": "#a678d8"
      },
      {
        "id": "garden-grove-shirt",
        "name": "Grove",
        "hex": "#7f9a3d"
      }
    ],
    "price": 52,
    "oldPrice": 65,
    "rating": 4.5,
    "reviews": 22,
    "image": "./assets/images/products/garden-grove-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-10",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 17,
    "description": "A vintage-inspired botanical camp shirt with a fluid drape, mother-of-pearl buttons and a relaxed, throw-on fit.",
    "fabric": "100% viscose crepe",
    "fit": "Relaxed fit with a fluid drape",
    "care": "Hand wash cold, hang dry",
    "details": [
      "100% viscose crepe",
      "Mother-of-pearl buttons and a curved hem",
      "Hand wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "botanical",
      "print",
      "camp shirt",
      "vintage",
      "women",
      "tops",
      "grove"
    ]
  },
  {
    "id": "sakura-blouse",
    "name": "Sakura Blossom Shirt",
    "brand": "Nova Studio",
    "category": "women",
    "type": "tops",
    "family": "sakura",
    "color": {
      "name": "Sakura Pink",
      "hex": "#f19bb0"
    },
    "swatches": [
      {
        "id": "sakura-blouse",
        "name": "Sakura Pink",
        "hex": "#f19bb0"
      },
      {
        "id": "hydrangea-blossom-shirt",
        "name": "Hydrangea",
        "hex": "#7fa8e0"
      },
      {
        "id": "marigold-blossom-shirt",
        "name": "Marigold",
        "hex": "#e3b04b"
      },
      {
        "id": "willow-blossom-shirt",
        "name": "Willow",
        "hex": "#9fcf9a"
      }
    ],
    "price": 52,
    "rating": 4.9,
    "reviews": 92,
    "image": "./assets/images/products/f4.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-15",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 20,
    "description": "Delicate blossom branches scattered across a featherlight lyocell–cotton shirt that drapes beautifully and layers without bulk.",
    "fabric": "Lyocell–cotton blend (70% lyocell, 30% cotton)",
    "fit": "Relaxed fit, slightly boxy",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Lyocell–cotton blend (70% lyocell, 30% cotton)",
      "Blossom print designed in-house at our Cairo studio",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "floral",
      "blossom",
      "print",
      "lightweight",
      "summer",
      "women",
      "tops",
      "sakura pink"
    ]
  },
  {
    "id": "hydrangea-blossom-shirt",
    "name": "Hydrangea Blossom Shirt",
    "brand": "Nova Studio",
    "category": "women",
    "type": "tops",
    "family": "sakura",
    "color": {
      "name": "Hydrangea",
      "hex": "#7fa8e0"
    },
    "swatches": [
      {
        "id": "sakura-blouse",
        "name": "Sakura Pink",
        "hex": "#f19bb0"
      },
      {
        "id": "hydrangea-blossom-shirt",
        "name": "Hydrangea",
        "hex": "#7fa8e0"
      },
      {
        "id": "marigold-blossom-shirt",
        "name": "Marigold",
        "hex": "#e3b04b"
      },
      {
        "id": "willow-blossom-shirt",
        "name": "Willow",
        "hex": "#9fcf9a"
      }
    ],
    "price": 52,
    "rating": 4.8,
    "reviews": 36,
    "image": "./assets/images/products/hydrangea-blossom-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-21",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 6,
    "description": "Delicate blossom branches scattered across a featherlight lyocell–cotton shirt that drapes beautifully and layers without bulk.",
    "fabric": "Lyocell–cotton blend (70% lyocell, 30% cotton)",
    "fit": "Relaxed fit, slightly boxy",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Lyocell–cotton blend (70% lyocell, 30% cotton)",
      "Blossom print designed in-house at our Cairo studio",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "floral",
      "blossom",
      "print",
      "lightweight",
      "summer",
      "women",
      "tops",
      "hydrangea"
    ]
  },
  {
    "id": "marigold-blossom-shirt",
    "name": "Marigold Blossom Shirt",
    "brand": "Nova Studio",
    "category": "women",
    "type": "tops",
    "family": "sakura",
    "color": {
      "name": "Marigold",
      "hex": "#e3b04b"
    },
    "swatches": [
      {
        "id": "sakura-blouse",
        "name": "Sakura Pink",
        "hex": "#f19bb0"
      },
      {
        "id": "hydrangea-blossom-shirt",
        "name": "Hydrangea",
        "hex": "#7fa8e0"
      },
      {
        "id": "marigold-blossom-shirt",
        "name": "Marigold",
        "hex": "#e3b04b"
      },
      {
        "id": "willow-blossom-shirt",
        "name": "Willow",
        "hex": "#9fcf9a"
      }
    ],
    "price": 48,
    "oldPrice": 60,
    "rating": 4.6,
    "reviews": 24,
    "image": "./assets/images/products/marigold-blossom-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-22",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 26,
    "description": "Delicate blossom branches scattered across a featherlight lyocell–cotton shirt that drapes beautifully and layers without bulk.",
    "fabric": "Lyocell–cotton blend (70% lyocell, 30% cotton)",
    "fit": "Relaxed fit, slightly boxy",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Lyocell–cotton blend (70% lyocell, 30% cotton)",
      "Blossom print designed in-house at our Cairo studio",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "floral",
      "blossom",
      "print",
      "lightweight",
      "summer",
      "women",
      "tops",
      "marigold"
    ]
  },
  {
    "id": "willow-blossom-shirt",
    "name": "Willow Blossom Shirt",
    "brand": "Nova Studio",
    "category": "women",
    "type": "tops",
    "family": "sakura",
    "color": {
      "name": "Willow",
      "hex": "#9fcf9a"
    },
    "swatches": [
      {
        "id": "sakura-blouse",
        "name": "Sakura Pink",
        "hex": "#f19bb0"
      },
      {
        "id": "hydrangea-blossom-shirt",
        "name": "Hydrangea",
        "hex": "#7fa8e0"
      },
      {
        "id": "marigold-blossom-shirt",
        "name": "Marigold",
        "hex": "#e3b04b"
      },
      {
        "id": "willow-blossom-shirt",
        "name": "Willow",
        "hex": "#9fcf9a"
      }
    ],
    "price": 52,
    "oldPrice": 68,
    "rating": 4.7,
    "reviews": 18,
    "image": "./assets/images/products/willow-blossom-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-30",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 6,
    "description": "Delicate blossom branches scattered across a featherlight lyocell–cotton shirt that drapes beautifully and layers without bulk.",
    "fabric": "Lyocell–cotton blend (70% lyocell, 30% cotton)",
    "fit": "Relaxed fit, slightly boxy",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Lyocell–cotton blend (70% lyocell, 30% cotton)",
      "Blossom print designed in-house at our Cairo studio",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "floral",
      "blossom",
      "print",
      "lightweight",
      "summer",
      "women",
      "tops",
      "willow"
    ]
  },
  {
    "id": "midnight-peony-shirt",
    "name": "Midnight Peony Camp Shirt",
    "brand": "Aster & Co.",
    "category": "men",
    "type": "tops",
    "family": "peony",
    "color": {
      "name": "Midnight",
      "hex": "#2c2a4a"
    },
    "swatches": [
      {
        "id": "midnight-peony-shirt",
        "name": "Midnight",
        "hex": "#2c2a4a"
      },
      {
        "id": "emerald-peony-shirt",
        "name": "Emerald",
        "hex": "#0f5f52"
      }
    ],
    "price": 62,
    "rating": 4.8,
    "reviews": 73,
    "image": "./assets/images/products/f5.jpg",
    "badge": "Limited",
    "isNew": false,
    "featured": true,
    "added": "2026-02-14",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 14,
    "description": "After-hours florals on a fluid dark-ground camp shirt — tuck it in for dinner or wear it loose by the water.",
    "fabric": "100% viscose",
    "fit": "Relaxed camp fit",
    "care": "Hand wash cold, hang dry",
    "details": [
      "100% viscose",
      "Limited seasonal print — small-batch production",
      "Hand wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "peony",
      "print",
      "camp shirt",
      "evening",
      "men",
      "tops",
      "midnight"
    ]
  },
  {
    "id": "emerald-peony-shirt",
    "name": "Emerald Peony Camp Shirt",
    "brand": "Aster & Co.",
    "category": "men",
    "type": "tops",
    "family": "peony",
    "color": {
      "name": "Emerald",
      "hex": "#0f5f52"
    },
    "swatches": [
      {
        "id": "midnight-peony-shirt",
        "name": "Midnight",
        "hex": "#2c2a4a"
      },
      {
        "id": "emerald-peony-shirt",
        "name": "Emerald",
        "hex": "#0f5f52"
      }
    ],
    "price": 62,
    "rating": 4.9,
    "reviews": 41,
    "image": "./assets/images/products/emerald-peony-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-19",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 8,
    "description": "After-hours florals on a fluid dark-ground camp shirt — tuck it in for dinner or wear it loose by the water.",
    "fabric": "100% viscose",
    "fit": "Relaxed camp fit",
    "care": "Hand wash cold, hang dry",
    "details": [
      "100% viscose",
      "Limited seasonal print — small-batch production",
      "Hand wash cold, hang dry"
    ],
    "tags": [
      "floral",
      "peony",
      "print",
      "camp shirt",
      "evening",
      "men",
      "tops",
      "emerald"
    ]
  },
  {
    "id": "whimsy-cat-blouse",
    "name": "Whimsy Cat Print Blouse",
    "brand": "Loom House",
    "category": "women",
    "type": "tops",
    "family": "whimsy",
    "color": {
      "name": "Cloud White",
      "hex": "#f1eef0"
    },
    "swatches": [],
    "price": 48,
    "oldPrice": 60,
    "rating": 4.5,
    "reviews": 41,
    "image": "./assets/images/products/f6.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-12",
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "stock": 23,
    "description": "A playful print blouse with softly gathered shoulders, a curved hem and a light, breezy hand feel.",
    "fabric": "100% cotton dobby",
    "fit": "Relaxed fit",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "100% cotton dobby",
      "Playful cat print with gathered shoulder seams",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "print",
      "blouse",
      "cat",
      "cotton",
      "everyday",
      "women",
      "tops",
      "cloud white"
    ]
  },
  {
    "id": "meadow-linen-pants",
    "name": "Meadow Embroidered Linen Pants",
    "brand": "Loom House",
    "category": "women",
    "type": "bottoms",
    "family": "meadow",
    "color": {
      "name": "Ivory",
      "hex": "#efe9dc"
    },
    "swatches": [],
    "price": 74,
    "rating": 4.7,
    "reviews": 37,
    "image": "./assets/images/products/f7.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-10",
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "stock": 9,
    "description": "Wide-leg linen trousers finished with tonal botanical embroidery and a comfortable elasticated back waist.",
    "fabric": "55% linen, 45% viscose",
    "fit": "Wide leg, high rise, full length",
    "care": "Machine wash cold, hang dry",
    "details": [
      "55% linen, 45% viscose",
      "Botanical embroidery along the hem; side pockets",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "linen",
      "pants",
      "trousers",
      "wide leg",
      "embroidery",
      "women",
      "bottoms",
      "ivory"
    ]
  },
  {
    "id": "sky-linen-shirt",
    "name": "Sky Linen Band-Collar Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "sky-linen",
    "color": {
      "name": "Sky",
      "hex": "#bcd6ec"
    },
    "swatches": [
      {
        "id": "sky-linen-shirt",
        "name": "Sky",
        "hex": "#bcd6ec"
      },
      {
        "id": "apricot-linen-shirt",
        "name": "Apricot",
        "hex": "#f3c4a4"
      },
      {
        "id": "mint-linen-shirt",
        "name": "Mint",
        "hex": "#9fe3c6"
      },
      {
        "id": "lavender-linen-shirt",
        "name": "Lavender",
        "hex": "#c3b0ec"
      }
    ],
    "price": 68,
    "rating": 4.9,
    "reviews": 156,
    "image": "./assets/images/products/n1.jpg",
    "badge": "Bestseller",
    "isNew": false,
    "featured": true,
    "added": "2026-02-28",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 30,
    "description": "Our signature band-collar shirt cut from 100% European linen and garment-washed for a soft, lived-in feel from the first wear.",
    "fabric": "100% European linen (garment-washed)",
    "fit": "Relaxed fit — size down for a closer cut",
    "care": "Machine wash cold, line dry",
    "details": [
      "100% European linen (garment-washed)",
      "Band collar, chest pocket and a curved hem",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "linen",
      "band collar",
      "mandarin",
      "summer",
      "breathable",
      "men",
      "tops",
      "sky"
    ]
  },
  {
    "id": "apricot-linen-shirt",
    "name": "Apricot Linen Band-Collar Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "sky-linen",
    "color": {
      "name": "Apricot",
      "hex": "#f3c4a4"
    },
    "swatches": [
      {
        "id": "sky-linen-shirt",
        "name": "Sky",
        "hex": "#bcd6ec"
      },
      {
        "id": "apricot-linen-shirt",
        "name": "Apricot",
        "hex": "#f3c4a4"
      },
      {
        "id": "mint-linen-shirt",
        "name": "Mint",
        "hex": "#9fe3c6"
      },
      {
        "id": "lavender-linen-shirt",
        "name": "Lavender",
        "hex": "#c3b0ec"
      }
    ],
    "price": 68,
    "rating": 4.8,
    "reviews": 47,
    "image": "./assets/images/products/apricot-linen-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": true,
    "added": "2026-04-15",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 17,
    "description": "Our signature band-collar shirt cut from 100% European linen and garment-washed for a soft, lived-in feel from the first wear.",
    "fabric": "100% European linen (garment-washed)",
    "fit": "Relaxed fit — size down for a closer cut",
    "care": "Machine wash cold, line dry",
    "details": [
      "100% European linen (garment-washed)",
      "Band collar, chest pocket and a curved hem",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "linen",
      "band collar",
      "mandarin",
      "summer",
      "breathable",
      "men",
      "tops",
      "apricot"
    ]
  },
  {
    "id": "mint-linen-shirt",
    "name": "Mint Linen Band-Collar Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "sky-linen",
    "color": {
      "name": "Mint",
      "hex": "#9fe3c6"
    },
    "swatches": [
      {
        "id": "sky-linen-shirt",
        "name": "Sky",
        "hex": "#bcd6ec"
      },
      {
        "id": "apricot-linen-shirt",
        "name": "Apricot",
        "hex": "#f3c4a4"
      },
      {
        "id": "mint-linen-shirt",
        "name": "Mint",
        "hex": "#9fe3c6"
      },
      {
        "id": "lavender-linen-shirt",
        "name": "Lavender",
        "hex": "#c3b0ec"
      }
    ],
    "price": 64,
    "oldPrice": 80,
    "rating": 4.7,
    "reviews": 33,
    "image": "./assets/images/products/mint-linen-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-02",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 25,
    "description": "Our signature band-collar shirt cut from 100% European linen and garment-washed for a soft, lived-in feel from the first wear.",
    "fabric": "100% European linen (garment-washed)",
    "fit": "Relaxed fit — size down for a closer cut",
    "care": "Machine wash cold, line dry",
    "details": [
      "100% European linen (garment-washed)",
      "Band collar, chest pocket and a curved hem",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "linen",
      "band collar",
      "mandarin",
      "summer",
      "breathable",
      "men",
      "tops",
      "mint"
    ]
  },
  {
    "id": "lavender-linen-shirt",
    "name": "Lavender Linen Band-Collar Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "sky-linen",
    "color": {
      "name": "Lavender",
      "hex": "#c3b0ec"
    },
    "swatches": [
      {
        "id": "sky-linen-shirt",
        "name": "Sky",
        "hex": "#bcd6ec"
      },
      {
        "id": "apricot-linen-shirt",
        "name": "Apricot",
        "hex": "#f3c4a4"
      },
      {
        "id": "mint-linen-shirt",
        "name": "Mint",
        "hex": "#9fe3c6"
      },
      {
        "id": "lavender-linen-shirt",
        "name": "Lavender",
        "hex": "#c3b0ec"
      }
    ],
    "price": 68,
    "rating": 4.6,
    "reviews": 25,
    "image": "./assets/images/products/lavender-linen-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": false,
    "added": "2026-05-23",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 5,
    "description": "Our signature band-collar shirt cut from 100% European linen and garment-washed for a soft, lived-in feel from the first wear.",
    "fabric": "100% European linen (garment-washed)",
    "fit": "Relaxed fit — size down for a closer cut",
    "care": "Machine wash cold, line dry",
    "details": [
      "100% European linen (garment-washed)",
      "Band collar, chest pocket and a curved hem",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "linen",
      "band collar",
      "mandarin",
      "summer",
      "breathable",
      "men",
      "tops",
      "lavender"
    ]
  },
  {
    "id": "gingham-shirt",
    "name": "Classic Gingham Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "gingham",
    "color": {
      "name": "Blue",
      "hex": "#86a8d8"
    },
    "swatches": [
      {
        "id": "gingham-shirt",
        "name": "Blue",
        "hex": "#86a8d8"
      },
      {
        "id": "lilac-gingham-shirt",
        "name": "Lilac",
        "hex": "#b79bd8"
      },
      {
        "id": "sage-gingham-shirt",
        "name": "Sage",
        "hex": "#8fbfa4"
      }
    ],
    "price": 54,
    "oldPrice": 68,
    "rating": 4.6,
    "reviews": 64,
    "image": "./assets/images/products/n2.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-08",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 28,
    "description": "A crisp cotton gingham shirt with a relaxed collar, chest pocket and gently curved hem — a warm-weather staple.",
    "fabric": "100% yarn-dyed cotton",
    "fit": "Regular fit",
    "care": "Machine wash cold, tumble dry low",
    "details": [
      "100% yarn-dyed cotton",
      "Yarn-dyed check that won't fade; single chest pocket",
      "Machine wash cold, tumble dry low"
    ],
    "tags": [
      "gingham",
      "check",
      "plaid",
      "cotton",
      "classic",
      "men",
      "tops",
      "blue"
    ]
  },
  {
    "id": "lilac-gingham-shirt",
    "name": "Lilac Gingham Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "gingham",
    "color": {
      "name": "Lilac",
      "hex": "#b79bd8"
    },
    "swatches": [
      {
        "id": "gingham-shirt",
        "name": "Blue",
        "hex": "#86a8d8"
      },
      {
        "id": "lilac-gingham-shirt",
        "name": "Lilac",
        "hex": "#b79bd8"
      },
      {
        "id": "sage-gingham-shirt",
        "name": "Sage",
        "hex": "#8fbfa4"
      }
    ],
    "price": 54,
    "rating": 4.7,
    "reviews": 29,
    "image": "./assets/images/products/lilac-gingham-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-25",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 20,
    "description": "A crisp cotton gingham shirt with a relaxed collar, chest pocket and gently curved hem — a warm-weather staple.",
    "fabric": "100% yarn-dyed cotton",
    "fit": "Regular fit",
    "care": "Machine wash cold, tumble dry low",
    "details": [
      "100% yarn-dyed cotton",
      "Yarn-dyed check that won't fade; single chest pocket",
      "Machine wash cold, tumble dry low"
    ],
    "tags": [
      "gingham",
      "check",
      "plaid",
      "cotton",
      "classic",
      "men",
      "tops",
      "lilac"
    ]
  },
  {
    "id": "sage-gingham-shirt",
    "name": "Sage Gingham Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "gingham",
    "color": {
      "name": "Sage",
      "hex": "#8fbfa4"
    },
    "swatches": [
      {
        "id": "gingham-shirt",
        "name": "Blue",
        "hex": "#86a8d8"
      },
      {
        "id": "lilac-gingham-shirt",
        "name": "Lilac",
        "hex": "#b79bd8"
      },
      {
        "id": "sage-gingham-shirt",
        "name": "Sage",
        "hex": "#8fbfa4"
      }
    ],
    "price": 54,
    "oldPrice": 68,
    "rating": 4.5,
    "reviews": 21,
    "image": "./assets/images/products/sage-gingham-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-05",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 19,
    "description": "A crisp cotton gingham shirt with a relaxed collar, chest pocket and gently curved hem — a warm-weather staple.",
    "fabric": "100% yarn-dyed cotton",
    "fit": "Regular fit",
    "care": "Machine wash cold, tumble dry low",
    "details": [
      "100% yarn-dyed cotton",
      "Yarn-dyed check that won't fade; single chest pocket",
      "Machine wash cold, tumble dry low"
    ],
    "tags": [
      "gingham",
      "check",
      "plaid",
      "cotton",
      "classic",
      "men",
      "tops",
      "sage"
    ]
  },
  {
    "id": "ivory-collar-shirt",
    "name": "Ivory Mandarin Collar Shirt",
    "brand": "Nova Studio",
    "category": "men",
    "type": "tops",
    "family": "ivory-collar",
    "color": {
      "name": "Ivory",
      "hex": "#f2ecdf"
    },
    "swatches": [],
    "price": 66,
    "rating": 4.8,
    "reviews": 88,
    "image": "./assets/images/products/n3.jpg",
    "badge": "",
    "isNew": true,
    "featured": true,
    "added": "2026-05-14",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 16,
    "description": "A clean mandarin-collar shirt in brushed cotton–linen with a covered placket and a quietly refined finish.",
    "fabric": "Cotton–linen blend (70% cotton, 30% linen)",
    "fit": "Regular fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "Cotton–linen blend (70% cotton, 30% linen)",
      "Mandarin collar with a concealed button placket",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "linen",
      "mandarin",
      "band collar",
      "minimal",
      "smart",
      "men",
      "tops",
      "ivory"
    ]
  },
  {
    "id": "olive-sketch-shirt",
    "name": "Olive Sketch Print Shirt",
    "brand": "Kite Supply",
    "category": "men",
    "type": "tops",
    "family": "sketch",
    "color": {
      "name": "Olive",
      "hex": "#7c8f5a"
    },
    "swatches": [
      {
        "id": "olive-sketch-shirt",
        "name": "Olive",
        "hex": "#7c8f5a"
      },
      {
        "id": "sage-sketch-shirt",
        "name": "Sage",
        "hex": "#6f9f7a"
      },
      {
        "id": "terracotta-sketch-shirt",
        "name": "Terracotta",
        "hex": "#b76a52"
      }
    ],
    "price": 59,
    "rating": 4.5,
    "reviews": 29,
    "image": "./assets/images/products/n4.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-02-20",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 22,
    "description": "An illustrated sketch print on lightweight cotton-blend cloth with a soft, slightly textured hand feel.",
    "fabric": "Cotton–viscose blend (80% cotton, 20% viscose)",
    "fit": "Relaxed fit",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Cotton–viscose blend (80% cotton, 20% viscose)",
      "Hand-drawn botanical sketch print",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "print",
      "sketch",
      "short sleeve",
      "summer",
      "camp shirt",
      "men",
      "tops",
      "olive"
    ]
  },
  {
    "id": "sage-sketch-shirt",
    "name": "Sage Sketch Print Shirt",
    "brand": "Kite Supply",
    "category": "men",
    "type": "tops",
    "family": "sketch",
    "color": {
      "name": "Sage",
      "hex": "#6f9f7a"
    },
    "swatches": [
      {
        "id": "olive-sketch-shirt",
        "name": "Olive",
        "hex": "#7c8f5a"
      },
      {
        "id": "sage-sketch-shirt",
        "name": "Sage",
        "hex": "#6f9f7a"
      },
      {
        "id": "terracotta-sketch-shirt",
        "name": "Terracotta",
        "hex": "#b76a52"
      }
    ],
    "price": 59,
    "rating": 4.7,
    "reviews": 22,
    "image": "./assets/images/products/sage-sketch-shirt.jpg",
    "badge": "",
    "isNew": true,
    "featured": false,
    "added": "2026-05-17",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 14,
    "description": "An illustrated sketch print on lightweight cotton-blend cloth with a soft, slightly textured hand feel.",
    "fabric": "Cotton–viscose blend (80% cotton, 20% viscose)",
    "fit": "Relaxed fit",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Cotton–viscose blend (80% cotton, 20% viscose)",
      "Hand-drawn botanical sketch print",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "print",
      "sketch",
      "short sleeve",
      "summer",
      "camp shirt",
      "men",
      "tops",
      "sage"
    ]
  },
  {
    "id": "terracotta-sketch-shirt",
    "name": "Terracotta Sketch Print Shirt",
    "brand": "Kite Supply",
    "category": "men",
    "type": "tops",
    "family": "sketch",
    "color": {
      "name": "Terracotta",
      "hex": "#b76a52"
    },
    "swatches": [
      {
        "id": "olive-sketch-shirt",
        "name": "Olive",
        "hex": "#7c8f5a"
      },
      {
        "id": "sage-sketch-shirt",
        "name": "Sage",
        "hex": "#6f9f7a"
      },
      {
        "id": "terracotta-sketch-shirt",
        "name": "Terracotta",
        "hex": "#b76a52"
      }
    ],
    "price": 55,
    "oldPrice": 69,
    "rating": 4.6,
    "reviews": 18,
    "image": "./assets/images/products/terracotta-sketch-shirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-12",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 18,
    "description": "An illustrated sketch print on lightweight cotton-blend cloth with a soft, slightly textured hand feel.",
    "fabric": "Cotton–viscose blend (80% cotton, 20% viscose)",
    "fit": "Relaxed fit",
    "care": "Machine wash cold, gentle cycle",
    "details": [
      "Cotton–viscose blend (80% cotton, 20% viscose)",
      "Hand-drawn botanical sketch print",
      "Machine wash cold, gentle cycle"
    ],
    "tags": [
      "print",
      "sketch",
      "short sleeve",
      "summer",
      "camp shirt",
      "men",
      "tops",
      "terracotta"
    ]
  },
  {
    "id": "denim-overshirt",
    "name": "Washed Denim Overshirt",
    "brand": "Meridian",
    "category": "men",
    "type": "overshirts",
    "family": "denim",
    "color": {
      "name": "Washed Indigo",
      "hex": "#5d7ea6"
    },
    "swatches": [
      {
        "id": "denim-overshirt",
        "name": "Washed Indigo",
        "hex": "#5d7ea6"
      },
      {
        "id": "moss-overshirt",
        "name": "Moss",
        "hex": "#8b915f"
      },
      {
        "id": "plum-overshirt",
        "name": "Plum",
        "hex": "#8d5a7d"
      }
    ],
    "price": 82,
    "rating": 4.9,
    "reviews": 110,
    "image": "./assets/images/products/n5.jpg",
    "badge": "Bestseller",
    "isNew": false,
    "featured": true,
    "added": "2026-02-10",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 21,
    "description": "A mid-weight washed denim overshirt with chest pockets and a boxy cut — layer it open over tees or button it up on cool nights.",
    "fabric": "100% cotton denim (10 oz)",
    "fit": "Boxy overshirt fit — size up to layer",
    "care": "Machine wash cold, inside out",
    "details": [
      "100% cotton denim (10 oz)",
      "Two flap chest pockets, contrast stitching, horn buttons",
      "Machine wash cold, inside out"
    ],
    "tags": [
      "denim",
      "overshirt",
      "shacket",
      "layer",
      "jacket",
      "men",
      "overshirt",
      "washed indigo"
    ]
  },
  {
    "id": "moss-overshirt",
    "name": "Moss Washed Overshirt",
    "brand": "Meridian",
    "category": "men",
    "type": "overshirts",
    "family": "denim",
    "color": {
      "name": "Moss",
      "hex": "#8b915f"
    },
    "swatches": [
      {
        "id": "denim-overshirt",
        "name": "Washed Indigo",
        "hex": "#5d7ea6"
      },
      {
        "id": "moss-overshirt",
        "name": "Moss",
        "hex": "#8b915f"
      },
      {
        "id": "plum-overshirt",
        "name": "Plum",
        "hex": "#8d5a7d"
      }
    ],
    "price": 78,
    "rating": 4.8,
    "reviews": 34,
    "image": "./assets/images/products/moss-overshirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": true,
    "added": "2026-04-20",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 15,
    "description": "A mid-weight washed denim overshirt with chest pockets and a boxy cut — layer it open over tees or button it up on cool nights.",
    "fabric": "100% cotton denim (10 oz)",
    "fit": "Boxy overshirt fit — size up to layer",
    "care": "Machine wash cold, inside out",
    "details": [
      "100% cotton denim (10 oz)",
      "Two flap chest pockets, contrast stitching, horn buttons",
      "Machine wash cold, inside out"
    ],
    "tags": [
      "denim",
      "overshirt",
      "shacket",
      "layer",
      "jacket",
      "men",
      "overshirt",
      "moss"
    ]
  },
  {
    "id": "plum-overshirt",
    "name": "Plum Washed Overshirt",
    "brand": "Meridian",
    "category": "men",
    "type": "overshirts",
    "family": "denim",
    "color": {
      "name": "Plum",
      "hex": "#8d5a7d"
    },
    "swatches": [
      {
        "id": "denim-overshirt",
        "name": "Washed Indigo",
        "hex": "#5d7ea6"
      },
      {
        "id": "moss-overshirt",
        "name": "Moss",
        "hex": "#8b915f"
      },
      {
        "id": "plum-overshirt",
        "name": "Plum",
        "hex": "#8d5a7d"
      }
    ],
    "price": 78,
    "oldPrice": 96,
    "rating": 4.7,
    "reviews": 26,
    "image": "./assets/images/products/plum-overshirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-22",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 11,
    "description": "A mid-weight washed denim overshirt with chest pockets and a boxy cut — layer it open over tees or button it up on cool nights.",
    "fabric": "100% cotton denim (10 oz)",
    "fit": "Boxy overshirt fit — size up to layer",
    "care": "Machine wash cold, inside out",
    "details": [
      "100% cotton denim (10 oz)",
      "Two flap chest pockets, contrast stitching, horn buttons",
      "Machine wash cold, inside out"
    ],
    "tags": [
      "denim",
      "overshirt",
      "shacket",
      "layer",
      "jacket",
      "men",
      "overshirt",
      "plum"
    ]
  },
  {
    "id": "seersucker-shorts",
    "name": "Seersucker Belted Shorts",
    "brand": "Kite Supply",
    "category": "men",
    "type": "bottoms",
    "family": "seersucker",
    "color": {
      "name": "Sand",
      "hex": "#d8c7a8"
    },
    "swatches": [
      {
        "id": "seersucker-shorts",
        "name": "Sand",
        "hex": "#d8c7a8"
      },
      {
        "id": "slate-seersucker-shorts",
        "name": "Slate",
        "hex": "#6f7b88"
      }
    ],
    "price": 45,
    "oldPrice": 58,
    "rating": 4.6,
    "reviews": 47,
    "image": "./assets/images/products/n6.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-15",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "stock": 32,
    "description": "Textured seersucker shorts with a removable webbed belt and a 7-inch inseam, engineered for heat and humidity.",
    "fabric": "100% cotton seersucker",
    "fit": "Regular fit, 7-inch inseam",
    "care": "Machine wash cold, tumble dry low",
    "details": [
      "100% cotton seersucker",
      "Removable webbed belt with metal buckle; slant pockets",
      "Machine wash cold, tumble dry low"
    ],
    "tags": [
      "shorts",
      "seersucker",
      "summer",
      "belted",
      "cotton",
      "men",
      "bottoms",
      "sand"
    ]
  },
  {
    "id": "slate-seersucker-shorts",
    "name": "Slate Seersucker Shorts",
    "brand": "Kite Supply",
    "category": "men",
    "type": "bottoms",
    "family": "seersucker",
    "color": {
      "name": "Slate",
      "hex": "#6f7b88"
    },
    "swatches": [
      {
        "id": "seersucker-shorts",
        "name": "Sand",
        "hex": "#d8c7a8"
      },
      {
        "id": "slate-seersucker-shorts",
        "name": "Slate",
        "hex": "#6f7b88"
      }
    ],
    "price": 46,
    "rating": 4.5,
    "reviews": 16,
    "image": "./assets/images/products/slate-seersucker-shorts.jpg",
    "badge": "",
    "isNew": true,
    "featured": false,
    "added": "2026-05-16",
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36"
    ],
    "stock": 27,
    "description": "Textured seersucker shorts with a removable webbed belt and a 7-inch inseam, engineered for heat and humidity.",
    "fabric": "100% cotton seersucker",
    "fit": "Regular fit, 7-inch inseam",
    "care": "Machine wash cold, tumble dry low",
    "details": [
      "100% cotton seersucker",
      "Removable webbed belt with metal buckle; slant pockets",
      "Machine wash cold, tumble dry low"
    ],
    "tags": [
      "shorts",
      "seersucker",
      "summer",
      "belted",
      "cotton",
      "men",
      "bottoms",
      "slate"
    ]
  },
  {
    "id": "khaki-overshirt",
    "name": "Khaki Utility Overshirt",
    "brand": "Aster & Co.",
    "category": "men",
    "type": "overshirts",
    "family": "utility",
    "color": {
      "name": "Khaki",
      "hex": "#b8a06a"
    },
    "swatches": [
      {
        "id": "khaki-overshirt",
        "name": "Khaki",
        "hex": "#b8a06a"
      },
      {
        "id": "teal-utility-overshirt",
        "name": "Teal",
        "hex": "#2d8f8a"
      },
      {
        "id": "slate-utility-overshirt",
        "name": "Slate",
        "hex": "#6c88ad"
      }
    ],
    "price": 78,
    "rating": 4.7,
    "reviews": 52,
    "image": "./assets/images/products/n7.jpg",
    "badge": "",
    "isNew": false,
    "featured": true,
    "added": "2026-02-25",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 19,
    "description": "A four-pocket utility overshirt in durable brushed cotton twill with a relaxed, throw-on fit.",
    "fabric": "100% brushed cotton twill",
    "fit": "Relaxed overshirt fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% brushed cotton twill",
      "Four patch pockets, reinforced seams, horn buttons",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "overshirt",
      "utility",
      "shacket",
      "pockets",
      "layer",
      "men",
      "overshirt",
      "khaki"
    ]
  },
  {
    "id": "teal-utility-overshirt",
    "name": "Teal Utility Overshirt",
    "brand": "Aster & Co.",
    "category": "men",
    "type": "overshirts",
    "family": "utility",
    "color": {
      "name": "Teal",
      "hex": "#2d8f8a"
    },
    "swatches": [
      {
        "id": "khaki-overshirt",
        "name": "Khaki",
        "hex": "#b8a06a"
      },
      {
        "id": "teal-utility-overshirt",
        "name": "Teal",
        "hex": "#2d8f8a"
      },
      {
        "id": "slate-utility-overshirt",
        "name": "Slate",
        "hex": "#6c88ad"
      }
    ],
    "price": 78,
    "rating": 4.8,
    "reviews": 28,
    "image": "./assets/images/products/teal-utility-overshirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": true,
    "added": "2026-04-30",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 12,
    "description": "A four-pocket utility overshirt in durable brushed cotton twill with a relaxed, throw-on fit.",
    "fabric": "100% brushed cotton twill",
    "fit": "Relaxed overshirt fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% brushed cotton twill",
      "Four patch pockets, reinforced seams, horn buttons",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "overshirt",
      "utility",
      "shacket",
      "pockets",
      "layer",
      "men",
      "overshirt",
      "teal"
    ]
  },
  {
    "id": "slate-utility-overshirt",
    "name": "Slate Utility Overshirt",
    "brand": "Aster & Co.",
    "category": "men",
    "type": "overshirts",
    "family": "utility",
    "color": {
      "name": "Slate",
      "hex": "#6c88ad"
    },
    "swatches": [
      {
        "id": "khaki-overshirt",
        "name": "Khaki",
        "hex": "#b8a06a"
      },
      {
        "id": "teal-utility-overshirt",
        "name": "Teal",
        "hex": "#2d8f8a"
      },
      {
        "id": "slate-utility-overshirt",
        "name": "Slate",
        "hex": "#6c88ad"
      }
    ],
    "price": 72,
    "oldPrice": 90,
    "rating": 4.6,
    "reviews": 20,
    "image": "./assets/images/products/slate-utility-overshirt.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-04-07",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 17,
    "description": "A four-pocket utility overshirt in durable brushed cotton twill with a relaxed, throw-on fit.",
    "fabric": "100% brushed cotton twill",
    "fit": "Relaxed overshirt fit",
    "care": "Machine wash cold, hang dry",
    "details": [
      "100% brushed cotton twill",
      "Four patch pockets, reinforced seams, horn buttons",
      "Machine wash cold, hang dry"
    ],
    "tags": [
      "overshirt",
      "utility",
      "shacket",
      "pockets",
      "layer",
      "men",
      "overshirt",
      "slate"
    ]
  },
  {
    "id": "charcoal-linen-shirt",
    "name": "Charcoal Linen Shirt",
    "brand": "Meridian",
    "category": "men",
    "type": "tops",
    "family": "charcoal",
    "color": {
      "name": "Charcoal",
      "hex": "#3a3d47"
    },
    "swatches": [],
    "price": 64,
    "oldPrice": 80,
    "rating": 4.8,
    "reviews": 69,
    "image": "./assets/images/products/n8.jpg",
    "badge": "",
    "isNew": false,
    "featured": false,
    "added": "2026-03-18",
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "stock": 23,
    "description": "Our signature linen shirt dyed a deep charcoal — breathable, versatile and endlessly wearable.",
    "fabric": "100% European linen",
    "fit": "Relaxed fit",
    "care": "Machine wash cold, line dry",
    "details": [
      "100% European linen",
      "Garment-washed linen with a lived-in finish",
      "Machine wash cold, line dry"
    ],
    "tags": [
      "linen",
      "charcoal",
      "dark",
      "everyday",
      "breathable",
      "men",
      "tops",
      "charcoal"
    ]
  },
  {
    "id": "gift-card-25",
    "name": "NOVA Gift Card — $25",
    "brand": "NOVA",
    "category": "gifts",
    "type": "gifts",
    "family": "gifts",
    "color": {
      "name": "Teal",
      "hex": "#0f766e"
    },
    "swatches": [
      {
        "id": "gift-card-25",
        "name": "Teal",
        "hex": "#0f766e"
      },
      {
        "id": "gift-card-50",
        "name": "Midnight",
        "hex": "#0b1220"
      },
      {
        "id": "gift-card-100",
        "name": "Terracotta",
        "hex": "#c2410c"
      }
    ],
    "price": 25,
    "rating": 5,
    "reviews": 48,
    "image": "./assets/images/products/gift-card-25.svg",
    "badge": "Instant",
    "isNew": false,
    "featured": false,
    "added": "2026-01-10",
    "sizes": [
      "Digital"
    ],
    "stock": 999,
    "description": "A digital NOVA gift card delivered instantly by email — the easiest way to let them choose. Redeemable on anything in store.",
    "fabric": "Digital gift card — delivered by email",
    "fit": "Valid for 24 months on all products",
    "care": "No fees, balance never expires early",
    "details": [
      "Digital gift card — delivered by email",
      "Delivered instantly to your inbox",
      "No fees, balance never expires early"
    ],
    "tags": [
      "gift",
      "gift card",
      "voucher",
      "present",
      "digital",
      "gift",
      "gifts",
      "teal"
    ]
  },
  {
    "id": "gift-card-50",
    "name": "NOVA Gift Card — $50",
    "brand": "NOVA",
    "category": "gifts",
    "type": "gifts",
    "family": "gifts",
    "color": {
      "name": "Midnight",
      "hex": "#0b1220"
    },
    "swatches": [
      {
        "id": "gift-card-25",
        "name": "Teal",
        "hex": "#0f766e"
      },
      {
        "id": "gift-card-50",
        "name": "Midnight",
        "hex": "#0b1220"
      },
      {
        "id": "gift-card-100",
        "name": "Terracotta",
        "hex": "#c2410c"
      }
    ],
    "price": 50,
    "rating": 5,
    "reviews": 36,
    "image": "./assets/images/products/gift-card-50.svg",
    "badge": "Instant",
    "isNew": false,
    "featured": false,
    "added": "2026-01-10",
    "sizes": [
      "Digital"
    ],
    "stock": 999,
    "description": "A digital NOVA gift card delivered instantly by email — the easiest way to let them choose. Redeemable on anything in store.",
    "fabric": "Digital gift card — delivered by email",
    "fit": "Valid for 24 months on all products",
    "care": "No fees, balance never expires early",
    "details": [
      "Digital gift card — delivered by email",
      "Delivered instantly to your inbox",
      "No fees, balance never expires early"
    ],
    "tags": [
      "gift",
      "gift card",
      "voucher",
      "present",
      "digital",
      "gift",
      "gifts",
      "midnight"
    ]
  },
  {
    "id": "gift-card-100",
    "name": "NOVA Gift Card — $100",
    "brand": "NOVA",
    "category": "gifts",
    "type": "gifts",
    "family": "gifts",
    "color": {
      "name": "Terracotta",
      "hex": "#c2410c"
    },
    "swatches": [
      {
        "id": "gift-card-25",
        "name": "Teal",
        "hex": "#0f766e"
      },
      {
        "id": "gift-card-50",
        "name": "Midnight",
        "hex": "#0b1220"
      },
      {
        "id": "gift-card-100",
        "name": "Terracotta",
        "hex": "#c2410c"
      }
    ],
    "price": 100,
    "rating": 5,
    "reviews": 22,
    "image": "./assets/images/products/gift-card-100.svg",
    "badge": "Instant",
    "isNew": false,
    "featured": false,
    "added": "2026-01-10",
    "sizes": [
      "Digital"
    ],
    "stock": 999,
    "description": "A digital NOVA gift card delivered instantly by email — the easiest way to let them choose. Redeemable on anything in store.",
    "fabric": "Digital gift card — delivered by email",
    "fit": "Valid for 24 months on all products",
    "care": "No fees, balance never expires early",
    "details": [
      "Digital gift card — delivered by email",
      "Delivered instantly to your inbox",
      "No fees, balance never expires early"
    ],
    "tags": [
      "gift",
      "gift card",
      "voucher",
      "present",
      "digital",
      "gift",
      "gifts",
      "terracotta"
    ]
  }
];
window.PRODUCTS.forEach(function (p) {
  if (p.oldPrice === undefined) delete p.oldPrice;
  if (p.swatches.length === 0) delete p.swatches;
});
