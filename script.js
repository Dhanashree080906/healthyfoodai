// Navigation and Section Management
let currentSection = 'home';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeSymptomChecker();
    initializeDietPlan();
    initializeMealFeedback();
    handleScrollEffects();
});

// Navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            navigateToSection(section);
        });
    });
}

function navigateToSection(sectionId) {
    // Update active section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });

    currentSection = sectionId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Scroll effects
function handleScrollEffects() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Symptom Checker
const commonSymptoms = [
    { id: 'fatigue', name: 'Fatigue', icon: '😴' },
    { id: 'headache', name: 'Headache', icon: '🤕' },
    { id: 'nausea', name: 'Nausea', icon: '🤢' },
    { id: 'dizziness', name: 'Dizziness', icon: '😵' },
    { id: 'weakness', name: 'Weakness', icon: '💪' },
    { id: 'bloating', name: 'Bloating', icon: '🫃' },
    { id: 'constipation', name: 'Constipation', icon: '🚽' },
    { id: 'acidity', name: 'Acidity', icon: '🔥' },
    { id: 'joint-pain', name: 'Joint Pain', icon: '🦴' },
    { id: 'skin-issues', name: 'Skin Issues', icon: '🧴' },
    { id: 'hair-loss', name: 'Hair Loss', icon: '💇' },
    { id: 'insomnia', name: 'Insomnia', icon: '🌙' }
];

let selectedSymptoms = [];

function initializeSymptomChecker() {
    const symptomGrid = document.getElementById('symptomGrid');

    commonSymptoms.forEach(symptom => {
        const symptomItem = document.createElement('div');
        symptomItem.className = 'symptom-item';
        symptomItem.setAttribute('data-symptom-id', symptom.id);
        symptomItem.innerHTML = `
            <span class="symptom-icon">${symptom.icon}</span>
            <span>${symptom.name}</span>
        `;

        symptomItem.addEventListener('click', () => toggleSymptom(symptom.id));
        symptomGrid.appendChild(symptomItem);
    });
}

function toggleSymptom(symptomId) {
    const symptomItem = document.querySelector(`[data-symptom-id="${symptomId}"]`);

    if (selectedSymptoms.includes(symptomId)) {
        selectedSymptoms = selectedSymptoms.filter(id => id !== symptomId);
        symptomItem.classList.remove('selected');
    } else {
        selectedSymptoms.push(symptomId);
        symptomItem.classList.add('selected');
    }
}

function addCustomSymptom() {
    const input = document.getElementById('customSymptom');
    const symptomName = input.value.trim();

    if (symptomName) {
        const customId = 'custom-' + Date.now();
        const symptomGrid = document.getElementById('symptomGrid');

        const symptomItem = document.createElement('div');
        symptomItem.className = 'symptom-item selected';
        symptomItem.setAttribute('data-symptom-id', customId);
        symptomItem.innerHTML = `
            <span class="symptom-icon">📝</span>
            <span>${symptomName}</span>
        `;

        symptomItem.addEventListener('click', () => toggleSymptom(customId));
        symptomGrid.appendChild(symptomItem);

        selectedSymptoms.push(customId);
        input.value = '';
    }
}

function analyzeSymptoms() {
    const symptomText = document.getElementById('symptomText').value.trim();

    if (selectedSymptoms.length === 0 && !symptomText) {
        alert('Please describe your symptoms or select at least one symptom');
        return;
    }

    // AI-powered symptom analysis
    const analysis = performSymptomAnalysis(selectedSymptoms, symptomText);
    displaySymptomResults(analysis);
}

function performSymptomAnalysis(symptoms, freeText = '') {
    // Simulated AI analysis - In production, this would call an actual AI API
    const symptomNames = symptoms.map(id => {
        const symptom = commonSymptoms.find(s => s.id === id);
        return symptom ? symptom.name : 'Custom symptom';
    });

    // Analyze free text for keywords
    const lowerText = freeText.toLowerCase();
    const detectedIssues = [];
    const foodRecommendations = [];

    // Check for urgency keywords to increase severity
    const urgencyKeywords = ['severe', 'extreme', 'unbearable', 'constant', 'always', 'every day', 'chronic', 'intense', 'sharp', 'acute', 'cant', "can't", 'unable'];
    const hasUrgency = urgencyKeywords.some(keyword => lowerText.includes(keyword));

    // Energy & Fatigue
    if (lowerText.includes('tired') || lowerText.includes('fatigue') || lowerText.includes('energy') ||
        lowerText.includes('weak') || symptoms.includes('fatigue') || symptoms.includes('weakness')) {

        let severity = 'low';
        let severityScore = 3;
        let advice = 'Increase iron-rich foods and ensure adequate sleep (7-8 hours).';

        if (lowerText.includes('extreme') || lowerText.includes('always tired') || lowerText.includes('chronic fatigue')) {
            severity = 'high';
            severityScore = 8;
            advice = 'Consult a doctor immediately. Could indicate anemia, thyroid issues, or chronic fatigue syndrome.';
        } else if (lowerText.includes('very') || lowerText.includes('constant') || hasUrgency) {
            severity = 'medium';
            severityScore = 6;
            advice = 'Focus on iron, vitamin B12, and protein-rich foods. Consider blood tests to check for deficiencies.';
        }

        detectedIssues.push({
            name: 'Low Energy & Fatigue',
            description: 'You may be experiencing low energy levels due to nutritional deficiencies or poor diet.',
            severity: severity,
            severityScore: severityScore,
            medicalAdvice: advice
        });
        foodRecommendations.push({
            category: 'Energy Boosting Foods',
            foods: [
                '🍌 Bananas / Kela - Rich in potassium and natural sugars for instant energy',
                '🥜 Almonds / Badam - Soaked overnight for sustained energy',
                '🥣 Oats / Daliya - Complex carbs for long-lasting energy',
                '🥚 Eggs / Anda - High-quality protein and B vitamins',
                '🍠 Sweet Potato / Shakarkandi - Complex carbs and vitamin B6',
                '🥛 Yogurt / Dahi - Probiotics and protein for energy',
                '🍵 Green Tea / Tulsi Chai - Natural caffeine and antioxidants',
                '🥛 Desi Ghee - 1 tsp in warm milk for strength',
                '🍯 Honey / Shahad - Natural energy booster',
                '🫘 Chickpeas / Chana - Protein-rich for lasting energy',
                '🥣 Ragi Porridge - Iron and calcium for energy',
                '🌰 Walnuts / Akhrot - Omega-3 for brain energy'
            ]
        });
    }

    // Digestive Issues
    if (lowerText.includes('digest') || lowerText.includes('stomach') || lowerText.includes('bloat') ||
        lowerText.includes('constipat') || lowerText.includes('acidity') || lowerText.includes('gas') ||
        symptoms.includes('bloating') || symptoms.includes('constipation') || symptoms.includes('acidity')) {

        let severity = 'low';
        let severityScore = 4;
        let advice = 'Increase fiber intake, stay hydrated, and include probiotics in your diet.';

        if (lowerText.includes('severe pain') || lowerText.includes('blood') || lowerText.includes('vomit')) {
            severity = 'high';
            severityScore = 9;
            advice = '⚠️ URGENT: Seek immediate medical attention. Severe digestive issues require professional diagnosis.';
        } else if (lowerText.includes('chronic') || lowerText.includes('daily') || lowerText.includes('constant')) {
            severity = 'medium';
            severityScore = 6;
            advice = 'Consult a gastroenterologist. May indicate IBS, GERD, or food intolerances.';
        }

        detectedIssues.push({
            name: 'Digestive Problems',
            description: 'Your digestive system needs support through fiber-rich and probiotic foods.',
            severity: severity,
            severityScore: severityScore,
            medicalAdvice: advice
        });
        foodRecommendations.push({
            category: 'Digestive Health Foods',
            foods: [
                '🥬 Spinach / Palak & Fenugreek / Methi - High fiber greens',
                '🥛 Buttermilk / Chaas - Probiotics for gut health',
                '🥛 Yogurt / Dahi - Natural probiotics',
                '🫘 Moong Dal - Easy to digest protein',
                '🥒 Cucumber / Kheera - Cooling and hydrating',
                '🍋 Lemon Water / Nimbu Pani - Aids digestion',
                '🌿 Ginger / Adrak - Reduces bloating and nausea',
                '🫚 Turmeric / Haldi - Anti-inflammatory for gut',
                '🥕 Carrots / Gajar - Fiber and easy to digest',
                '🍎 Papaya - Natural digestive enzymes',
                '🌿 Cumin / Jeera Water - Reduces gas and bloating',
                '🌿 Carom Seeds / Ajwain - Instant relief from acidity',
                '🥣 Oats - Soluble fiber for digestion'
            ]
        });
    }

    // Immunity
    if (lowerText.includes('immun') || lowerText.includes('sick') || lowerText.includes('cold') ||
        lowerText.includes('fever') || lowerText.includes('infection')) {
        detectedIssues.push({
            name: 'Weak Immunity',
            description: 'Your immune system needs strengthening through vitamin-rich foods.',
            severity: 'medium'
        });
        foodRecommendations.push({
            category: 'Immunity Boosting Foods',
            foods: [
                '🍊 Citrus Fruits - Orange / Santra, Lemon / Nimbu - Vitamin C powerhouses',
                '🧄 Garlic / Lahsun - Natural antibiotic properties',
                '🧅 Onions / Pyaz - Antioxidants and vitamin C',
                '🥬 Spinach / Palak - Iron and vitamins',
                '🥕 Carrots / Gajar - Vitamin A for immunity',
                '🍯 Honey / Shahad - Antibacterial properties',
                '🫚 Turmeric / Haldi - Powerful anti-inflammatory',
                '🌿 Holy Basil / Tulsi - Immunity booster tea',
                '🌰 Almonds / Badam & Cashews / Kaju - Vitamin E and zinc',
                '🥛 Turmeric Milk / Haldi Doodh - Traditional immunity drink',
                '🫚 Ginger Tea / Adrak Chai - Antioxidants',
                '🍊 Indian Gooseberry / Amla - Super vitamin C source',
                '🫐 Berries - Antioxidants for immune system'
            ]
        });
    }

    // Headaches & Stress
    if (lowerText.includes('headache') || lowerText.includes('migraine') || lowerText.includes('stress') ||
        lowerText.includes('anxiety') || symptoms.includes('headache')) {
        detectedIssues.push({
            name: 'Headaches & Stress',
            description: 'Stress and headaches can be managed with magnesium-rich and hydrating foods.',
            severity: 'low'
        });
        foodRecommendations.push({
            category: 'Stress Relief Foods',
            foods: [
                '🥜 Almonds / Badam - Magnesium for stress relief',
                '🍌 Bananas / Kela - Potassium and B vitamins',
                '🥬 Leafy Greens / Saag - Magnesium and folate',
                '💧 Water / Coconut Water / Nariyal Pani - Stay hydrated',
                '🍵 Chamomile Tea / Tulsi Chai - Calming properties',
                '🥛 Almond Milk / Badam Milk - Warm milk with almonds for relaxation',
                '🌿 Brahmi - Ayurvedic herb for mental clarity',
                '🌿 Ashwagandha - Stress-reducing adaptogen',
                '🥛 Saffron Milk / Kesar Doodh - Calming bedtime drink',
                '🫐 Berries - Antioxidants for brain health',
                '🐟 Fish - Omega-3 for brain function'
            ]
        });
    }

    // Joint Pain & Inflammation
    if (lowerText.includes('joint') || lowerText.includes('pain') || lowerText.includes('arthritis') ||
        lowerText.includes('inflammation') || symptoms.includes('joint-pain')) {
        detectedIssues.push({
            name: 'Joint Pain & Inflammation',
            description: 'Anti-inflammatory foods can help reduce joint pain and inflammation.',
            severity: 'medium'
        });
        foodRecommendations.push({
            category: 'Anti-Inflammatory Foods',
            foods: [
                '🫚 Turmeric / Haldi - Powerful anti-inflammatory',
                '🧄 Garlic / Lahsun - Reduces inflammation',
                '🌿 Ginger / Adrak - Natural pain reliever',
                '🥜 Walnuts / Akhrot - Anti-inflammatory omega-3',
                '🫒 Sesame Seeds / Til - Calcium for bones',
                '🥬 Fenugreek / Methi - Reduces joint pain',
                '🫘 Lentils / Masoor Dal - Protein and anti-inflammatory',
                '🥛 Turmeric Milk / Haldi Doodh - For joints',
                '🌿 Carom Seeds / Ajwain - Pain relief',
                '🍊 Indian Gooseberry / Amla - Vitamin C for joints',
                '🥥 Coconut Oil / Nariyal Tel - Healthy fats',
                '🫒 Olive Oil - Anti-inflammatory fats',
                '🐟 Fish - Omega-3 fatty acids',
                '🫐 Berries - Antioxidants'
            ]
        });
    }

    // Skin & Hair Issues
    if (lowerText.includes('skin') || lowerText.includes('hair') || lowerText.includes('acne') ||
        lowerText.includes('dry') || symptoms.includes('skin-issues') || symptoms.includes('hair-loss')) {
        detectedIssues.push({
            name: 'Skin & Hair Health',
            description: 'Healthy skin and hair require vitamins, minerals, and healthy fats.',
            severity: 'low'
        });
        foodRecommendations.push({
            category: 'Skin & Hair Foods',
            foods: [
                '🥜 Nuts - Almonds / Badam, Walnuts / Akhrot - Vitamin E and biotin',
                '🥚 Eggs / Anda - Biotin and protein for hair',
                '🥬 Spinach / Palak - Iron and vitamins',
                '🥕 Carrots / Gajar - Vitamin A for skin glow',
                '🥥 Coconut / Nariyal - Healthy fats for hair',
                '🍊 Indian Gooseberry / Amla - Vitamin C for collagen',
                '🌿 Fenugreek Seeds / Methi - Prevents hair fall',
                '🥛 Yogurt / Dahi - Probiotics for skin',
                '🫘 Moong Dal - Protein for hair growth',
                '💧 Water - 8-10 glasses for skin hydration',
                '🥛 Saffron / Kesar - Skin brightening',
                '🍯 Honey / Shahad - Natural moisturizer',
                '🥑 Avocado - Healthy fats for skin (if available)',
                '🫐 Berries - Antioxidants for skin'
            ]
        });
    }

    // Sleep Issues
    if (lowerText.includes('sleep') || lowerText.includes('insomnia') || symptoms.includes('insomnia')) {
        detectedIssues.push({
            name: 'Sleep Problems',
            description: 'Better sleep can be achieved with foods that promote relaxation.',
            severity: 'low'
        });
        foodRecommendations.push({
            category: 'Sleep-Promoting Foods',
            foods: [
                '🥛 Warm Milk / Garam Doodh - Tryptophan for sleep',
                '🍌 Bananas / Kela - Magnesium and potassium',
                '🌰 Almonds / Badam - Magnesium for relaxation',
                '🍯 Honey / Shahad - Natural sleep aid',
                '🍵 Chamomile Tea - Calming effect',
                '🥛 Saffron Milk / Kesar Doodh - Promotes sleep',
                '🌿 Brahmi Tea - Ayurvedic sleep aid',
                '🥛 Almond Milk / Badam Milk - Warm before bed',
                '🥣 Oats - Melatonin production',
                '🍒 Cherries - Natural melatonin',
                '🌿 Ashwagandha - Reduces stress for better sleep'
            ]
        });
    }

    // Weight Management
    if (lowerText.includes('weight') || lowerText.includes('obesity') || lowerText.includes('overweight') ||
        lowerText.includes('lose weight')) {
        detectedIssues.push({
            name: 'Weight Management',
            description: 'Healthy weight management requires balanced, nutrient-dense foods.',
            severity: 'medium'
        });
        foodRecommendations.push({
            category: 'Weight Management Foods',
            foods: [
                '🥗 Salads / Kachumber - Low calorie, high fiber',
                '🫘 Lentils / Dal - Protein and fiber keeps you full',
                '🥦 Vegetables / Sabzi - Low calorie, nutrient-dense',
                '🍎 Fruits / Seasonal Phal - Natural sweetness, fiber',
                '🥚 Eggs / Anda - High protein, filling',
                '🥣 Oats / Daliya (Broken Wheat) - Keeps you full longer',
                '💧 Cumin Water / Jeera Pani - Boosts metabolism',
                '🍵 Green Tea - Fat burning properties',
                '🥛 Buttermilk / Chaas - Low calorie, probiotic',
                '🫘 Sprouts - High protein, low calorie',
                '🥬 Leafy Greens / Saag - Very low calorie',
                '🌿 Fenugreek Water / Methi Pani - Aids weight loss',
                '🥥 Coconut Water / Nariyal Pani - Low calorie hydration'
            ]
        });
    }

    // Default recommendations if no specific issues detected
    if (detectedIssues.length === 0) {
        detectedIssues.push({
            name: 'General Health & Wellness',
            description: 'Maintain overall health with a balanced, nutritious diet combining Indian and international foods.',
            severity: 'low',
            severityScore: 2,
            medicalAdvice: 'Continue maintaining a balanced diet and healthy lifestyle.'
        });
        foodRecommendations.push({
            category: 'General Health Foods',
            foods: [
                '🥗 Fresh Vegetables / Sabzi - Daily servings',
                '🍎 Seasonal Fruits / Phal - 2-3 servings daily',
                '🫘 Lentils / Dal & Rajma - Protein source',
                '🥛 Dairy / Dahi & Paneer - Calcium and protein',
                '🥜 Dry Fruits - Badam, Akhrot, Kaju, Kishmish',
                '🌾 Whole Grains - Brown Rice, Ragi, Bajra, Oats',
                '💧 Water - 8-10 glasses daily',
                '🍵 Herbal Tea / Chai - Tulsi, Ginger, Cardamom',
                '🥥 Coconut Water / Nariyal Pani - Natural electrolytes',
                '🫚 Turmeric / Haldi & Ginger / Adrak - Daily in cooking',
                '🥚 Eggs - Protein and nutrients',
                '🐟 Fish - Omega-3 fatty acids (if non-vegetarian)'
            ]
        });
    }

    // Determine overall risk level based on highest severity score
    const maxSeverityScore = Math.max(...detectedIssues.map(issue => issue.severityScore || 0));
    let riskLevel = 'low';
    if (maxSeverityScore >= 8) riskLevel = 'high';
    else if (maxSeverityScore >= 5) riskLevel = 'medium';

    return {
        riskLevel,
        healthIssues: detectedIssues,
        foodRecommendations,
        symptomCount: symptoms.length,
        hasTextInput: freeText.length > 0,
        maxSeverityScore: maxSeverityScore,
        overallHealthScore: Math.max(1, 10 - maxSeverityScore)
    };
}

function displaySymptomResults(analysis) {
    const resultsCard = document.getElementById('symptomResults');
    const riskAssessment = document.getElementById('riskAssessment');
    const recommendedActions = document.getElementById('recommendedActions');

    // Health issues assessment with severity
    let riskHTML = `
        <div class="risk-level risk-${analysis.riskLevel}">
            ${analysis.riskLevel.toUpperCase()} PRIORITY
        </div>
        <div style="margin-top: 1rem; padding: 1rem; background: linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(139, 92, 246, 0.1)); border-radius: 0.75rem; border-left: 4px solid #a855f7;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <strong style="font-size: 1.1rem;">Overall Health Score</strong>
                <span style="font-size: 1.5rem; font-weight: 800; color: ${analysis.overallHealthScore >= 7 ? '#10b981' : analysis.overallHealthScore >= 4 ? '#f59e0b' : '#ef4444'};">
                    ${analysis.overallHealthScore}/10
                </span>
            </div>
            <p style="margin: 0; font-size: 0.9rem; color: var(--text-secondary);">
                ${analysis.maxSeverityScore >= 8 ? '⚠️ High severity detected - Immediate attention recommended' :
            analysis.maxSeverityScore >= 5 ? '⚡ Moderate concern - Dietary changes and monitoring advised' :
                '✅ Minor issues - Preventive care and healthy diet recommended'}
            </p>
        </div>
        <h4 style="margin-top: 1.5rem; margin-bottom: 1rem;">Detected Health Concerns:</h4>
    `;

    analysis.healthIssues.forEach(issue => {
        const severityColor = issue.severity === 'high' ? '#ef4444' :
            issue.severity === 'medium' ? '#f59e0b' : '#10b981';
        const severityBg = issue.severity === 'high' ? 'rgba(239, 68, 68, 0.1)' :
            issue.severity === 'medium' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)';
        const severityIcon = issue.severity === 'high' ? '🔴' :
            issue.severity === 'medium' ? '🟡' : '🟢';

        riskHTML += `
            <div class="meal-card" style="border-left: 4px solid ${severityColor}; background: ${severityBg};">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
                    <h4 style="margin: 0; flex: 1;">${severityIcon} ${issue.name}</h4>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <span style="font-size: 0.85rem; font-weight: 600; color: ${severityColor}; text-transform: uppercase; letter-spacing: 0.5px;">
                            ${issue.severity} Severity
                        </span>
                        <span style="background: ${severityColor}; color: white; padding: 0.35rem 0.75rem; border-radius: 0.5rem; font-size: 0.85rem; font-weight: 700; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">
                            ${issue.severityScore}/10
                        </span>
                    </div>
                </div>
                <p style="color: var(--text-secondary); margin: 0.5rem 0; line-height: 1.6;">${issue.description}</p>
                ${issue.medicalAdvice ? `
                    <div style="margin-top: 1rem; padding: 0.875rem; background: ${issue.severity === 'high' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(59, 130, 246, 0.1)'}; border-radius: 0.5rem; border-left: 3px solid ${issue.severity === 'high' ? '#ef4444' : '#3b82f6'};">
                        <strong style="color: ${issue.severity === 'high' ? '#ef4444' : '#3b82f6'}; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            ${issue.severity === 'high' ? '⚠️' : '💡'} ${issue.severity === 'high' ? 'Medical Advice' : 'Recommendation'}
                        </strong>
                        <p style="margin: 0; font-size: 0.95rem; line-height: 1.5;">${issue.medicalAdvice}</p>
                    </div>
                ` : ''}
            </div>
        `;
    });

    riskAssessment.innerHTML = riskHTML;

    // Food recommendations by category
    let recommendHTML = `
        <h4 style="margin-top: 1.5rem; margin-bottom: 1rem;">🍽️ Recommended Foods to Eat:</h4>
        <p style="color: var(--text-secondary); margin-bottom: 1rem; font-size: 0.95rem;">
            These foods can help address your health concerns naturally. ${analysis.maxSeverityScore >= 8 ? 'However, please seek medical attention for high-severity issues.' : ''}
        </p>
    `;

    analysis.foodRecommendations.forEach(category => {
        recommendHTML += `
            <div class="meal-card" style="background: rgba(16, 185, 129, 0.1); border-left: 4px solid var(--primary-500);">
                <h4 style="color: var(--primary-400); margin-bottom: 1rem;">${category.category}</h4>
                <ul class="meal-items">
        `;

        category.foods.forEach(food => {
            recommendHTML += `<li>${food}</li>`;
        });

        recommendHTML += `
                </ul>
            </div>
        `;
    });

    recommendHTML += `
        <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(168, 85, 247, 0.1); border-radius: 0.75rem; border-left: 4px solid #a855f7;">
            <strong>💡 Important Tips:</strong>
            <ul class="meal-items" style="margin-top: 0.5rem;">
                <li>Eat a variety of foods from all recommended categories</li>
                <li>Stay consistent with healthy eating habits</li>
                <li>Drink plenty of water throughout the day (8-10 glasses)</li>
                <li>Avoid processed and junk foods</li>
                ${analysis.maxSeverityScore >= 8 ? '<li><strong style="color: #ef4444;">⚠️ IMPORTANT: Seek medical attention for high-severity symptoms</strong></li>' : ''}
                ${analysis.maxSeverityScore >= 5 && analysis.maxSeverityScore < 8 ? '<li><strong>Monitor your symptoms and consult a doctor if they persist or worsen</strong></li>' : ''}
                <li>If symptoms persist for more than 2 weeks, consult a healthcare professional</li>
            </ul>
        </div>
        
        <div style="margin-top: 1rem; padding: 1rem; background: rgba(16, 185, 129, 0.1); border-radius: 0.75rem; border-left: 4px solid var(--primary-500);">
            <strong>📋 Next Step:</strong> Generate a personalized diet plan in the Diet Plan section based on these recommendations.
        </div>
    `;

    recommendedActions.innerHTML = recommendHTML;
    resultsCard.style.display = 'block';
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Diet Plan
function initializeDietPlan() {
    const form = document.getElementById('healthProfileForm');
    form.addEventListener('submit', generateDietPlan);
}

function generateDietPlan(event) {
    event.preventDefault();

    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);
    const activityLevel = document.getElementById('activityLevel').value;
    const dietaryPreference = document.getElementById('dietaryPreference').value;
    let healthGoal = document.getElementById('healthGoal').value;
    const healthCondition = document.getElementById('healthCondition').value.trim();

    // Analyze health condition text to suggest appropriate goal
    if (healthCondition) {
        const suggestedGoal = analyzeHealthCondition(healthCondition);
        if (suggestedGoal && suggestedGoal !== healthGoal) {
            // Show suggestion to user
            const conditionLower = healthCondition.toLowerCase();
            let suggestionMessage = `Based on your description, we recommend the "${getGoalDisplayName(suggestedGoal)}" plan. `;

            if (healthGoal) {
                suggestionMessage += `You selected "${getGoalDisplayName(healthGoal)}". We'll use the recommended plan.`;
            } else {
                suggestionMessage += `We'll use this plan for you.`;
            }

            // Show notification
            showHealthConditionSuggestion(suggestionMessage);
            healthGoal = suggestedGoal;
        }
    }

    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    // Calculate BMR (Basal Metabolic Rate)
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Calculate TDEE (Total Daily Energy Expenditure)
    const activityMultipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'very': 1.725,
        'extra': 1.9
    };

    let tdee = bmr * activityMultipliers[activityLevel];

    // Adjust calories based on goal
    let targetCalories = tdee;
    if (healthGoal === 'weight-loss') {
        targetCalories = tdee - 500; // 500 calorie deficit
    } else if (healthGoal === 'weight-gain' || healthGoal === 'muscle-gain') {
        targetCalories = tdee + 500; // 500 calorie surplus
    }

    // Generate meal plan
    const mealPlan = createIndianMealPlan(dietaryPreference, healthGoal, targetCalories);

    // Display the plan
    displayDietPlan(mealPlan, bmi, targetCalories);
}

