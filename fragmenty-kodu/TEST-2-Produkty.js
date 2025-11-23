// TEST 2: Zarządzanie produktami (F3-F5)
// Testowanie katalogu, wyszukiwania i filtrowania

describe('Test 2: Zarządzanie produktami', () => {
  
  // Test F3: Przeglądanie katalogu produktów
  test('Powinien zwrócić wszystkie produkty z katalogu', () => {
    // Wywołanie funkcji
    const products = productService.getAllProducts();

    // Asercje
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
    
    // Sprawdzenie struktury produktu
    const firstProduct = products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('category');
    expect(firstProduct).toHaveProperty('stock');
    expect(firstProduct).toHaveProperty('sku');
  });

  // Test F4: Wyszukiwanie produktów
  test('Powinien znaleźć produkty zawierające "Galaxy" w nazwie', () => {
    // Dane wejściowe
    const searchQuery = 'Galaxy';

    // Wywołanie funkcji
    const results = productService.searchProducts(searchQuery);

    // Asercje
    expect(results.length).toBeGreaterThan(0);
    results.forEach(product => {
      const nameMatch = product.name.toLowerCase().includes('galaxy');
      const modelMatch = product.model.toLowerCase().includes('galaxy');
      expect(nameMatch || modelMatch).toBe(true);
    });
  });

  // Test F4: Wyszukiwanie - brak wyników
  test('Powinien zwrócić pustą tablicę gdy produkt nie istnieje', () => {
    const results = productService.searchProducts('NieistniejącyProdukt999');
    expect(results).toEqual([]);
  });

  // Test F5: Filtrowanie po kategorii
  test('Powinien zwrócić tylko smartfony', () => {
    // Dane wejściowe
    const filters = { category: 'smartphone' };

    // Wywołanie funkcji
    const results = productService.filterProducts(filters);

    // Asercje
    expect(results.length).toBeGreaterThan(0);
    results.forEach(product => {
      expect(product.category).toBe('smartphone');
    });
  });

  // Test F5: Filtrowanie po zakresie cen
  test('Powinien zwrócić produkty w zakresie 1000-5000 PLN', () => {
    // Dane wejściowe
    const filters = { 
      minPrice: 1000, 
      maxPrice: 5000 
    };

    // Wywołanie funkcji
    const results = productService.filterProducts(filters);

    // Asercje
    results.forEach(product => {
      expect(product.price).toBeGreaterThanOrEqual(1000);
      expect(product.price).toBeLessThanOrEqual(5000);
    });
  });

  // Test F5: Filtrowanie po dostępności
  test('Powinien zwrócić tylko produkty dostępne w magazynie', () => {
    // Dane wejściowe
    const filters = { inStock: 'true' };

    // Wywołanie funkcji
    const results = productService.filterProducts(filters);

    // Asercje
    results.forEach(product => {
      expect(product.stock).toBeGreaterThan(0);
    });
  });
});

/*
WYNIKI TESTU 2:
- Test przeglądania katalogu: ✅ ZALICZONY
- Test wyszukiwania produktów: ✅ ZALICZONY
- Test wyszukiwania bez wyników: ✅ ZALICZONY
- Test filtrowania po kategorii: ✅ ZALICZONY
- Test filtrowania po cenie: ✅ ZALICZONY
- Test filtrowania po dostępności: ✅ ZALICZONY

POKRYCIE: F3 (Katalog), F4 (Wyszukiwanie), F5 (Filtrowanie)
*/
