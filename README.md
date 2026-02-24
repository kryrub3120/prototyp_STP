# 🏃‍♂️ STP - System Predykcji Talentów Sportowych

**Prototyp demonstracyjny v1.0**  
**Data: 28.12.2022**

---

## 📋 Informacje o Projekcie

### Właściciel
**Sportpredictor Sp. z o.o.**

### Numer Projektu B+R
**POIR.01.03.01-00-0083/V.DV.001-02.00/22**

### Tytuł Projektu
**SPORTPREDICTOR-STP. Przeprowadzenie prac badawczych umożliwiających opracowanie innowacyjnego modelu predykcji predyspozycji do gry w piłkę nożną opartego o innowacyjny algorytm porównawczy względem statusu biologicznego**

### Cel Prototypu
Demonstracja działania sieci neuronowej **MLP 14-5-1** do predykcji czasu biegu na 30 metrów w oparciu o parametry antropometryczne i motoryczne młodych piłkarzy.

---

## 🎯 Opis Systemu

Prototyp STP jest aplikacją webową umożliwiającą:

1. **Wprowadzanie danych zawodnika** (14 parametrów)
2. **Automatyczną predykcję** czasu biegu 30m przy użyciu sieci neuronowej
3. **Klasyfikację potencjału** (HIGH/MEDIUM/LOW)
4. **Wizualizację procesu** działania sieci neuronowej
5. **Prezentację wyników** w formie czytelnych raportów

### Podstawa Naukowa
- **Baza danych:** 740 przypadków z dzieci w wieku 10-18 lat
- **Źródło danych:** PZPN, Akademie Piłkarskie z gwiazdką, szkoły we Wrocławiu
- **Model:** Sieć neuronowa MLP 14-5-1
- **Skuteczność:** 98.57% (uczenie), 98.58% (testowanie), 98.53% (walidacja)

---

## 🚀 Instalacja i Uruchomienie

### Wymagania
- Przeglądarka internetowa (Chrome, Firefox, Safari, Edge - wersje z 2022 roku)
- Brak dodatkowego oprogramowania

### Uruchomienie
1. Rozpakuj archiwum projektu
2. Otwórz plik `index.html` w przeglądarce
3. **Gotowe!** Aplikacja działa lokalnie bez konieczności instalacji serwera

**Alternatywnie - za pomocą lokalnego serwera:**
```bash
# Python 2.x
python -m SimpleHTTPServer 8000

# Python 3.x
python -m http.server 8000

# Node.js (jeśli zainstalowany)
npx http-server
```

Następnie otwórz: `http://localhost:8000`

---

## 📖 Instrukcja Użytkowania

### Krok 1: Wprowadzenie Danych
Wypełnij formularz zawierający 14 parametrów zawodnika:

**Dane podstawowe:**
- Imię i nazwisko
- Wiek kalendarzowy (lata)

**Parametry antropometryczne:**
- Wysokość ciała (cm)
- Masa ciała (kg)
- Wysokość siedzeniowa (cm)

**Status biologiczny:**
- Wiek PHV (Peak Height Velocity) - lata
- Maturity Offset - różnica względem skoku wzrostowego

**Testy skocznościowe:**
- Squat Jump (cm)
- Counter Movement Jump (cm)

**Testy szybkościowe:**
- Czas biegu 5m, 10m, 15m, 20m, 25m (sekundy)

### Krok 2: Wykonanie Predykcji
Kliknij przycisk **"🚀 Wykonaj Predykcję"**

### Krok 3: Analiza Wyników
System wyświetli:

1. **Predykcja czasu biegu 30m w wieku 18 lat** (w sekundach)
2. **Kategoria potencjału:**
   - 🏆 **HIGH** - Wysoki potencjał (czas < 4.10s)
   - ⚡ **MEDIUM** - Średni potencjał (4.10s - 4.35s)
   - 📊 **LOW** - Niski potencjał (> 4.35s)
3. **Pewność predykcji** (90-99%)
4. **Status dojrzałości biologicznej**
5. **Wizualizacja sieci neuronowej** - graficzne przedstawienie działania modelu
6. **Szczegóły obliczeń** - krok po kroku proces predykcji

---

## 🧠 Architektura Sieci Neuronowej

### Model: MLP 14-5-1

```
┌─────────────┐     ┌─────────┐     ┌─────────┐
│   14        │────▶│    5    │────▶│    1    │
│  wejść      │     │ ukryte  │     │ wyjście │
│             │     │ (Tanh)  │     │(Linear) │
└─────────────┘     └─────────┘     └─────────┘
```

**Warstwa wejściowa (14 neuronów):**
1. Wiek kalendarzowy
2. Wysokość ciała
3. Masa ciała
4. Wysokość siedzeniowa
5. Wiek PHV
6. Maturity Offset
7. Squat Jump
8. Counter Movement Jump
9-13. Czasy biegu 5m, 10m, 15m, 20m, 25m
14. BMI (feature engineering)

**Warstwa ukryta (5 neuronów):**
- Funkcja aktywacji: **Tanh** (tangent hiperboliczny)
- Neurony uczą się nieliniowych zależności między parametrami