function analyzeHealthCondition(conditionText) {
    const lowerText = conditionText.toLowerCase();

    // Diabetes keywords
    if (lowerText.includes('diabetes') || lowerText.includes('diabetic') ||
        lowerText.includes('blood sugar') || lowerText.includes('glucose') ||
        lowerText.includes('insulin') || lowerText.includes('sugar level')) {
        return 'diabetes';
    }

    // Heart health keywords
    if (lowerText.includes('heart') || lowerText.includes('blood pressure') ||
        lowerText.includes('cholesterol') || lowerText.includes('hypertension') ||
        lowerText.includes('cardiac') || lowerText.includes('bp')) {
        return 'heart-health';
    }

    // Weight loss keywords
    if (lowerText.includes('lose weight') || lowerText.includes('weight loss') ||
        lowerText.includes('reduce weight') || lowerText.includes('fat loss') ||
        lowerText.includes('slim down') || lowerText.includes('obesity') ||
        lowerText.includes('overweight')) {
        return 'weight-loss';
    }

    // Weight gain keywords
    if (lowerText.includes('gain weight') || lowerText.includes('weight gain') ||
        lowerText.includes('underweight') || lowerText.includes('increase weight') ||
        lowerText.includes('put on weight')) {
        return 'weight-gain';
    }

    // Muscle gain keywords
    if (lowerText.includes('muscle') || lowerText.includes('bodybuilding') ||
        lowerText.includes('build muscle') || lowerText.includes('gain muscle') ||
        lowerText.includes('bulk up') || lowerText.includes('strength')) {
        return 'muscle-gain';
    }

    // Digestive health keywords
    if (lowerText.includes('digest') || lowerText.includes('stomach') ||
        lowerText.includes('acidity') || lowerText.includes('constipat') ||
        lowerText.includes('bloat') || lowerText.includes('ibs') ||
        lowerText.includes('gut') || lowerText.includes('gastric')) {
        return 'digestive';
    }

    return null; // No specific condition detected
}

