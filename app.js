/**
 * STP - System Predykcji Talentów Sportowych
 * Główna logika aplikacji
 * Prototyp v1.0 - 28.12.2022
 * © Sportpredictor Sp. z o.o.
 */

/**
 * Główna funkcja uruchamiająca predykcję
 */
function runPrediction() {
    // Pobranie danych z formularza
    const playerData = {
        name: document.getElementById('playerName').value,
        calendarAge: parseFloat(document.getElementById('calendarAge').value),
        bodyHeight: parseFloat(document.getElementById('bodyHeight').value),
        bodyMass: parseFloat(document.getElementById('bodyMass').value),
        sittingHeight: parseFloat(document.getElementById('sittingHeight').value),
        agePHV: parseFloat(document.getElementById('agePHV').value),
        maturityOffset: parseFloat(document.getElementById('maturityOffset').value),
        squatJump: parseFloat(document.getElementById('squatJump').value),
        cmj: parseFloat(document.getElementById('cmj').value),
        sprint5m: parseFloat(document.getElementById('sprint5m').value),
        sprint10m: parseFloat(document.getElementById('sprint10m').value),
        sprint15m: parseFloat(document.getElementById('sprint15m').value),
        sprint20m: parseFloat(document.getElementById('sprint20m').value),
        sprint25m: parseFloat(document.getElementById('sprint25m').value)
    };

    // Walidacja danych
    if (!validateInputs(playerData)) {
        alert('Proszę wypełnić wszystkie pola formularza poprawnymi wartościami.');
        return;
    }

    // Wykonanie predykcji
    const result = predictSprint30m(playerData);

    // Wyświetlenie wyników
    displayResults(result, playerData);

    // Wizualizacja sieci neuronowej
    drawNeuralNetwork(result.networkDetails);

    // Przewinięcie do wyników
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Walidacja danych wejściowych
 */
function validateInputs(data) {
    for (let key in data) {
        if (key === 'name') continue; // Imię może być puste
        if (isNaN(data[key]) || data[key] === null || data[key] === undefined) {
            return false;
        }
    }
    return true;
}

/**
 * Wyświetlenie wyników predykcji
 */
function displayResults(result, playerData) {
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';

    // Główny wynik - czas biegu 30m
    document.getElementById('predictionValue').textContent = result.predicted30mAt18.toFixed(3);

    // Kategoria potencjału
    const categoryElement = document.getElementById('potentialCategory');
    categoryElement.textContent = getCategoryLabel(result.potentialCategory);
    categoryElement.className = `category-badge category-${result.potentialCategory}`;

    // Pewność predykcji
    document.getElementById('confidence').textContent = (result.confidence * 100).toFixed(1) + '%';

    // Status dojrzałości biologicznej
    document.getElementById('maturityStatus').textContent = result.maturityStatus;

    // Szczegóły obliczeń
    const calcSteps = generateCalculationSteps(result.networkDetails, playerData);
    document.getElementById('calculationSteps').innerHTML = calcSteps;
}

/**
 * Etykiety kategorii potencjału
 */
function getCategoryLabel(category) {
    const labels = {
        'HIGH': '🏆 WYSOKI POTENCJAŁ',
        'MEDIUM': '⚡ ŚREDNI POTENCJAŁ',
        'LOW': '📊 NISKI POTENCJAŁ'
    };
    return labels[category] || category;
}

/**
 * Rysowanie wizualizacji sieci neuronowej MLP 14-5-1
 */
function drawNeuralNetwork(networkDetails) {
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas.getContext('2d');
    
    // Czyszczenie canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Parametry wizualizacji
    const width = canvas.width;
    const height = canvas.height;
    const neuronRadius = 15;
    const layerSpacing = width / 4;
    
    // Pozycje warstw
    const layers = [
        { x: layerSpacing * 0.5, neurons: 14, label: 'Wejście (14)' },
        { x: layerSpacing * 2, neurons: 5, label: 'Ukryta (5)' },
        { x: layerSpacing * 3.5, neurons: 1, label: 'Wyjście (1)' }
    ];
    
    // Kolory
    const colors = {
        inputNeuron: '#60a5fa',
        hiddenNeuron: '#34d399',
        outputNeuron: '#f59e0b',
        connection: 'rgba(100, 116, 139, 0.2)',
        activeConnection: 'rgba(59, 130, 246, 0.4)',
        text: '#9ca3af'
    };
    
    // Rysowanie połączeń
    drawConnections(ctx, layers, neuronRadius, colors);
    
    // Rysowanie neuronów
    drawNeurons(ctx, layers, neuronRadius, colors, networkDetails);
    
    // Rysowanie etykiet warstw
    drawLayerLabels(ctx, layers, height, colors);
}

/**
 * Rysowanie połączeń między neuronami
 */
function drawConnections(ctx, layers, neuronRadius, colors) {
    // Połączenia: warstwa wejściowa -> ukryta
    for (let i = 0; i < layers[0].neurons; i++) {
        const y1 = getLayerNeuronY(i, layers[0].neurons, ctx.canvas.height);
        for (let j = 0; j < layers[1].neurons; j++) {
            const y2 = getLayerNeuronY(j, layers[1].neurons, ctx.canvas.height);
            drawConnection(ctx, layers[0].x, y1, layers[1].x, y2, colors.connection);
        }
    }
    
    // Połączenia: warstwa ukryta -> wyjściowa
    for (let i = 0; i < layers[1].neurons; i++) {
        const y1 = getLayerNeuronY(i, layers[1].neurons, ctx.canvas.height);
        const y2 = getLayerNeuronY(0, layers[2].neurons, ctx.canvas.height);
        drawConnection(ctx, layers[1].x, y1, layers[2].x, y2, colors.activeConnection);
    }
}

/**
 * Rysowanie pojedynczego połączenia
 */
function drawConnection(ctx, x1, y1, x2, y2, color) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();
}

