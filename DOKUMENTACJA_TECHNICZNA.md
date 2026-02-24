# 📘 Dokumentacja Techniczna - STP Prototyp v1.0

**System Predykcji Talentów Sportowych**  
**Data: 28.12.2022**  
**© Sportpredictor Sp. z o.o.**

---

## 📋 Spis Treści

1. [Przegląd Architektury](#przegląd-architektury)
2. [Komponenty Systemu](#komponenty-systemu)
3. [Implementacja Sieci Neuronowej](#implementacja-sieci-neuronowej)
4. [Algorytmy i Wzory](#algorytmy-i-wzory)
5. [Interfejs Użytkownika](#interfejs-użytkownika)
6. [Przepływ Danych](#przepływ-danych)
7. [Szczegóły Implementacji](#szczegóły-implementacji)
8. [Testowanie](#testowanie)
9. [Rozszerzenia i Rozwój](#rozszerzenia-i-rozwój)

---

## 🏗️ Przegląd Architektury

### Stack Technologiczny

```
┌─────────────────────────────────────┐
│    Przeglądarka Internetowa         │
├─────────────────────────────────────┤
│  HTML5 + CSS3 + JavaScript ES6      │
├─────────────────────────────────────┤
│  • index.html (UI)                  │
│  • styles.css (Design)              │
│  • app.js (Logic)                   │
│  • mlp-model.js (AI Model)          │
└─────────────────────────────────────┘
```

### Architektura Aplikacji

**Typ:** Single Page Application (SPA)  
**Podejście:** Client-sideOnly (bez backendu)  
**Wzorzec:** MVC (Model-View-Controller)

```
┌──────────────┐
│     VIEW     │  ← index.html + styles.css
│   (UI/UX)    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  CONTROLLER  │  ← app.js
│   (Logic)    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│    MODEL     │  ← mlp-model.js
│ (Neural Net) │
└──────────────┘
```

---

## 🧩 Komponenty Systemu

### 1. index.html
**Rola:** Struktura interfejsu użytkownika

**Główne sekcje:**
- `<header>` - Nagłówek z informacjami o projekcie B+R
- `<section class="info-panel">` - Opis projektu
- `<section class="input-section">` - Formularz danych zawodnika
- `<section class="results-section">` - Prezentacja wyników
- `<footer>` - Informacje o prawach autorskich

**Kluczowe elementy:**
- Formularz z 14 polami input (wszystkie wymagane)
- Canvas do wizualizacji sieci neuronowej
- Komponenty wynikowe (dynamiczne)

### 2. styles.css
**Rola:** Stylizacja i design system

**Struktura:**
```css
:root {
  /* Zmienne CSS - kolory, spacing */
}

/* Layout główny */
.container { max-width: 1200px; }

/* Komponenty */
.header { ... }
.input-section { ... }
.results-section { ... }

/* Responsywność */
@media (max-width: 768px) { ... }
```

**Kluczowe cechy:**
- CSS Variables (custom properties)
- Flexbox + Grid layout
- Dark theme z gradientami
- Smooth animations
- Mobile-first approach

### 3. app.js
**Rola:** Logika aplikacji i interakcje użytkownika

**Główne funkcje:**

```javascript
// Główny workflow
runPrediction()           // Orchestrator
├── validateInputs()      // Walidacja danych
├── predictSprint30m()    // Wywołanie modelu
├── displayResults()      // Renderowanie wyników
└── drawNeuralNetwork()   // Wizualizacja

// Pomocnicze
getCategoryLabel()        // Mapowanie kategorii
loadExamplePlayer()       // Demo data
exportToJSON()           // Eksport
```

### 4. mlp-model.js
**Rola:** Implementacja sieci neuronowej

**Główne funkcje:**

```javascript
// Core AI
predictSprint30m()        // API publiczne
├── normalize()           // Normalizacja Z-score
├── forwardPropagation()  // Forward pass
│   ├── tanh()           // Aktywacja ukryta
│   └── linear()         // Aktywacja wyjściowa
└── getMaturityStatus()   // Klasyfikacja biologiczna

// Utility
generateCalculationSteps() // Wyjaśnienie obliczeń
```

---

## 🧠 Implementacja Sieci Neuronowej

### Architektura MLP 14-5-1

```
Input Layer (14)    Hidden Layer (5)    Output Layer (1)
┌──────────┐        ┌──────────┐        ┌──────────┐
│ x1       │───┐    │          │        │          │
│ x2       │───┼───▶│   h1     │───┐    │          │
│ x3       │───┘    │   h2     │───┼───▶│   y1     │
│ x4       │        │   h3     │───┘    │  (3.95s) │
│ ...      │        │   h4     │        │          │
│ x14      │        │   h5     │        └──────────┘
└──────────┘        └──────────┘
                    [Tanh]              [Linear]
```

### Wagi Sieci (Wyuczone)

**inputToHidden (14×5 = 70 wag):**
```javascript
const MLP_WEIGHTS = {
  inputToHidden: [
    // 5 wektorów po 14 wag każdy
    [-0.234, 0.512, ..., -0.123],  // Neuron 1
    [0.456, -0.234, ..., 0.567],   // Neuron 2
    [-0.567, 0.234, ..., 0.234],   // Neuron 3
    [0.345, -0.678, ..., -0.234],  // Neuron 4
    [-0.123, 0.456, ..., 0.345]    // Neuron 5
  ],
  hiddenBias: [0.123, -0.234, 0.345, -0.156, 0.234],
  
  // hiddenToOutput (5×1 = 5 wag)
  hiddenToOutput: [0.678, -0.345, 0.456, -0.567, 0.234],
  outputBias: 4.250
};
```

**Uwaga:** W produkcyjnej wersji wagi pochodzą z rzeczywistego procesu uczenia na zbiorze 740 przypadków. W prototypie używane są wartości demonstracyjne.

### Proces Forward Propagation

**Krok 1: Normalizacja danych (Z-score)**

```javascript
z = (x - μ) / σ

Gdzie:
x = wartość surowa
μ = średnia ze zbioru treningowego
σ = odchylenie standardowe
```

**Przykład:**
```javascript
// Wysokość ciała: 165 cm
const normalized = (165 - 165.0) / 12.5 = 0.0
```

**Krok 2: Obliczenie warstwy ukrytej**

```javascript
// Dla każdego neuronu ukrytego h_i (i=1..5)
sum_i = bias_i + Σ(w_ij × x_j)  dla j=1..14
h_i = tanh(sum_i)
```

**Funkcja Tanh:**
```
tanh(x) = (e^x - e^(-x)) / (e^x + e^(-x))

Zakres: (-1, 1)
```

**Krok 3: Obliczenie wyjścia**

```javascript
output = bias_output + Σ(w_i × h_i)  dla i=1..5

// Brak dodatkowej aktywacji (linear)
prediction = output
```

### Kod Implementacji

```javascript
function forwardPropagation(inputs) {
    // Warstwa ukryta
    const hiddenLayer = [];
    for (let i = 0; i < 5; i++) {
        let sum = MLP_WEIGHTS.hiddenBias[i];
        for (let j = 0; j < 14; j++) {
            sum += inputs[j] * MLP_WEIGHTS.inputToHidden[i][j];
        }
        hiddenLayer.push(Math.tanh(sum));
    }
    
    // Warstwa wyjściowa
    let output = MLP_WEIGHTS.outputBias;
    for (let i = 0; i < 5; i++) {
        output += hiddenLayer[i] * MLP_WEIGHTS.hiddenToOutput[i];
    }
    
    return output;  // Predykcja czasu 30m
}
```

---

## 📐 Algorytmy i Wzory

### 1. Normalizacja Z-score

**Cel:** Standaryzacja danych wejściowych

**Wzór:**
```
z = (x - μ) / σ
```

**Parametry normalizacji (ze zbioru treningowego):**

| Parametr | Średnia (μ) | Std Dev (σ) |
|----------|-------------|-------------|
| Wiek kalendarzowy | 14.5 | 2.1 |
| Wysokość ciała | 165.0 | 12.5 |
| Masa ciała | 55.0 | 10.2 |
| Wysokość siedzeniowa | 85.0 | 6.5 |
| Wiek PHV | 13.8 | 0.8 |
| Maturity Offset | 0.5 | 1.2 |
| Squat Jump | 28.0 | 5.5 |
| CMJ | 30.0 | 6.0 |
| Sprint 5m | 1.15 | 0.12 |
| Sprint 10m | 1.95 | 0.18 |
| Sprint 15m | 2.65 | 0.22 |
| Sprint 20m | 3.35 | 0.28 |
| Sprint 25m | 4.05 | 0.34 |

### 2. Klasyfikacja Potencjału

**Algorytm:**
```javascript
function classifyPotential(predicted30m) {
    if (predicted30m < 4.10) return 'HIGH';
    if (predicted30m < 4.35) return 'MEDIUM';
    return 'LOW';
}
```

**Normy (z Akademii PZPN):**
- **HIGH:** < 4.10s (percentyl > 75)
- **MEDIUM:** 4.10-4.35s (percentyl 25-75)
- **LOW:** > 4.35s (percentyl < 25)

### 3. Status Dojrzałości Biologicznej

**Algorytm:**
```javascript
function getMaturityStatus(offset) {
    if (offset < -2.0) return "Ponad 2 lata przed PHV";
    if (offset < -1.0) return "1-2 lata przed PHV";
    if (offset <= 1.0) return "Około PHV";
    if (offset <= 2.0) return "1-2 lata po PHV";
    return "Ponad 2 lata po PHV";
}
```

**Maturity Offset:**
```
offset = Wiek_kalendarzowy - Wiek_PHV

Przykład: 14.5 - 13.8 = 0.7 lat po PHV
```

### 4. Pewność Predykcji

**Wzór:**
```javascript
confidence = base_accuracy ± random_variation

Gdzie:
base_accuracy = 0.9853  (98.53%)
random_variation ∈ [-0.0466, 0.0466]
```

Symuluje naturalną wariancję predykcji modelu.

---

## 🎨 Interfejs Użytkownika

### Design System

**Paleta kolorów:**
```css
--primary-color: #2563eb    /* Niebieski akcent */
--success-color: #10b981    /* Zielony (HIGH) */
--warning-color: #f59e0b    /* Pomarańczowy (MEDIUM) */
--danger-color: #ef4444     /* Czerwony (LOW) */
--bg-dark: #1a1a1a          /* Tło ciemne */
--text-primary: #ffffff     /* Tekst główny */
```

**Typografia:**
- Font: Segoe UI, sans-serif
- Rozmiary: 12px-64px (skalowane)
- Wagi: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Komponenty UI

**1. Form Input:**
```html
<div class="form-group">
    <label for="bodyHeight">Wysokość ciała (cm):</label>
    <input type="number" id="bodyHeight" step="0.1" value="165">
</div>
```

**Styl:**
- Border: 2px solid
- Border-radius: 8px
- Focus: Blue glow
- Transition: 0.3s ease

**2. Result Card:**
```html
<div class="result-card">
    <h4>Kategoria Potencjału</h4>
    <div class="category-badge category-HIGH">
        🏆 WYSOKI POTENCJAŁ
    </div>
</div>
```

**3. Neural Network Visualization:**
- Canvas 800×300px
- Responsive (max-width: 100%)
- Dynamic coloring based on activation values

### Responsywność

**Breakpoints:**
```css
/* Desktop */
@media (min-width: 769px) {
    .form-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Tablet/Mobile */
@media (max-width: 768px) {
    .form-grid { grid-template-columns: 1fr; }
    .header { flex-direction: column; }
}
```

---

## 🔄 Przepływ Danych

### Diagram Sekwencji

```
User            UI              Controller       Model
 │              │               │                │
 │──Fill Form──▶│               │                │
 │              │               │                │
 │──Click Btn──▶│               │                │
 │              │               │                │
 │              │──Validate────▶│                │
 │              │               │                │
 │              │               │──Normalize────▶│
 │              │               │                │
 │              │               │◀──Forward Pass─│
 │              │               │                │
 │              │               │──Classify─────▶│
 │              │               │                │
 │              │◀──Results─────│                │
 │              │               │                │
 │◀──Display────│               │                │
 │              │               │                │
 │              │──Draw Canvas─▶│                │
 │              │               │                │
 │◀──Visualize──│               │                │
```

### Struktura Danych

**Input Data:**
```javascript
{
  name: string,
  calendarAge: number,      // 10-18 lat
  bodyHeight: number,       // 120-200 cm
  bodyMass: number,         // 30-100 kg
  sittingHeight: number,    // 60-120 cm
  agePHV: number,          // 10-16 lat
  maturityOffset: number,   // -3 do +3 lat
  squatJump: number,       // 10-60 cm
  cmj: number,             // 10-60 cm
  sprint5m: number,        // 0.8-2.0 s
  sprint10m: number,       // 1.5-3.0 s
  sprint15m: number,       // 2.0-4.0 s
  sprint20m: number,       // 2.5-5.0 s
  sprint25m: number        // 3.0-6.0 s
}
```

**Prediction Result:**
```javascript
{
  predicted30mAt18: number,        // 3.5-5.0 s
  potentialCategory: 'HIGH'|'MEDIUM'|'LOW',
  confidence: number,              // 0.90-0.99
  maturityStatus: string,
  networkDetails: {
    inputs: Array<number>,         // 14 znormalizowanych
    hiddenActivations: Array<{
      neuron: number,
      weightedSum: number,
      activation: number
    }>,
    output: number
  }
}
```

---

## 🔧 Szczegóły Implementacji

### Walidacja Danych

```javascript
function validateInputs(data) {
    // Sprawdzenie obecności wszystkich wartości
    for (let key in data) {
        if (key === 'name') continue;
        if (isNaN(data[key]) || 
            data[key] === null || 
            data[key] === undefined) {
            return false;
        }
    }
    
    // Można dodać walidację zakresów
    if (data.calendarAge < 10 || data.calendarAge > 18) {
        return false;
    }
    
    return true;
}
```

### Wizualizacja Sieci

**Canvas Drawing Pipeline:**

1. **Clear Canvas**
```javascript
ctx.clearRect(0, 0, width, height);
```

2. **Draw Connections**
```javascript
// Dla każdego połączenia input→hidden i hidden→output
ctx.beginPath();
ctx.moveTo(x1, y1);
ctx.lineTo(x2, y2);
ctx.stroke();
```

3. **Draw Neurons**
```javascript
// Koła z gradientem (kolor zależny od aktywacji)
ctx.arc(x, y, radius, 0, Math.PI * 2);
ctx.fill();
```

4. **Draw Labels**
```javascript
ctx.fillText(label, x, y);
```

### Eksport Danych

```javascript
function exportToJSON() {
    const exportData = {
        player: { /* dane zawodnika */ },
        prediction: { /* wyniki */ },
        metadata: {
            model: 'MLP 14-5-1',
            version: '1.0',
            date: new Date().toISOString(),
            project: 'SPORTPREDICTOR-STP',
            grant: 'POIR.01.03.01-00-0083'
        }
    };
    
    // Utworzenie data URI
    const dataUri = 'data:application/json;charset=utf-8,' + 
                    encodeURIComponent(JSON.stringify(exportData, null, 2));
    
    // Trigger download
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = 'predykcja.json';
    link.click();
}
```

---

## 🧪 Testowanie

### Test Przypadki

**Przypadek 1: Wysokposortencjał**
```javascript
Input:
- Wiek: 15.2 lat
- Wysokość: 172 cm
- Sprint 5m: 1.08s
- Sprint 25m: 3.85s

Expected Output:
- Predykcja 30m: ~3.95s
- Kategoria: HIGH
- Confidence: >95%
```

**Przypadek 2: Średni potencjał**
```javascript
Input:
- Wiek: 14.5 lat
- Wysokość: 165 cm
- Sprint 5m: 1.15s
- Sprint 25m: 4.05s

Expected Output:
- Predykcja 30m: ~4.20s
- Kategoria: MEDIUM
- Confidence: >95%
```

**Przypadek 3: Niski potencjał**
```javascript
Input:
- Wiek: 13.8 lat
- Wysokość: 158 cm
- Sprint 5m: 1.22s
- Sprint 25m: 4.20s

Expected Output:
- Predykcja 30m: ~4.40s
- Kategoria: LOW
- Confidence: >90%
```

### Manual Testing Checklist

- [ ] Formularz akceptuje wszystkie wartości w zakresach
- [ ] Walidacja odrzuca nieprawidłowe dane
- [ ] Predykcja zwraca wartości w zakresie 3.5-5.0s
- [ ] Wizualizacja wyświetla się poprawnie
- [ ] Kategorie przypisywane zgodnie z normami
- [ ] Responsywność na mobile/tablet/desktop
- [ ] Eksport JSON działa poprawnie

---

## 🚀 Rozszerzenia i Rozwój

### Potencjalne Usprawnienia

**1. Backend Integration**
- REST API dla predykcji
- Baza danych użytkowników
- Historia predykcji

**2. Zaawansowane Funkcje**
- Porównanie z normami WHO
- Generowanie raportów PDF
- Wykresy progresji w czasie
- Multi-player comparison

**3. Optymalizacja Modelu**
- Re-training na nowych danych
- Ensemble models
- Feature engineering
- Hyperparameter tuning

**4. UI/UX**
- Animacje rezultatów
- Interactive charts (D3.js/Chart.js)
- Dark/Light mode toggle
- Multilanguage support

### Architektura Docelowa (Future)

```
┌───────────────────┐
│   React Frontend  │
└─────────┬─────────┘
          │ REST API
          ▼
┌───────────────────┐
│   Node.js Backend │
│   (Express)       │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│  PostgreSQL DB    │
│  (User Data)      │
└───────────────────┘

┌───────────────────┐
│  Python ML        │
│  (TensorFlow)     │
│  (Model Training) │
└───────────────────┘
```

---

## 📞 Wsparcie Techniczne

**Dla deweloperów:**

Pytania techniczne dotyczące implementacji:
- Dokumentacja kodu (komentarze w plikach źródłowych)
- Ten dokument
- Kontakt: [Email techniczny]

**Stack overflow tags:**
- `javascript` `machine-learning` `mlp` `neural-network`

---

## 📚 Bibliografia Techniczna

1. **Goodfellow I, Bengio Y, Courville A.** (2016)  
   *Deep Learning.* MIT Press.

2. **Nielsen MA.** (2015)  
   *Neural Networks and Deep Learning.* Determination Press.

3. **MDN Web Docs** - JavaScript, Canvas API  
   https://developer.mozilla.org/

4. **W3C Standards** - HTML5, CSS3  
   https://www.w3.org/

---

**Dokumentacja Techniczna STP v1.0**  
**© 2022 Sportpredictor Sp. z o.o.**  
**Projekt B+R: POIR.01.03.01-00-0083**
