document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('fertilizer-form');
    if (form) {
        fetch('data/crops.json')
            .then(response => response.json())
            .then(data => {
                const cropSelect = document.getElementById('crop-type');
                data.crops.forEach(crop => {
                    const option = document.createElement('option');
                    option.value = crop.id;
                    option.textContent = crop.name;
                    cropSelect.appendChild(option);
                });
            });

        form.addEventListener('submit', function(event) {
            event.preventDefault();

            const cropId = document.getElementById('crop-type').value;
            const soilN = parseFloat(document.getElementById('soil-n').value);
            const soilP = parseFloat(document.getElementById('soil-p').value);
            const soilK = parseFloat(document.getElementById('soil-k').value);
            const area = parseFloat(document.getElementById('area').value);

            fetch('data/crops.json')
                .then(response => response.json())
                .then(data => {
                    const crop = data.crops.find(c => c.id === cropId);
                    const recommendations = calculateFertilizer(crop, soilN, soilP, soilK, area);
                    displayRecommendations(recommendations);
                });
        });
    }
});

function calculateFertilizer(crop, soilN, soilP, soilK, area) {
    const requiredN = Math.max(0, crop.npk.n - soilN) * area;
    const requiredP = Math.max(0, crop.npk.p - soilP) * area;
    const requiredK = Math.max(0, crop.npk.k - soilK) * area;

    return {
        organic: {
            n: requiredN / 0.05, // 5% N in compost
            p: requiredP / 0.02, // 2% P in bone meal
            k: requiredK / 0.08  // 8% K in wood ash
        },
        synthetic: {
            n: requiredN / 0.46, // 46% N in Urea
            p: requiredP / 0.20, // 20% P in Single Superphosphate
            k: requiredK / 0.50  // 50% K in Muriate of Potash
        }
    };
}

function displayRecommendations(recommendations) {
    const resultDiv = document.getElementById('result');
    const recommendationsDiv = document.getElementById('recommendations');

    recommendationsDiv.innerHTML = `
        <div class="mb-4">
            <h4 class="text-xl font-bold">Organic Fertilizers</h4>
            <p>Compost (for N): ${recommendations.organic.n.toFixed(2)} kg</p>
            <p>Bone Meal (for P): ${recommendations.organic.p.toFixed(2)} kg</p>
            <p>Wood Ash (for K): ${recommendations.organic.k.toFixed(2)} kg</p>
        </div>
        <div>
            <h4 class="text-xl font-bold">Synthetic Fertilizers</h4>
            <p>Urea (for N): ${recommendations.synthetic.n.toFixed(2)} kg</p>
            <p>Single Superphosphate (for P): ${recommendations.synthetic.p.toFixed(2)} kg</p>
            <p>Muriate of Potash (for K): ${recommendations.synthetic.k.toFixed(2)} kg</p>
        </div>
    `;

    resultDiv.classList.remove('hidden');
}
