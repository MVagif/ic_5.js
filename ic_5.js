// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

function cents(n) {
  return Math.round(n * 100)/100;
}

function getCategoryDiscount(category) {
switch (category) {
    case "gear": 
    return 0.10;
    case "apparel":
        return 0.15;
    case "snacks":
        return 0.08;
    case "access":
        return 0.05;
    default:
        return 0;
        break;
}
}
function priceAfterCategoryDiscount(product) {
    return cents(product.price * (1 - getCategoryDiscount(product.category)));
}

function findProductById(id) {
    for (const p of products) {
        if (p.id === id) return p;
    }
    return null;
}

function lineItemTotal(cartItem) {
    const product = findProductById(cartItem.productId);
    return product && cartItem.qty > 0
        ? cents(priceAfterCategoryDiscount(product) * cartItem.qty)
        : 0;
}


function orderSubtotal(cart) {
  return cents((cart || []).reduce((sum, item) => sum + lineItemTotal(item), 0));
}
function customerAdjustmentRate(customerType) {
    switch ((customerType || "").toLowerCase()) {
        case "student":
            return 0.03;
        case "member":
            return 0.05;
        case "vip":
            return 0.10;
        default:
            return 0;
            break;
    }
}