/**
 * Rysowanie neuronów
 */
function drawNeurons(ctx, layers, neuronRadius, colors, networkDetails) {
    // Warstwa wejściowa
    for (let i = 0; i < layers[0].neurons; i++) {
        const y = getLayerNeuronY(i, layers[0].neurons, ctx.canvas.height);
        drawNeuron(ctx, layers[0].x, y, neuronRadius, colors.inputNeuron, i + 1);
    }
    
    // Warstwa ukryta
    for (let i = 0; i < layers[1].neurons; i++) {
        const y = getLayerNeuronY(i, layers[1].neurons, ctx.canvas.height);
        const activation = networkDetails.hiddenActivations[i].activation;
        const intensity = Math.abs(activation);
        const alpha = 0.3 + (intensity * 0.7);
        const color = `rgba(52, 211, 153, ${alpha})`;
        drawNeuron(ctx, layers[1].x, y, neuronRadius, color, i + 1);
    }
    
    // Warstwa wyjściowa
    const y = getLayerNeuronY(0, layers[2].neurons, ctx.canvas.height);
    drawNeuron(ctx, layers[2].x, y, neuronRadius * 1.5, colors.outputNeuron, '');
}

/**
 * Rysowanie pojedynczego neuronu
 */
function drawNeuron(ctx, x, y, radius, color, label) {
    // Koło neuronu
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Etykieta (numer neuronu)
    if (label) {
        ctx.fillStyle = '#1a1a1a';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, y);
    }
}

/**
 * Obliczenie pozycji Y dla neuronu w warstwie
 */
function getLayerNeuronY(neuronIndex, totalNeurons, canvasHeight) {
    const spacing = canvasHeight / (totalNeurons + 1);
    return spacing * (neuronIndex + 1);
}

/**
 * Rysowanie etykiet warstw
 */
