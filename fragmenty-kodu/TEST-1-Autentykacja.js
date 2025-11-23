// TEST 1: Autentykacja użytkownika (F1-F2)
// Testowanie rejestracji i logowania

describe('Test 1: Autentykacja użytkownika', () => {
  
  // Test F1: Rejestracja nowego użytkownika
  test('Powinien pomyślnie zarejestrować nowego użytkownika', async () => {
    // Dane wejściowe
    const userData = {
      email: 'jan.kowalski@example.com',
      password: 'SecurePass123',
      firstName: 'Jan',
      lastName: 'Kowalski'
    };

    // Wywołanie funkcji
    const result = await authService.register(
      userData.email,
      userData.password,
      userData.firstName,
      userData.lastName
    );

    // Asercje - sprawdzenie wyników
    expect(result.user).toBeDefined();
    expect(result.token).toBeDefined();
    expect(result.user.email).toBe('jan.kowalski@example.com');
    expect(result.user.firstName).toBe('Jan');
    expect(result.user.lastName).toBe('Kowalski');
    expect(result.user.password).toBeUndefined(); // Hasło nie powinno być zwracane
  });

  // Test F1: Walidacja - użytkownik już istnieje
  test('Powinien zwrócić błąd gdy email już istnieje', async () => {
    // Próba rejestracji z istniejącym emailem
    await expect(
      authService.register('admin@samsung.com', 'password', 'Test', 'User')
    ).rejects.toThrow('Użytkownik już istnieje');
  });

  // Test F2: Logowanie użytkownika
  test('Powinien pomyślnie zalogować użytkownika', async () => {
    // Dane wejściowe
    const credentials = {
      email: 'admin@samsung.com',
      password: 'admin123'
    };

    // Wywołanie funkcji
    const result = await authService.login(credentials.email, credentials.password);

    // Asercje
    expect(result.user).toBeDefined();
    expect(result.token).toBeDefined();
    expect(result.user.email).toBe('admin@samsung.com');
    expect(result.user.role).toBe('admin');
    expect(result.user.password).toBeUndefined();
  });

  // Test F2: Walidacja - nieprawidłowe hasło
  test('Powinien zwrócić błąd przy nieprawidłowym haśle', async () => {
    await expect(
      authService.login('admin@samsung.com', 'wrongpassword')
    ).rejects.toThrow('Nieprawidłowy email lub hasło');
  });
});

/*
WYNIKI TESTU 1:
- Test rejestracji nowego użytkownika: ✅ ZALICZONY
- Test walidacji istniejącego emaila: ✅ ZALICZONY
- Test logowania użytkownika: ✅ ZALICZONY
- Test walidacji hasła: ✅ ZALICZONY

POKRYCIE: F1 (Rejestracja), F2 (Logowanie)
*/