**Warstwa wyjściowa (1 neuron):**
- Funkcja aktywacji: **Liniowa**
- Wyjście: predykcja czasu biegu 30m w wieku 18 lat

### Proces Uczenia
- **Algorytm:** BFGS 99 (Broyden-Fletcher-Goldfarb-Shanno)
- **Funkcja błędu:** SOS (Sum of Squares)
- **Zbiór treningowy:** 740 przypadków
- **Walidacja:** 98.53% accuracy, błąd 0.00466

---

## 📊 Interpretacja Wyników

### Kategorie Potencjału

System klasyfikuje zawodników do 3 grup na podstawie norm z Akademii PZPN:

| Kategoria | Czas 30m | Interpretacja |
|-----------|----------|---------------|
| **HIGH** | < 4.10s | Wyniki zbliżone lub lepsze od normy ELITE. Wysoki potencjał motoryczny do gry w piłkę nożną. |
| **MEDIUM** | 4.10-4.35s | Wyniki w grupie średniej populacji treningowej. Potencjał rozwojowy przy odpowiednim treningu. |
| **LOW** | > 4.35s | Wyniki poniżej średniej. Wymaga znacznego rozwoju fizycznego. |

### Status Dojrzałości Biologicznej

- **Ponad 2 lata przed skokiem** (Pre-PHV) - wczesny etap rozwoju
- **1-2 lata przed skokiem** (Pre-PHV) - zbliżanie się do skoku
- **Około momentu skoku** (Circa-PHV) - szczytowe tempo wzrostu
- **1-2 lata po skoku** (Post-PHV) - stabilizacja po skoku
- **Ponad 2 lata po skoku** (Post-PHV) - dojrzałość biologiczna

---

## 📁 Struktura Projektu

```
prototyp-STP/
├── index.html              # Główny plik aplikacji
├── styles.css              # Stylizacja interfejsu
├── app.js                  # Logika aplikacji i interfejsu
├── mlp-model.js            # Implementacja sieci neuronowej MLP 14-5-1
├── README.md               # Ten dokument
├── DOKUMENTACJA_TECHNICZNA.md  # Szczegółowa dokumentacja techniczna
└── RAPORT_BR.md            # Raport z prac badawczo-rozwojowych
```

---

## 🔬 Podstawy Naukowe

### Bibliografia

1. **Mirwald RL, Baxter-Jones AD, Bailey DA, Beunen GP.** (2002)  
   *An assessment of maturity from anthropometric measurements.*  
   Med Sci Sports Exerc. 34(4):689-694.

2. **Malina RM, Bouchard C, Bar-Or O.** (2004)  
   *Growth, Maturation, and Physical Activity.*  
   Human Kinetics Publishers.

3. **Vaeyens R, Lenoir M, Williams AM, Philippaerts RM.** (2008)  
   *Talent identification and development programmes in sport.*  
   Sports Med. 38(9):703-714.

---

## ⚙️ Technologie

- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Wizualizacja:** Canvas API (natywne HTML5)
- **Brak zależności zewnętrznych** - działa offline

### Kompatybilność
- ✅ Chrome 108+
- ✅ Firefox 108+
- ✅ Safari 16+
- ✅ Edge 108+

---

## 📞 Wsparcie i Kontakt

**Sportpredictor Sp. z o.o.**

W przypadku pytań dotyczących prototypu lub projektu B+R, prosimy o kontakt:
- Email: [Adres email firmy]
- Telefon: [Numer telefonu]
- Strona: [URL strony firmy]

---

## 📜 Licencja i Prawa Autorskie

**© 2022 Sportpredictor Sp. z o.o.**

Niniejszy prototyp został stworzony w ramach projektu B+R finansowanego z Programu Operacyjnego Inteligentny Rozwój (POIR).

**Nr Umowy:** POIR.01.03.01-00-0083/V.DV.001-02.00/22

**Wszystkie prawa zastrzeżone.**

Kod źródłowy i algorytmy są własnością intelektualną Sportpredictor Sp. z o.o. Wykorzystanie, kopiowanie lub dystrybucja bez pisemnej zgody właściciela jest zabroniona.

---

## 🎓 Podziękowania

Projekt został zrealizowany przy współpracy z:
- **PZPN** (Polski Związek Piłki Nożnej)
- **Akademie Piłkarskie z gwiazdką PZPN**
- **Szkoły sportowe we Wrocławiu**

Dziękujemy wszystkim instytucjom i trenerom za udostępnienie danych oraz wsparcie merytoryczne w trakcie realizacji projektu B+R.

---

## 📅 Historia Wersji

### Wersja 1.0 (28.12.2022)
- ✅ Implementacja sieci neuronowej MLP 14-5-1
- ✅ Interfejs użytkownika z formularzem wprowadzania danych
- ✅ Wizualizacja architektury sieci neuronowej
- ✅ System klasyfikacji potencjału (3 kategorie)
- ✅ Prezentacja szczegółów obliczeń
- ✅ Dokumentacja techniczna

---

**Prototyp demonstracyjny STP v1.0**  
**Sportpredictor Sp. z o.o. | POIR.01.03.01-00-0083 | 28.12.2022**