function getGoalDisplayName(goalValue) {
    const goalNames = {
        'weight-loss': 'Weight Loss',
        'weight-gain': 'Weight Gain',
        'muscle-gain': 'Muscle Gain',
        'diabetes': 'Diabetes Management',
        'heart-health': 'Heart Health',
        'digestive': 'Digestive Health',
        'maintenance': 'Maintenance'
    };
    return goalNames[goalValue] || goalValue;
}

function showHealthConditionSuggestion(message) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.75rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease-out;
    `;
    notification.innerHTML = `
        <div style="display: flex; align-items: start; gap: 0.75rem;">
            <span style="font-size: 1.5rem;">💡</span>
            <div>
                <strong style="display: block; margin-bottom: 0.25rem;">AI Recommendation</strong>
                <p style="margin: 0; font-size: 0.9rem; opacity: 0.95;">${message}</p>
            </div>
        </div>
    `;

    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function createIndianMealPlan(preference, goal, calories) {
    // Base meal plans by dietary preference
    const basePlans = {
        vegetarian: {
            breakfast: ['Oats upma with vegetables', 'Moong dal chilla (2 pieces)', 'Banana', 'Green tea'],
            midMorning: ['Mixed nuts (10-12 pieces)', 'Apple or orange'],
            lunch: ['Brown rice or multigrain roti (2 pieces)', 'Dal (1 bowl)', 'Mixed vegetable curry', 'Cucumber raita', 'Salad'],
            evening: ['Sprouts chaat (1 bowl)', 'Green tea'],
            dinner: ['Multigrain roti (2 pieces)', 'Paneer or soya curry', 'Palak or methi sabzi', 'Buttermilk']
        },
        'non-vegetarian': {
            breakfast: ['Egg white omelette (3 eggs)', 'Multigrain toast (2 slices)', 'Banana', 'Green tea'],
            midMorning: ['Greek yogurt with berries', 'Mixed nuts (10-12 pieces)'],
            lunch: ['Brown rice or roti (2 pieces)', 'Chicken curry (100g)', 'Dal (1 bowl)', 'Mixed vegetables', 'Salad'],
            evening: ['Boiled eggs (2)', 'Green tea'],
            dinner: ['Grilled fish or chicken (150g)', 'Quinoa or brown rice (1 bowl)', 'Vegetable soup', 'Cucumber salad']
        },
        vegan: {
            breakfast: ['Oats porridge with almond milk', 'Chia seeds (1 tbsp)', 'Mixed berries', 'Green tea'],
            midMorning: ['Mixed nuts and seeds', 'Apple'],
            lunch: ['Brown rice (1 bowl)', 'Chickpea curry', 'Mixed vegetables', 'Salad with tahini dressing'],
            evening: ['Hummus with veggie sticks', 'Green tea'],
            dinner: ['Quinoa (1 bowl)', 'Tofu curry', 'Steamed broccoli', 'Mixed salad']
        },
        eggetarian: {
            breakfast: ['Scrambled eggs (2 whole eggs)', 'Multigrain toast (2 slices)', 'Banana', 'Green tea'],
            midMorning: ['Boiled eggs (2)', 'Orange'],
            lunch: ['Brown rice or roti (2 pieces)', 'Dal (1 bowl)', 'Egg curry (2 eggs)', 'Mixed vegetables', 'Salad'],
            evening: ['Sprouts (1 bowl)', 'Green tea'],
            dinner: ['Multigrain roti (2 pieces)', 'Egg bhurji (2 eggs)', 'Vegetable curry', 'Buttermilk']
        }
    };

    let mealPlan = JSON.parse(JSON.stringify(basePlans[preference] || basePlans.vegetarian));

    // Customize based on health goal
    switch (goal) {
        case 'diabetes':
            mealPlan = {
                breakfast: [
                    'Steel-cut oats with cinnamon (1 bowl)',
                    'Methi paratha (1 piece) with curd',
                    'Soaked almonds (5-6)',
                    'Green tea without sugar'
                ],
                midMorning: [
                    'Cucumber slices with lemon',
                    'Handful of walnuts (4-5 pieces)'
                ],
                lunch: [
                    'Brown rice (1/2 bowl) or bajra roti (2)',
                    'Moong dal (1 bowl)',
                    'Karela (bitter gourd) sabzi',
                    'Cucumber-tomato salad',
                    'Buttermilk'
                ],
                evening: [
                    'Roasted chana (1/4 cup)',
                    'Green tea or herbal tea'
                ],
                dinner: [
                    'Multigrain roti (2 pieces)',
                    'Palak paneer or dal (low fat)',
                    'Lauki (bottle gourd) sabzi',
                    'Small bowl of salad'
                ],
                tips: [
                    'Avoid white rice, maida, and sugary foods',
                    'Eat small meals every 2-3 hours',
                    'Include bitter gourd, fenugreek, and cinnamon',
                    'Monitor blood sugar regularly',
                    'Stay hydrated with 8-10 glasses of water'
                ]
            };
            break;

        case 'heart-health':
            mealPlan = {
                breakfast: [
                    'Oats porridge with flaxseeds (1 bowl)',
                    'Whole wheat toast with avocado',
                    'Pomegranate (1/2 cup)',
                    'Green tea'
                ],
                midMorning: [
                    'Mixed nuts - almonds, walnuts (unsalted)',
                    'Apple with skin'
                ],
                lunch: [
                    'Brown rice (1 bowl) or multigrain roti (2)',
                    'Dal without tadka (1 bowl)',
                    'Steamed vegetables',
                    'Beetroot salad',
                    'Low-fat curd'
                ],
                evening: [
                    'Roasted makhana (fox nuts)',
                    'Herbal tea'
                ],
                dinner: [
                    'Quinoa or daliya (1 bowl)',
                    'Grilled fish (if non-veg) or tofu',
                    'Spinach soup',
                    'Cucumber salad with olive oil'
                ],
                tips: [
                    'Limit salt intake to less than 5g per day',
                    'Avoid fried foods and trans fats',
                    'Include omega-3 rich foods (walnuts, flaxseeds, fish)',
                    'Reduce saturated fats',
                    'Exercise regularly - 30 mins daily'
                ]
            };
            break;

        case 'weight-loss':
            mealPlan = {
                breakfast: [
                    'Vegetable poha (1 bowl) or oats',
                    'Egg white omelette (3 whites)',
                    'Green tea with lemon'
                ],
                midMorning: [
                    'Cucumber-carrot sticks',
                    'Buttermilk (1 glass)'
                ],
                lunch: [
                    'Multigrain roti (1-2 pieces)',
                    'Dal (1 bowl)',
                    'Mixed vegetable sabzi (no oil)',
                    'Large bowl of salad',
                    'Jeera water'
                ],
                evening: [
                    'Sprouts salad (1 bowl)',
                    'Green tea'
                ],
                dinner: [
                    'Vegetable soup (1 bowl)',
                    'Grilled paneer/chicken (100g)',
                    'Steamed vegetables',
                    'Small salad'
                ],
                tips: [
                    'Drink warm water with lemon in morning',
                    'Eat dinner by 7-8 PM',
                    'Avoid rice at dinner',
                    'Drink 3-4 liters of water daily',
                    'Include protein in every meal',
                    'Avoid sugar, fried foods, and processed items'
                ]
            };
            break;

        case 'weight-gain':
            mealPlan = {
                breakfast: [
                    'Banana smoothie with milk and nuts',
                    'Paratha (2 pieces) with ghee',
                    'Boiled eggs (2 whole)',
                    'Dry fruits (handful)'
                ],
                midMorning: [
                    'Peanut butter sandwich',
                    'Banana milkshake'
                ],
                lunch: [
                    'Rice (2 bowls) or roti (4 pieces)',
                    'Dal with ghee (1 bowl)',
                    'Chicken/paneer curry (150g)',
                    'Vegetables with ghee',
                    'Curd',
                    'Salad'
                ],
                evening: [
                    'Cheese sandwich',
                    'Dry fruits and nuts',
                    'Milkshake or lassi'
                ],
                dinner: [
                    'Roti (3-4 pieces) with ghee',
                    'Dal (1 bowl)',
                    'Paneer/chicken curry',
                    'Rice (1 bowl)',
                    'Warm milk with almonds before bed'
                ],
                tips: [
                    'Eat every 2-3 hours',
                    'Include healthy fats - ghee, nuts, avocado',
                    'Drink milk 2-3 times daily',
                    'Add protein powder if needed',
                    'Strength training exercises',
                    'Eat calorie-dense foods'
                ]
            };
            break;

        case 'muscle-gain':
            mealPlan = {
                breakfast: [
                    'Oats with protein powder and banana',
                    'Egg white omelette (4-5 whites) + 2 whole eggs',
                    'Multigrain toast (2 slices)',
                    'Almonds (10-12)'
                ],
                midMorning: [
                    'Protein shake with banana',
                    'Mixed nuts (20g)'
                ],
                lunch: [
                    'Brown rice (2 bowls) or roti (4 pieces)',
                    'Chicken breast/paneer (200g)',
                    'Dal (1 bowl)',
                    'Mixed vegetables',
                    'Salad',
                    'Curd'
                ],
                evening: [
                    'Boiled eggs (3-4)',
                    'Peanut butter (2 tbsp)',
                    'Banana'
                ],
                dinner: [
                    'Grilled chicken/fish (200g) or paneer',
                    'Quinoa or brown rice (1 bowl)',
                    'Vegetables',
                    'Dal (1 bowl)',
                    'Casein protein shake before bed'
                ],
                tips: [
                    'Consume 1.6-2.2g protein per kg body weight',
                    'Eat within 30 mins post-workout',
                    'Stay hydrated - 4-5 liters water',
                    'Include complex carbs for energy',
                    'Get 7-8 hours sleep',
                    'Progressive overload in training'
                ]
            };
            break;

        case 'digestive':
            mealPlan = {
                breakfast: [
                    'Moong dal khichdi (light)',
                    'Curd (1 bowl)',
                    'Papaya (1 bowl)',
                    'Ginger tea'
                ],
                midMorning: [
                    'Banana (ripe)',
                    'Coconut water'
                ],
                lunch: [
                    'White rice (1 bowl) or soft roti (2)',
                    'Moong dal (well cooked)',
                    'Lauki (bottle gourd) sabzi',
                    'Curd',
                    'Jeera water'
                ],
                evening: [
                    'Boiled sweet potato',
                    'Buttermilk with roasted jeera'
                ],
                dinner: [
                    'Khichdi (rice + moong dal)',
                    'Pumpkin sabzi',
                    'Curd',
                    'Ajwain water'
                ],
                tips: [
                    'Avoid spicy, oily, and fried foods',
                    'Eat small, frequent meals',
                    'Chew food thoroughly',
                    'Drink warm water throughout day',
                    'Include probiotics - curd, buttermilk',
                    'Avoid raw vegetables if sensitive',
                    'Take ajwain or jeera water after meals'
                ]
            };
            break;

        case 'maintenance':
        default:
            // Use base plan with slight modifications
            mealPlan.tips = [
                'Maintain balanced diet with all food groups',
                'Stay hydrated - 8-10 glasses of water',
                'Include variety of fruits and vegetables',
                'Limit processed and junk foods',
                'Exercise regularly - 30 mins daily',
                'Get adequate sleep (7-8 hours)'
            ];
            break;
    }

    return mealPlan;
}

function displayDietPlan(mealPlan, bmi, calories) {
    const resultsCard = document.getElementById('dietPlanResults');
    const content = document.getElementById('dietPlanContent');

    let bmiCategory = '';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    let html = `
        <div class="nutrition-info">
            <div class="nutrition-item">
                <span class="nutrition-value">${bmi}</span>
                <span class="nutrition-label">BMI (${bmiCategory})</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${Math.round(calories)}</span>
                <span class="nutrition-label">Daily Calories</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${Math.round(calories * 0.3 / 4)}g</span>
                <span class="nutrition-label">Protein</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${Math.round(calories * 0.25 / 9)}g</span>
                <span class="nutrition-label">Fats</span>
            </div>
        </div>
        
        <div class="meal-plan">
    `;

    const mealTimes = {
        breakfast: '🌅 Breakfast (7:00 AM - 8:00 AM)',
        midMorning: '🍎 Mid-Morning Snack (10:00 AM - 11:00 AM)',
        lunch: '🍛 Lunch (12:30 PM - 1:30 PM)',
        evening: '☕ Evening Snack (4:00 PM - 5:00 PM)',
        dinner: '🌙 Dinner (7:00 PM - 8:00 PM)'
    };

    for (const [meal, title] of Object.entries(mealTimes)) {
        if (mealPlan[meal]) {
            html += `
                <div class="meal-card">
                    <h4>${title}</h4>
                    <ul class="meal-items">
            `;

            mealPlan[meal].forEach(item => {
                html += `<li>${item}</li>`;
            });

            html += `
                    </ul>
                </div>
            `;
        }
    }

    html += `</div>`;

    // Add condition-specific tips if available
    if (mealPlan.tips && mealPlan.tips.length > 0) {
        html += `
            <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(168, 85, 247, 0.1); border-radius: 0.75rem; border-left: 4px solid #a855f7;">
                <strong>💡 Important Tips for Your Health Goal:</strong>
                <ul class="meal-items" style="margin-top: 0.5rem;">
        `;

        mealPlan.tips.forEach(tip => {
            html += `<li>${tip}</li>`;
        });

        html += `
                </ul>
            </div>
        `;
    } else {
        // Default tips
        html += `
            <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(16, 185, 129, 0.1); border-radius: 0.75rem;">
                <strong>💡 Important Tips:</strong>
                <ul class="meal-items" style="margin-top: 0.5rem;">
                    <li>Drink 8-10 glasses of water throughout the day</li>
                    <li>Avoid processed foods and sugary drinks</li>
                    <li>Eat dinner at least 2-3 hours before sleeping</li>
                    <li>Practice portion control and mindful eating</li>
                </ul>
            </div>
        `;
    }

    content.innerHTML = html;
    resultsCard.style.display = 'block';
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Meal Feedback
let uploadedFoodPhoto = null;

function initializeMealFeedback() {
    const inputMethods = document.querySelectorAll('.input-method');
    inputMethods.forEach(method => {
        method.addEventListener('click', () => {
            inputMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');

            const methodType = method.getAttribute('data-method');
            document.getElementById('textInputMethod').style.display = methodType === 'text' ? 'block' : 'none';
            document.getElementById('photoInputMethod').style.display = methodType === 'photo' ? 'block' : 'none';
            document.getElementById('voiceInputMethod').style.display = methodType === 'voice' ? 'block' : 'none';
        });
    });

    // Enable drag and drop for photo upload
    const uploadPrompt = document.getElementById('uploadPrompt');
    if (uploadPrompt) {
        uploadPrompt.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadPrompt.style.borderColor = 'var(--primary-500)';
            uploadPrompt.style.background = 'rgba(16, 185, 129, 0.1)';
        });

        uploadPrompt.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadPrompt.style.borderColor = 'var(--border-color)';
            uploadPrompt.style.background = 'var(--bg-secondary)';
        });

        uploadPrompt.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadPrompt.style.borderColor = 'var(--border-color)';
            uploadPrompt.style.background = 'var(--bg-secondary)';

            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].type.startsWith('image/')) {
                handlePhotoFile(files[0]);
            }
        });
    }

    // Enable paste from clipboard
    document.addEventListener('paste', (e) => {
        // Only handle paste when photo input method is active
        const photoMethodActive = document.getElementById('photoInputMethod').style.display !== 'none';
        if (!photoMethodActive) return;

        const items = e.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
            if (items[i].type.indexOf('image') !== -1) {
                e.preventDefault();
                const blob = items[i].getAsFile();
                handlePhotoFile(blob);

                // Show notification
                showPasteNotification();
                break;
            }
        }
    });
}

function showPasteNotification() {
    const uploadPrompt = document.getElementById('uploadPrompt');
    if (uploadPrompt && uploadPrompt.style.display !== 'none') {
        const originalText = uploadPrompt.innerHTML;
        uploadPrompt.innerHTML = `
            <span class="upload-icon" style="color: var(--primary-500);">✓</span>
            <p class="upload-text" style="color: var(--primary-500);">Image Pasted Successfully!</p>
        `;

        setTimeout(() => {
            uploadPrompt.innerHTML = originalText;
        }, 2000);
    }
}

function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        handlePhotoFile(file);
    }
}

function handlePhotoFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedFoodPhoto = e.target.result;

        // Show preview
        document.getElementById('uploadPrompt').style.display = 'none';
        document.getElementById('photoPreview').style.display = 'block';
        document.getElementById('previewImage').src = e.target.result;
        document.getElementById('analyzePhotoBtn').disabled = false;
    };
    reader.readAsDataURL(file);
}

function removePhoto() {
    uploadedFoodPhoto = null;
    document.getElementById('uploadPrompt').style.display = 'block';
    document.getElementById('photoPreview').style.display = 'none';
    document.getElementById('previewImage').src = '';
    document.getElementById('foodPhotoInput').value = '';
    document.getElementById('analyzePhotoBtn').disabled = true;
}

// TensorFlow.js Model
let mobilenetModel = null;
let isModelLoading = false;

// Load MobileNet model
async function loadMobileNetModel() {
    if (mobilenetModel) return mobilenetModel;
    if (isModelLoading) {
        // Wait for model to finish loading
        while (isModelLoading) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
        return mobilenetModel;
    }

    try {
        isModelLoading = true;
        console.log('Loading MobileNet model...');
        mobilenetModel = await mobilenet.load();
        console.log('MobileNet model loaded successfully');
        isModelLoading = false;
        return mobilenetModel;
    } catch (error) {
        console.error('Error loading model:', error);
        isModelLoading = false;
        return null;
    }
}

async function analyzeMealFromPhoto() {
    if (!uploadedFoodPhoto) {
        alert('Please upload a photo first');
        return;
    }

    const analyzeBtn = document.getElementById('analyzePhotoBtn');
    const originalText = analyzeBtn.innerHTML;

    try {
        // Show loading state
        analyzeBtn.innerHTML = '<span>🔄 Analyzing with AI...</span>';
        analyzeBtn.disabled = true;

        // Load model if not already loaded
        const model = await loadMobileNetModel();
        if (!model) {
            throw new Error('Failed to load AI model');
        }

        // Get the image element
        const imgElement = document.getElementById('previewImage');

        // Classify the image
        console.log('Classifying image...');
        const predictions = await model.classify(imgElement);
        console.log('Predictions:', predictions);

        // Map predictions to food items
        const detectedFoods = mapPredictionsToFoods(predictions);

        // Get meal details
        const mealType = document.getElementById('mealTypePhoto').value;
        const portionSize = document.getElementById('portionSizePhoto').value;

        // Analyze the detected foods
        const analysis = analyzeFoodItems(detectedFoods, mealType, portionSize);

        // Display results with photo
        displayMealAnalysisWithPhoto(analysis, uploadedFoodPhoto, detectedFoods);

    } catch (error) {
        console.error('Error analyzing photo:', error);
        alert('Error analyzing photo. Please try again or use text input instead.');
    } finally {
        analyzeBtn.innerHTML = originalText;
        analyzeBtn.disabled = false;
    }
}

function mapPredictionsToFoods(predictions) {
    // Map MobileNet predictions to our food database
    const detectedFoods = [];

    predictions.forEach(pred => {
        const className = pred.className.toLowerCase();
        const confidence = pred.probability;

        // Only include predictions with >20% confidence
        if (confidence < 0.2) return;

        // Map common food-related predictions to our categories
        let foodCategory = 'unknown';
        let foodName = className;

        // Healthy foods mapping
        if (className.includes('salad') || className.includes('broccoli') ||
            className.includes('vegetable') || className.includes('fruit') ||
            className.includes('apple') || className.includes('banana') ||
            className.includes('orange') || className.includes('carrot')) {
            foodCategory = 'healthy';
            foodName = className.split(',')[0]; // Take first word
        }
        // Grains and healthy carbs
        else if (className.includes('rice') || className.includes('bread') ||
            className.includes('pasta') || className.includes('noodle')) {
            foodCategory = 'moderate';
            foodName = className.split(',')[0];
        }
        // Proteins
        else if (className.includes('chicken') || className.includes('fish') ||
            className.includes('meat') || className.includes('egg')) {
            foodCategory = 'moderate';
            foodName = className.split(',')[0];
        }
        // Unhealthy foods
        else if (className.includes('pizza') || className.includes('burger') ||
            className.includes('fries') || className.includes('hot dog') ||
            className.includes('ice cream') || className.includes('cake') ||
            className.includes('donut') || className.includes('candy')) {
            foodCategory = 'harmful';
            foodName = className.split(',')[0];
        }
        // Beverages
        else if (className.includes('coffee') || className.includes('tea') ||
            className.includes('cup') || className.includes('mug')) {
            foodCategory = 'moderate';
            foodName = 'beverage';
        }
        // Default to moderate if food-related
        else if (className.includes('plate') || className.includes('bowl') ||
            className.includes('food') || className.includes('dish')) {
            foodCategory = 'moderate';
            foodName = 'mixed dish';
        }

        if (foodCategory !== 'unknown') {
            detectedFoods.push({
                name: foodName.charAt(0).toUpperCase() + foodName.slice(1),
                category: foodCategory,
                confidence: (confidence * 100).toFixed(1)
            });
        }
    });

    // If no food detected, add a generic entry
    if (detectedFoods.length === 0) {
        detectedFoods.push({
            name: predictions[0].className.split(',')[0],
            category: 'moderate',
            confidence: (predictions[0].probability * 100).toFixed(1)
        });
    }

    return detectedFoods;
}

function analyzeFoodItems(detectedFoods, mealType, portionSize) {
    // Calculate nutrition and healthiness based on detected foods
    let healthyCount = 0;
    let moderateCount = 0;
    let harmfulCount = 0;

    detectedFoods.forEach(food => {
        if (food.category === 'healthy') healthyCount++;
        else if (food.category === 'moderate') moderateCount++;
        else if (food.category === 'harmful') harmfulCount++;
    });

    const totalFoods = detectedFoods.length;
    const healthinessScore = Math.round(
        ((healthyCount * 100) + (moderateCount * 60) + (harmfulCount * 20)) / totalFoods
    );

    // Portion size multiplier
    const portionMultiplier = portionSize === 'small' ? 0.8 : portionSize === 'large' ? 1.2 : 1.0;

    // Estimate calories
    const baseCalories = (healthyCount * 150) + (moderateCount * 250) + (harmfulCount * 400);
    const calories = Math.round(baseCalories * portionMultiplier);

    return {
        healthinessScore,
        calories,
        protein: Math.round(calories * 0.2 / 4),
        carbs: Math.round(calories * 0.5 / 4),
        fats: Math.round(calories * 0.3 / 9),
        detectedFoods,
        mealType,
        portionSize
    };
}

function displayMealAnalysisWithPhoto(analysis, photoUrl, detectedFoods) {
    const resultsCard = document.getElementById('mealFeedbackResults');
    const content = document.getElementById('mealAnalysisContent');

    let healthColor = analysis.healthinessScore >= 70 ? '#10b981' :
        analysis.healthinessScore >= 40 ? '#f59e0b' : '#ef4444';

    let html = `
        <div style="margin-bottom: 1.5rem;">
            <img src="${photoUrl}" alt="Your meal" style="width: 100%; max-width: 500px; border-radius: 0.75rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        </div>
        
        <div style="margin-bottom: 1.5rem; padding: 1rem; background: linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(139, 92, 246, 0.05)); border-radius: 0.75rem; border-left: 4px solid #a855f7;">
            <strong style="font-size: 1.1rem;">🤖 AI Detection Results</strong>
            <p style="margin: 0.5rem 0 0 0; color: var(--text-secondary); font-size: 0.9rem;">
                Analyzed using TensorFlow.js MobileNet model
            </p>
        </div>
        
        <div class="nutrition-info">
            <div class="nutrition-item">
                <span class="nutrition-value" style="color: ${healthColor};">${analysis.healthinessScore}%</span>
                <span class="nutrition-label">Healthiness</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.calories}</span>
                <span class="nutrition-label">Calories</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.protein}g</span>
                <span class="nutrition-label">Protein</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.fats}g</span>
                <span class="nutrition-label">Fats</span>
            </div>
        </div>
        
        <div style="margin-top: 1.5rem;">
            <h4>🔍 Detected Food Items:</h4>
            <div class="food-items-grid" style="display: grid; gap: 0.75rem; margin-top: 1rem;">
    `;

    detectedFoods.forEach(food => {
        const categoryColor = food.category === 'healthy' ? '#10b981' :
            food.category === 'moderate' ? '#f59e0b' : '#ef4444';
        const categoryBg = food.category === 'healthy' ? 'rgba(16, 185, 129, 0.1)' :
            food.category === 'moderate' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)';
        const categoryIcon = food.category === 'healthy' ? '✅' :
            food.category === 'moderate' ? '⚠️' : '❌';

        html += `
            <div style="padding: 0.875rem; background: ${categoryBg}; border-radius: 0.5rem; border-left: 3px solid ${categoryColor}; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong style="color: ${categoryColor};">${categoryIcon} ${food.name}</strong>
                    <p style="margin: 0.25rem 0 0 0; font-size: 0.85rem; color: var(--text-secondary);">
                        ${food.category.charAt(0).toUpperCase() + food.category.slice(1)}
                    </p>
                </div>
                <div style="text-align: right;">
                    <span style="font-size: 0.85rem; font-weight: 600; color: ${categoryColor};">
                        ${food.confidence}% confident
                    </span>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
        
        <div style="margin-top: 1.5rem; padding: 1rem; background: ${analysis.healthinessScore >= 70 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)'}; border-radius: 0.75rem;">
            <strong>💡 AI Feedback:</strong>
            <p style="margin: 0.5rem 0 0 0; line-height: 1.6;">
                ${analysis.healthinessScore >= 70 ?
            '✅ Great meal choice! Your meal contains mostly healthy foods. Keep it up!' :
            analysis.healthinessScore >= 40 ?
                '⚠️ Moderate meal. Try to include more vegetables and reduce processed foods.' :
                '❌ This meal could be healthier. Consider replacing unhealthy items with vegetables, fruits, and whole grains.'}
            </p>
        </div>
    `;

    content.innerHTML = html;
    resultsCard.style.display = 'block';
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function recognizeFoodFromImage() {
    // Simulated AI food recognition - In production, this would use a real AI API like Google Vision, Clarifai, or a custom model
    // For demo purposes, we'll return a random combination of foods
    const possibleMeals = [
        ['2 roti', 'dal', 'rice', 'vegetable curry', 'salad'],
        ['idli', 'sambar', 'coconut chutney'],
        ['dosa', 'potato curry', 'sambar'],
        ['rice', 'dal', 'paneer curry', 'salad', 'curd'],
        ['paratha', 'curd', 'pickle'],
        ['upma', 'coconut chutney', 'banana'],
        ['poha', 'peanuts', 'lemon'],
        ['sandwich', 'chips', 'tomato'],
        ['pasta', 'garlic bread'],
        ['pizza', 'salad'],
        ['burger', 'fries'],
        ['chicken curry', 'rice', 'salad'],
        ['fish curry', 'rice', 'vegetables'],
        ['egg curry', '2 roti', 'salad'],
        ['oats', 'banana', 'nuts', 'milk'],
        ['fruit salad', 'yogurt', 'nuts']
    ];

    // Return a random meal combination
    return possibleMeals[Math.floor(Math.random() * possibleMeals.length)];
}

let isRecording = false;
let recognition = null;

// Initialize Speech Recognition
function initializeSpeechRecognition() {
    // Check if browser supports Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        console.warn('Speech Recognition not supported in this browser');
        return null;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-IN'; // Indian English for better recognition of Indian food names

    recognition.onstart = function () {
        console.log('Voice recognition started');
        isRecording = true;
        const voiceBtn = document.getElementById('voiceBtn');
        const voiceStatus = document.getElementById('voiceStatus');
        if (voiceBtn && voiceStatus) {
            voiceBtn.classList.add('recording');
            voiceStatus.textContent = 'Listening... Speak now';
        }
    };

    recognition.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        console.log('Recognized:', transcript);

        // Set the transcript to the meal description field
        document.getElementById('mealDescription').value = transcript;

        // Show success message
        const voiceStatus = document.getElementById('voiceStatus');
        if (voiceStatus) {
            voiceStatus.textContent = 'Got it! Click to record again';
        }

        // Switch to text input method to show the result
        setTimeout(() => {
            document.querySelector('.input-method[data-method="text"]').click();

            // Auto-analyze after a short delay
            setTimeout(() => {
                analyzeMeal();
            }, 500);
        }, 1000);
    };

    recognition.onerror = function (event) {
        console.error('Speech recognition error:', event.error);
        const voiceStatus = document.getElementById('voiceStatus');

        let errorMessage = 'Error occurred. Click to try again';
        if (event.error === 'no-speech') {
            errorMessage = 'No speech detected. Click to try again';
        } else if (event.error === 'not-allowed') {
            errorMessage = 'Microphone access denied. Please allow microphone access';
        } else if (event.error === 'network') {
            errorMessage = 'Network error. Check your connection';
        }

        if (voiceStatus) {
            voiceStatus.textContent = errorMessage;
        }

        stopVoiceRecording();
    };

    recognition.onend = function () {
        console.log('Voice recognition ended');
        stopVoiceRecording();
    };

    return recognition;
}

function toggleVoiceRecording() {
    if (!recognition) {
        recognition = initializeSpeechRecognition();
        if (!recognition) {
            alert('Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
            return;
        }
    }

    if (!isRecording) {
        try {
            recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
            alert('Could not start voice recognition. Please try again.');
        }
    } else {
        recognition.stop();
    }
}

function stopVoiceRecording() {
    isRecording = false;
    const voiceBtn = document.getElementById('voiceBtn');
    const voiceStatus = document.getElementById('voiceStatus');

    if (voiceBtn) {
        voiceBtn.classList.remove('recording');
    }
    if (voiceStatus) {
        voiceStatus.textContent = 'Click to Start Recording';
    }
}

function analyzeMeal() {
    const description = document.getElementById('mealDescription').value.trim();
    const mealType = document.getElementById('mealType').value;
    const portionSize = document.getElementById('portionSize').value;

    if (!description) {
        alert('Please describe your meal');
        return;
    }

    // AI-powered meal analysis
    const analysis = performMealAnalysis(description, mealType, portionSize);
    displayMealFeedback(analysis);
}

function performMealAnalysis(description, mealType, portionSize) {
    // Simulated AI analysis with color-coded food categorization
    const lowerDesc = description.toLowerCase();

    // Food database with health categorization
    const foodDatabase = {
        // GREEN - Healthy and Required
        healthy: {
            'salad': { calories: 30, protein: 2, carbs: 5, fats: 0, fiber: 3, icon: '🥗' },
            'dal': { calories: 150, protein: 12, carbs: 20, fats: 2, fiber: 8, icon: '🍲' },
            'vegetables': { calories: 100, protein: 3, carbs: 10, fats: 1, fiber: 5, icon: '🥦' },
            'sabzi': { calories: 100, protein: 3, carbs: 10, fats: 1, fiber: 5, icon: '🥬' },
            'spinach': { calories: 50, protein: 5, carbs: 7, fats: 0, fiber: 4, icon: '🥬' },
            'palak': { calories: 50, protein: 5, carbs: 7, fats: 0, fiber: 4, icon: '🥬' },
            'broccoli': { calories: 55, protein: 4, carbs: 11, fats: 0, fiber: 5, icon: '🥦' },
            'sprouts': { calories: 80, protein: 8, carbs: 12, fats: 1, fiber: 6, icon: '🌱' },
            'cucumber': { calories: 15, protein: 1, carbs: 3, fats: 0, fiber: 1, icon: '🥒' },
            'tomato': { calories: 20, protein: 1, carbs: 4, fats: 0, fiber: 1, icon: '🍅' },
            'curd': { calories: 100, protein: 6, carbs: 8, fats: 4, fiber: 0, icon: '🥛' },
            'yogurt': { calories: 100, protein: 6, carbs: 8, fats: 4, fiber: 0, icon: '🥛' },
            'buttermilk': { calories: 40, protein: 2, carbs: 5, fats: 1, fiber: 0, icon: '🥛' },
            'fruit': { calories: 60, protein: 1, carbs: 15, fats: 0, fiber: 3, icon: '🍎' },
            'apple': { calories: 95, protein: 0, carbs: 25, fats: 0, fiber: 4, icon: '🍎' },
            'banana': { calories: 105, protein: 1, carbs: 27, fats: 0, fiber: 3, icon: '🍌' },
            'nuts': { calories: 160, protein: 6, carbs: 6, fats: 14, fiber: 3, icon: '🥜' },
            'almonds': { calories: 160, protein: 6, carbs: 6, fats: 14, fiber: 3, icon: '🥜' },
            'oats': { calories: 150, protein: 5, carbs: 27, fats: 3, fiber: 4, icon: '🥣' },
            'quinoa': { calories: 120, protein: 4, carbs: 21, fats: 2, fiber: 3, icon: '🌾' },
            'brown rice': { calories: 110, protein: 3, carbs: 23, fats: 1, fiber: 2, icon: '🍚' },
            'egg': { calories: 70, protein: 6, carbs: 1, fats: 5, fiber: 0, icon: '🥚' },
            'chicken': { calories: 165, protein: 31, carbs: 0, fats: 4, fiber: 0, icon: '🍗' },
            'fish': { calories: 140, protein: 28, carbs: 0, fats: 3, fiber: 0, icon: '🐟' },
            'tofu': { calories: 80, protein: 8, carbs: 2, fats: 5, fiber: 1, icon: '🧈' }
        },
        // ORANGE - Moderate (fine in small quantities)
        moderate: {
            'roti': { calories: 80, protein: 3, carbs: 15, fats: 2, fiber: 2, icon: '🫓', perItem: true },
            'chapati': { calories: 80, protein: 3, carbs: 15, fats: 2, fiber: 2, icon: '🫓', perItem: true },
            'rice': { calories: 200, protein: 4, carbs: 45, fats: 0, fiber: 1, icon: '🍚' },
            'white rice': { calories: 200, protein: 4, carbs: 45, fats: 0, fiber: 1, icon: '🍚' },
            'paneer': { calories: 200, protein: 18, carbs: 3, fats: 15, fiber: 0, icon: '🧀' },
            'cheese': { calories: 200, protein: 18, carbs: 3, fats: 15, fiber: 0, icon: '🧀' },
            'potato': { calories: 130, protein: 3, carbs: 30, fats: 0, fiber: 2, icon: '🥔' },
            'aloo': { calories: 130, protein: 3, carbs: 30, fats: 0, fiber: 2, icon: '🥔' },
            'bread': { calories: 80, protein: 3, carbs: 15, fats: 1, fiber: 1, icon: '🍞' },
            'paratha': { calories: 150, protein: 4, carbs: 20, fats: 6, fiber: 2, icon: '🫓' },
            'idli': { calories: 40, protein: 2, carbs: 8, fats: 0, fiber: 1, icon: '⚪', perItem: true },
            'dosa': { calories: 120, protein: 3, carbs: 20, fats: 3, fiber: 1, icon: '🥞' },
            'upma': { calories: 150, protein: 4, carbs: 25, fats: 4, fiber: 2, icon: '🥣' },
            'poha': { calories: 180, protein: 3, carbs: 30, fats: 5, fiber: 2, icon: '🍚' }
        },
        // RED - Harmful (should avoid or minimize)
        harmful: {
            'fried': { calories: 250, protein: 3, carbs: 20, fats: 18, fiber: 0, icon: '🍟' },
            'pakora': { calories: 200, protein: 4, carbs: 15, fats: 14, fiber: 1, icon: '🍤' },
            'samosa': { calories: 250, protein: 5, carbs: 25, fats: 15, fiber: 2, icon: '🥟' },
            'pizza': { calories: 285, protein: 12, carbs: 36, fats: 10, fiber: 2, icon: '🍕' },
            'burger': { calories: 350, protein: 15, carbs: 40, fats: 15, fiber: 2, icon: '🍔' },
            'chips': { calories: 150, protein: 2, carbs: 15, fats: 10, fiber: 1, icon: '🍟' },
            'biscuit': { calories: 50, protein: 1, carbs: 7, fats: 2, fiber: 0, icon: '🍪', perItem: true },
            'cookie': { calories: 50, protein: 1, carbs: 7, fats: 2, fiber: 0, icon: '🍪', perItem: true },
            'cake': { calories: 250, protein: 3, carbs: 35, fats: 12, fiber: 0, icon: '🍰' },
            'pastry': { calories: 280, protein: 4, carbs: 38, fats: 13, fiber: 1, icon: '🥐' },
            'chocolate': { calories: 150, protein: 2, carbs: 17, fats: 9, fiber: 1, icon: '🍫' },
            'candy': { calories: 100, protein: 0, carbs: 25, fats: 0, fiber: 0, icon: '🍬' },
            'soda': { calories: 140, protein: 0, carbs: 39, fats: 0, fiber: 0, icon: '🥤' },
            'ice cream': { calories: 200, protein: 3, carbs: 24, fats: 11, fiber: 0, icon: '🍦' },
            'jalebi': { calories: 150, protein: 1, carbs: 28, fats: 5, fiber: 0, icon: '🍩' },
            'gulab jamun': { calories: 175, protein: 2, carbs: 30, fats: 6, fiber: 0, icon: '🍡' },
            'puri': { calories: 120, protein: 2, carbs: 12, fats: 8, fiber: 1, icon: '🫓', perItem: true }
        }
    };

    // Analyze the meal description
    let estimatedCalories = 0;
    let protein = 0;
    let carbs = 0;
    let fats = 0;
    let fiber = 0;

    const detectedFoods = {
        healthy: [],
        moderate: [],
        harmful: []
    };

    // Check for each food item in the description
    Object.entries(foodDatabase).forEach(([category, foods]) => {
        Object.entries(foods).forEach(([foodName, nutrition]) => {
            if (lowerDesc.includes(foodName)) {
                let quantity = 1;

                // Try to extract quantity for items that have perItem flag
                if (nutrition.perItem) {
                    const regex = new RegExp(`(\\d+)\\s*${foodName}`, 'i');
                    const match = lowerDesc.match(regex);
                    if (match) {
                        quantity = parseInt(match[1]);
                    }
                }

                // Calculate nutrition
                estimatedCalories += nutrition.calories * quantity;
                protein += nutrition.protein * quantity;
                carbs += nutrition.carbs * quantity;
                fats += nutrition.fats * quantity;
                fiber += nutrition.fiber * quantity;

                // Add to detected foods
                detectedFoods[category].push({
                    name: foodName.charAt(0).toUpperCase() + foodName.slice(1),
                    icon: nutrition.icon,
                    quantity: quantity > 1 ? quantity : null,
                    calories: Math.round(nutrition.calories * quantity),
                    protein: Math.round(nutrition.protein * quantity),
                    category: category
                });
            }
        });
    });

    // Adjust for portion size
    const portionMultiplier = { small: 0.8, medium: 1, large: 1.3 };
    estimatedCalories *= portionMultiplier[portionSize];
    protein *= portionMultiplier[portionSize];
    carbs *= portionMultiplier[portionSize];
    fats *= portionMultiplier[portionSize];
    fiber *= portionMultiplier[portionSize];

    // Generate overall feedback
    const feedback = [];
    const improvements = [];

    // Check balance
    const healthyCount = detectedFoods.healthy.length;
    const harmfulCount = detectedFoods.harmful.length;
    const moderateCount = detectedFoods.moderate.length;

    if (healthyCount > harmfulCount + moderateCount) {
        feedback.push('✅ Excellent! Your meal is well-balanced with healthy foods');
    } else if (harmfulCount > 0) {
        feedback.push('⚠️ Your meal contains unhealthy items that should be avoided');
        improvements.push('Replace harmful foods with healthier alternatives');
    }

    if (protein < 15) {
        improvements.push('Add more protein sources like dal, paneer, eggs, or chicken');
    }

    if (fiber < 5) {
        improvements.push('Include more vegetables, salads, and whole grains for fiber');
    }

    if (healthyCount === 0) {
        improvements.push('Add at least 2-3 healthy items like vegetables, dal, or salad');
    }

    // Healthiness score
    let score = 50;
    score += healthyCount * 10;
    score -= harmfulCount * 15;
    score += moderateCount * 3;
    if (protein >= 15) score += 10;
    if (fiber >= 5) score += 10;
    score = Math.max(0, Math.min(100, score)); // Clamp between 0-100

    return {
        calories: Math.round(estimatedCalories),
        protein: Math.round(protein),
        carbs: Math.round(carbs),
        fats: Math.round(fats),
        fiber: Math.round(fiber),
        score,
        feedback,
        improvements,
        mealType,
        detectedFoods
    };
}

function displayMealFeedback(analysis) {
    const resultsCard = document.getElementById('mealFeedbackResults');
    const content = document.getElementById('mealAnalysisContent');

    let scoreColor = 'var(--primary-500)';
    if (analysis.score < 60) scoreColor = '#ef4444';
    else if (analysis.score < 80) scoreColor = '#fbbf24';

    let html = '';

    // Show uploaded photo if available
    if (analysis.photoUrl) {
        html += `
            <div style="text-align: center; margin-bottom: 2rem;">
                <img src="${analysis.photoUrl}" alt="Your meal" style="max-width: 100%; max-height: 300px; border-radius: 1rem; box-shadow: var(--shadow-lg);">
                <p style="margin-top: 0.5rem; color: var(--text-tertiary); font-size: 0.9rem;">AI-Analyzed Food Image</p>
            </div>
        `;
    }

    html += `
        <div style="text-align: center; margin-bottom: 2rem;">
            <div style="font-size: 3rem; font-weight: 800; color: ${scoreColor};">
                ${analysis.score}/100
            </div>
            <div style="color: var(--text-secondary);">Health Score</div>
        </div>
    `;

    // Display color-coded food items
    const { detectedFoods } = analysis;

    if (detectedFoods.healthy.length > 0) {
        html += `
            <div class="meal-card" style="background: rgba(16, 185, 129, 0.15); border-left: 4px solid #10b981;">
                <h4 style="color: #10b981; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.5rem;">✅</span> Healthy Foods (Keep Eating!)
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.75rem; margin-top: 1rem;">
        `;

        detectedFoods.healthy.forEach(food => {
            html += `
                <div style="background: rgba(16, 185, 129, 0.1); padding: 0.75rem; border-radius: 0.5rem; border: 1px solid rgba(16, 185, 129, 0.3);">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                        <span style="font-size: 1.5rem;">${food.icon}</span>
                        <strong style="color: #10b981;">${food.name}${food.quantity ? ` (${food.quantity})` : ''}</strong>
                    </div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">
                        ${food.calories} cal | ${food.protein}g protein
                    </div>
                </div>
            `;
        });

        html += `
                </div>
                <p style="margin-top: 1rem; color: #10b981; font-size: 0.9rem;">
                    <strong>💚 Great choice!</strong> These foods are nutritious and essential for your health.
                </p>
            </div>
        `;
    }

    if (detectedFoods.moderate.length > 0) {
        html += `
            <div class="meal-card" style="background: rgba(251, 191, 36, 0.15); border-left: 4px solid #fbbf24;">
                <h4 style="color: #fbbf24; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.5rem;">⚠️</span> Moderate Foods (Eat in Small Quantities)
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.75rem; margin-top: 1rem;">
        `;

        detectedFoods.moderate.forEach(food => {
            html += `
                <div style="background: rgba(251, 191, 36, 0.1); padding: 0.75rem; border-radius: 0.5rem; border: 1px solid rgba(251, 191, 36, 0.3);">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                        <span style="font-size: 1.5rem;">${food.icon}</span>
                        <strong style="color: #fbbf24;">${food.name}${food.quantity ? ` (${food.quantity})` : ''}</strong>
                    </div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">
                        ${food.calories} cal | ${food.protein}g protein
                    </div>
                </div>
            `;
        });

        html += `
                </div>
                <p style="margin-top: 1rem; color: #fbbf24; font-size: 0.9rem;">
                    <strong>🧡 Okay in moderation!</strong> These foods are fine but should be consumed in controlled portions.
                </p>
            </div>
        `;
    }

    if (detectedFoods.harmful.length > 0) {
        html += `
            <div class="meal-card" style="background: rgba(239, 68, 68, 0.15); border-left: 4px solid #ef4444;">
                <h4 style="color: #ef4444; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.5rem;">❌</span> Harmful Foods (Avoid or Minimize)
                </h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.75rem; margin-top: 1rem;">
        `;

        detectedFoods.harmful.forEach(food => {
            html += `
                <div style="background: rgba(239, 68, 68, 0.1); padding: 0.75rem; border-radius: 0.5rem; border: 1px solid rgba(239, 68, 68, 0.3);">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                        <span style="font-size: 1.5rem;">${food.icon}</span>
                        <strong style="color: #ef4444;">${food.name}${food.quantity ? ` (${food.quantity})` : ''}</strong>
                    </div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">
                        ${food.calories} cal | ${food.protein}g protein
                    </div>
                </div>
            `;
        });

        html += `
                </div>
                <p style="margin-top: 1rem; color: #ef4444; font-size: 0.9rem;">
                    <strong>❤️ Try to avoid!</strong> These foods can negatively impact your health goals.
                </p>
            </div>
        `;
    }

    // Overall nutrition info
    html += `
        <div class="nutrition-info" style="margin-top: 1.5rem;">
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.calories}</span>
                <span class="nutrition-label">Calories</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.protein}g</span>
                <span class="nutrition-label">Protein</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.carbs}g</span>
                <span class="nutrition-label">Carbs</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.fats}g</span>
                <span class="nutrition-label">Fats</span>
            </div>
            <div class="nutrition-item">
                <span class="nutrition-value">${analysis.fiber}g</span>
                <span class="nutrition-label">Fiber</span>
            </div>
        </div>
    `;

    // AI Feedback
    if (analysis.feedback.length > 0) {
        html += `
            <div class="meal-card" style="margin-top: 1.5rem;">
                <h4>AI Feedback</h4>
                <ul class="meal-items">
        `;

        analysis.feedback.forEach(item => {
            html += `<li>${item}</li>`;
        });

        html += `</ul></div>`;
    }

    // Improvements
    if (analysis.improvements.length > 0) {
        html += `
            <div class="meal-card" style="background: rgba(168, 85, 247, 0.1); border-left-color: #a855f7;">
                <h4 style="color: #a855f7;">💡 Suggestions for Improvement</h4>
                <ul class="meal-items">
        `;

        analysis.improvements.forEach(item => {
            html += `<li>${item}</li>`;
        });

        html += `</ul></div>`;
    }

    content.innerHTML = html;
    resultsCard.style.display = 'block';
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
