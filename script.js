// menu responsivo hamburguer
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// gráfico de produtividade e redução de emissões (exemplo)
const ctx = document.getElementById('prodChart').getContext('2d');
new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['2018', '2019', '2020', '2021', '2022', '2023'],
        datasets: [
            {
                label: 'Produtividade (ton/ha) média soja',
                data: [3.1, 3.3, 3.5, 3.6, 3.8, 4.0],
                backgroundColor: '#4c9f70',
                borderRadius: 10,
            },
            {
                label: 'Redução de emissões (kg CO₂eq/ha)',
                data: [100, 95, 88, 79, 70, 62],
                backgroundColor: '#c9e265',
                borderRadius: 10,
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { position: 'top' }
        }
    }
});

// ---------- QUIZ ----------
const quizOptions = document.querySelectorAll('.quiz-option');
const userSelections = {0: null, 1: null, 2: null};

quizOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
        const qIndex = parseInt(opt.getAttribute('data-q'));
        const value = parseInt(opt.getAttribute('data-val'));
        userSelections[qIndex] = value;
        // estilizar seleção
        const parentDiv = opt.parentNode;
        const siblings = parentDiv.querySelectorAll('.quiz-option');
        siblings.forEach(sib => {
            if (sib.getAttribute('data-q') == qIndex) {
                sib.classList.remove('selected');
            }
        });
        opt.classList.add('selected');
    });
});

document.getElementById('submitQuiz').addEventListener('click', () => {
    const respostasCorretas = [1, 1, 1]; // ILPF, Irrigação inteligente, Biogás/solar
    let acertos = 0;
    for (let i = 0; i <= 2; i++) {
        if (userSelections[i] === respostasCorretas[i]) acertos++;
    }
    let feedbackMsg = `Você acertou ${acertos} de 3 questões. `;
    if (acertos === 3) feedbackMsg += "Parabéns! Você conhece práticas sustentáveis! 🌟";
    else if (acertos >= 1) feedbackMsg += "Que tal explorar mais sobre ILPF, irrigação inteligente e energias renováveis? 🌱";
    else feedbackMsg += "Acompanhe nosso conteúdo para aprender sobre agricultura regenerativa! 💚";
    document.getElementById('quizFeedback').innerHTML = `<i class="fas fa-check-circle"></i> ${feedbackMsg}`;
});

// Calculadora de impacto ambiental simples (emissões CO2 + consumo água)
function calcularImpacto() {
    let area = parseFloat(document.getElementById('area').value);
    let aguaPorHa = parseFloat(document.getElementById('agua').value);
    let dieselPorHa = parseFloat(document.getElementById('combustivel').value);
    if (isNaN(area)) area = 0;
    if (isNaN(aguaPorHa)) aguaPorHa = 0;
    if (isNaN(dieselPorHa)) dieselPorHa = 0;
    const totalAgua = area * aguaPorHa; // m³
    const emissaoDiesel = dieselPorHa * area * 2.68; // kg CO2 por litro diesel aprox
    const pegadaCarbono = emissaoDiesel; // simplificado sem fertilizantes
    const resultadoHTML = `<strong>🌍 Estimativa anual:</strong><br>
                            💧 Consumo total de água: ${totalAgua.toFixed(0)} m³<br>
                            🌫️ Emissões de CO₂ (diesel): ${pegadaCarbono.toFixed(0)} kg CO₂eq<br>
                            📉 Dica: tecnologias como energia solar + irrigação inteligente reduzem impacto em até 40%.`;
    document.getElementById('impactoResult').innerHTML = resultadoHTML;
}
document.getElementById('calcImpacto').addEventListener('click', calcularImpacto);
calcularImpacto(); // inicializa com valores padrão

// Formulário de contato (simulação)
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    if (!nome || !email || !mensagem) {
        formFeedback.innerHTML = '<div class="feedback" style="background:#ffe6e6;">❌ Preencha todos os campos.</div>';
        return;
    }
    formFeedback.innerHTML = '<div class="feedback" style="background:#e0f2e9;">✅ Mensagem enviada com sucesso! Agradecemos pela participação. 🌾</div>';
    contactForm.reset();
    setTimeout(() => { formFeedback.innerHTML = ''; }, 4000);
});

// navegação suave + efeito
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                if (navLinks.classList.contains('active')) navLinks.classList.remove('active');
            }
        }
    });
});