function drawLayerLabels(ctx, layers, height, colors) {
    ctx.fillStyle = colors.text;
    ctx.font = 'bold 12px Arial';
    ctx.textAlign = 'center';
    
    layers.forEach(layer => {
        ctx.fillText(layer.label, layer.x, height - 10);
    });
}

/**
 * Automatyczne uzupełnienie formularza przykładowymi danymi
 */
function loadExamplePlayer(playerNumber) {
    const examples = {
        1: {
            name: 'Jan Kowalski',
            calendarAge: 14.5,
            bodyHeight: 165,
            bodyMass: 55,
            sittingHeight: 85,
            agePHV: 13.8,
            maturityOffset: 0.7,
            squatJump: 28,
            cmj: 30,
            sprint5m: 1.15,
            sprint10m: 1.95,
            sprint15m: 2.65,
            sprint20m: 3.35,
            sprint25m: 4.05
        },
        2: {
            name: 'Piotr Nowak',
            calendarAge: 15.2,
            bodyHeight: 172,
            bodyMass: 62,
            sittingHeight: 88,
            agePHV: 13.5,
            maturityOffset: 1.7,
            squatJump: 32,
            cmj: 35,
            sprint5m: 1.08,
            sprint10m: 1.85,
            sprint15m: 2.52,
            sprint20m: 3.18,
            sprint25m: 3.85
        },
        3: {
            name: 'Michał Wiśniewski',
            calendarAge: 13.8,
            bodyHeight: 158,
            bodyMass: 48,
            sittingHeight: 82,
            agePHV: 14.0,
            maturityOffset: -0.2,
            squatJump: 24,
            cmj: 26,
            sprint5m: 1.22,
            sprint10m: 2.05,
            sprint15m: 2.78,
            sprint20m: 3.48,
            sprint25m: 4.20
        }
    };
    
    const example = examples[playerNumber];
    if (example) {
        for (let key in example) {
            const element = document.getElementById(key === 'name' ? 'playerName' : key);
            if (element) {
                element.value = example[key];
            }
        }
    }
}

/**
 * Eksport danych do JSON
 */
function exportToJSON() {
    const playerData = {
        name: document.getElementById('playerName').value,
        calendarAge: parseFloat(document.getElementById('calendarAge').value),
        bodyHeight: parseFloat(document.getElementById('bodyHeight').value),
        bodyMass: parseFloat(document.getElementById('bodyMass').value),
        sittingHeight: parseFloat(document.getElementById('sittingHeight').value),
        agePHV: parseFloat(document.getElementById('agePHV').value),
        maturityOffset: parseFloat(document.getElementById('maturityOffset').value),
        squatJump: parseFloat(document.getElementById('squatJump').value),
        cmj: parseFloat(document.getElementById('cmj').value),
        sprint5m: parseFloat(document.getElementById('sprint5m').value),
        sprint10m: parseFloat(document.getElementById('sprint10m').value),
        sprint15m: parseFloat(document.getElementById('sprint15m').value),
        sprint20m: parseFloat(document.getElementById('sprint20m').value),
        sprint25m: parseFloat(document.getElementById('sprint25m').value)
    };
    
    const result = predictSprint30m(playerData);
    
    const exportData = {
        player: playerData,
        prediction: {
            predicted30mAt18: result.predicted30mAt18,
            potentialCategory: result.potentialCategory,
            confidence: result.confidence,
            maturityStatus: result.maturityStatus
        },
        metadata: {
            model: 'MLP 14-5-1',
            version: '1.0',
            date: new Date().toISOString(),
            project: 'SPORTPREDICTOR-STP',
            grant: 'POIR.01.03.01-00-0083/V.DV.001-02.00/22'
        }
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `STP_predykcja_${playerData.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Inicjalizacja po załadowaniu strony
document.addEventListener('DOMContentLoaded', function() {
    console.log('STP Prototyp v1.0 - 28.12.2022');
    console.log('© Sportpredictor Sp. z o.o.');
    console.log('Model: MLP 14-5-1');
    console.log('Projekt B+R: POIR.01.03.01-00-0083');
});
