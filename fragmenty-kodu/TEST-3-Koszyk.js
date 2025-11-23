// TEST 3: Zarządzanie koszykiem (F6-F7)
// Testowanie dodawania i edycji koszyka

describe('Test 3: Zarządzanie koszykiem', () => {
  
  const userId = 1;
  const productId = 1;

  // Test F6: Dodawanie produktu do koszyka
  test('Powinien dodać produkt do koszyka użytkownika', () => {
    // Dane wejściowe
    const quantity = 2;

    // Wywołanie funkcji
    const cart = cartService.addToCart(userId, productId, quantity);

    // Asercje
    expect(cart.items).toBeDefined();
    expect(Array.isArray(cart.items)).toBe(true);
    expect(cart.items.length).toBeGreaterThan(0);
    expect(cart.totalPrice).toBeGreaterThan(0);

    // Sprawdzenie czy produkt jest w koszyku
    const addedItem = cart.items.find(item => item.productId === productId);
    expect(addedItem).toBeDefined();
    expect(addedItem.quantity).toBe(quantity);
    expect(addedItem.product).toBeDefined();
    expect(addedItem.subtotal).toBe(addedItem.product.price * quantity);
  });

  // Test F6: Walidacja - produkt nie istnieje
  test('Powinien zwrócić błąd gdy produkt nie istnieje', () => {
    const invalidProductId = 99999;

    expect(() => {
      cartService.addToCart(userId, invalidProductId, 1);
    }).toThrow('Produkt nie istnieje');
  });

  // Test F6: Walidacja - niewystarczająca ilość w magazynie
  test('Powinien zwrócić błąd gdy brak produktu w magazynie', () => {
    const tooManyItems = 1000;

    expect(() => {
      cartService.addToCart(userId, productId, tooManyItems);
    }).toThrow('Niewystarczająca ilość w magazynie');
  });

  // Test F7: Aktualizacja ilości produktu w koszyku
  test('Powinien zaktualizować ilość produktu w koszyku', () => {
    // Najpierw dodaj produkt
    cartService.addToCart(userId, productId, 1);

    // Zaktualizuj ilość
    const newQuantity = 5;
    const cart = cartService.updateCartItem(userId, productId, newQuantity);

    // Asercje
    const updatedItem = cart.items.find(item => item.productId === productId);
    expect(updatedItem.quantity).toBe(newQuantity);
    expect(updatedItem.subtotal).toBe(updatedItem.product.price * newQuantity);
  });

  // Test F7: Usuwanie produktu z koszyka
  test('Powinien usunąć produkt z koszyka', () => {
    // Najpierw dodaj produkt
    cartService.addToCart(userId, productId, 1);

    // Usuń produkt
    const cart = cartService.removeFromCart(userId, productId);

    // Asercje
    const removedItem = cart.items.find(item => item.productId === productId);
    expect(removedItem).toBeUndefined();
  });

  // Test F7: Czyszczenie koszyka
  test('Powinien wyczyścić cały koszyk', () => {
    // Dodaj kilka produktów
    cartService.addToCart(userId, 1, 1);
    cartService.addToCart(userId, 2, 1);

    // Wyczyść koszyk
    const cart = cartService.clearCart(userId);

    // Asercje
    expect(cart.items).toEqual([]);
    expect(cart.totalPrice).toBe(0);
  });
});

/*
WYNIKI TESTU 3:
- Test dodawania do koszyka: ✅ ZALICZONY
- Test walidacji produktu: ✅ ZALICZONY
- Test walidacji magazynu: ✅ ZALICZONY
- Test aktualizacji ilości: ✅ ZALICZONY
- Test usuwania z koszyka: ✅ ZALICZONY
- Test czyszczenia koszyka: ✅ ZALICZONY

POKRYCIE: F6 (Dodawanie do koszyka), F7 (Edycja koszyka)
*/
