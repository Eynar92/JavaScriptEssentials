const clientsData = [
  {
    "clienteId": "C-001",
    "nombre": "Ana Martínez",
    "correo": "ana.mtz@email.com",
    "compras": [
      {
        "producto": "Auriculares Inalámbricos",
        "precioUnitario": 59.99,
        "cantidad": 2,
        "descuento": 0.1
      },
      {
        "producto": "Teclado Mecánico",
        "precioUnitario": 85,
        "cantidad": 1,
        "descuento": 0
      },
      {
        "producto": "Mouse Pad Gamer",
        "precioUnitario": 15.5,
        "cantidad": 3,
        "descuento": 0.2
      }
    ]
  },
  {
    "clienteId": "C-002",
    "nombre": "Carlos Mendoza",
    "correo": "carlos.m@email.com",
    "compras": [
      {
        "producto": "Monitor 24 pulgadas",
        "precioUnitario": 149.99,
        "cantidad": 1,
        "descuento": 0.15
      },
      {
        "producto": "Cargador USB-C",
        "precioUnitario": 25,
        "cantidad": 2,
        "descuento": 0.05
      }
    ]
  },
  {
    "clienteId": "C-003",
    "nombre": "Elena Gómez",
    "correo": "elena.g@email.com",
    "compras": [
      {
        "producto": "Soporte de Escritorio",
        "precioUnitario": 12,
        "cantidad": 5,
        "descuento": 0
      },
      {
        "producto": "Lámpara LED Inteligente",
        "precioUnitario": 45,
        "cantidad": 1,
        "descuento": 0.25
      }
    ]
  },
  {
    "clienteId": "C-004",
    "nombre": "David Flores",
    "correo": "david.f@email.com",
    "compras": [
      {
        "producto": "Silla Ergonómica",
        "precioUnitario": 189.9,
        "cantidad": 1,
        "descuento": 0.12
      },
      {
        "producto": "Cargador Inalámbrico",
        "precioUnitario": 19.99,
        "cantidad": 1,
        "descuento": 0
      }
    ]
  },
  {
    "clienteId": "C-005",
    "nombre": "Lucía Prados",
    "correo": "lucia.p@email.com",
    "compras": [
      {
        "producto": "Micrófono USB Condensador",
        "precioUnitario": 75.5,
        "cantidad": 1,
        "descuento": 0.08
      },
      {
        "producto": "Brazo Articulado",
        "precioUnitario": 32,
        "cantidad": 1,
        "descuento": 0
      },
      {
        "producto": "Filtro Anti-pop",
        "precioUnitario": 9.99,
        "cantidad": 2,
        "descuento": 0
      }
    ]
  },
  {
    "clienteId": "C-006",
    "nombre": "Jorge Rossi",
    "correo": "jorge.r@email.com",
    "compras": [
      {
        "producto": "Disco Duro Externo 2TB",
        "precioUnitario": 89,
        "cantidad": 2,
        "descuento": 0
      },
      {
        "producto": "Memoria USB 64GB",
        "precioUnitario": 14.25,
        "cantidad": 4,
        "descuento": 0.15
      }
    ]
  }
]

const getMostExpensiveProduct = (purchaseList, index = 0, maxProduct = "", maxPrice = 0) => {
    if (index >= purchaseList.length) return maxProduct;
    
    const currentPurchase = purchaseList[index];
    if (currentPurchase.precioUnitario > maxPrice) {
        return getMostExpensiveProduct(purchaseList, index + 1, currentPurchase.producto, currentPurchase.precioUnitario);
    }
    return getMostExpensiveProduct(purchaseList, index + 1, maxProduct, maxPrice);
};

const generateClientReport = (clients) => {
    return clients.map(client => {
        
        const totals = client.compras.reduce((accumulator, purchase) => {
            const baseCost = purchase.precioUnitario * purchase.cantidad;
            const savings = baseCost * purchase.descuento;
            
            return {
                totalProducts: accumulator.totalProducts + purchase.cantidad,
                subtotal: accumulator.subtotal + baseCost,
                totalDiscount: accumulator.totalDiscount + savings
            };
        }, { totalProducts: 0, subtotal: 0, totalDiscount: 0 });

        const mostExpensiveProduct = getMostExpensiveProduct(client.compras);
        const totalFinal = totals.subtotal - totals.totalDiscount;

        return {
            cliente: client.nombre,
            totalProductos: totals.totalProducts,
            subtotal: Number(totals.subtotal.toFixed(2)),
            totalAhorrado: Number(totals.totalDiscount.toFixed(2)),
            totalFinal: Number(totalFinal.toFixed(2)),
            productoMasCaro: mostExpensiveProduct
        };
    });
};

const processedData = generateClientReport(clientsData);
const reportJSON = JSON.stringify(processedData, null, 2);

console.log(reportJSON);