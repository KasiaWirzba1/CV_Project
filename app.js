let currentTheme = 'bio';
let currentPath = null;


function choosePath(theme) {
    currentPath = theme;
    currentTheme = theme;
    document.getElementById('introScreen').style.display = 'none';
    document.getElementById('mainNav').classList.add('show');
    document.getElementById('mainContent').classList.add('show');

    if (theme === 'bio') {
        document.body.className = 'bio-theme';
        showBioContent();
    } else {
        document.body.className = 'cs-theme';
        showCSContent();
    }
}

function toggleTheme() {
    // Change to the other path
    if (currentPath === 'bio') {
        currentPath = 'cs';
        currentTheme = 'cs';
        document.body.className = 'cs-theme';
        showCSContent();
    } else {
        currentPath = 'bio';
        currentTheme = 'bio';
        document.body.className = 'bio-theme';
        showBioContent();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Konfetti effect
function launchConfetti() {
    const colors = currentTheme === 'bio'
        ? ['#14ffec', '#7cebc4', '#0d7377', '#a8e6cf', '#6bc5b8']
        : ['#00ff88', '#0088ff', '#667eea', '#764ba2', '#3498db'];

    const confettiCount = 150;
    const container = document.body;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.3 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }, i * 10);
    }
}

function showBioContent() {
    // Update profile image with GIF
    document.querySelector('#about .profile-img').innerHTML = `
    <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHI1dHlxM2VoYWgzODVjbzRwbDMwYXBmY2xvZTRrNXducnFmdnR6dSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/iNQ2cIve8rUqI/giphy.gif" 
         alt="Biology GIF" 
         style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
`;
    // Update About section
    document.querySelector('#about .about-text').innerHTML = `
        <p>
            Jestem absolwentką biotechnologii, a także studentką informatyki. Są to dwie dziedziny, które
            wydają się odległe, jednak w dzisiejszym świecie coraz bardziej się przenikają. Fascynuje mnie 
            połączenie nauki o życiu z możliwościami jakie daje technologia.
        </p>
        <p style="margin-top: 20px;">
            Moja praca koncentruje się na biologii molekularnej, inżynierii genetycznej oraz
            analizie danych biologicznych. Uwielbiam moment, kiedy skomplikowane dane zaczynają
            opowiadać historię o procesach zachodzących w żywych organizmach.
        </p>
        <p style="margin-top: 20px;">
            <strong>Umiejętności:</strong> Biologia molekularna, PCR, Elektroforeza, Mikroskopia,
            Kultury komórkowe, Analiza sekwencji DNA/RNA, Klonowanie, Western Blot, Bioinformatyka
        </p>
    `;

    // Update Experience section
    document.getElementById('experience').innerHTML = `
        <h2>Doświadczenie - Biotechnologia</h2>
        <div class="experience-item">
            <h3>Staż w Laboratorium Biologii Molekularnej</h3>
            <p class="date">Czerwiec 2023 - Wrzesień 2023</p>
            <p>
                Praca z technikami PCR, elektroforeza DNA, analiza sekwencji genetycznych.
                Udział w projekcie badawczym dotyczącym ekspresji genów u roślin.
                Izolacja RNA i analiza ekspresji genów metodą RT-qPCR.
            </p>
        </div>

        <div class="experience-item">
            <h3>Asystent Badawczy - Projekt NGS</h3>
            <p class="date">Październik 2023 - Styczeń 2024</p>
            <p>
                Przygotowanie bibliotek do sekwencjonowania nowej generacji (NGS).
                Analiza wyników sekwencjonowania genomu bakteryjnego.
                Identyfikacja wariantów genetycznych i mutacji.
            </p>
        </div>

        <div class="experience-item">
            <h3>Praktyki - Laboratorium Mikrobiologii</h3>
            <p class="date">Luty 2024 - Maj 2024</p>
            <p>
                Hodowla szczepów bakteryjnych, izolacja plazmidów, transformacja bakterii.
                Weryfikacja klonów metodą PCR i sekwencjonowania Sangera.
                Prowadzenie dokumentacji laboratoryjnej zgodnie z GLP.
            </p>
        </div>

        <div class="experience-item">
            <h3>Wolontariat - Ogród Botaniczny</h3>
            <p class="date">Czerwiec 2024 - Sierpień 2024</p>
            <p>
                Pomoc w projekcie zachowania zagrożonych gatunków roślin.
                Izolacja DNA roślinnego, genotypowanie markerami molekularnymi.
                Edukacja zwiedzających na temat biotechnologii roślin.
            </p>
        </div>
    `;

    // Update Projects section
    document.getElementById('projects').innerHTML = `
        <h2>Projekty - Biotechnologia</h2>

        <div class="project-item">
            <h3>Analiza Polimorfizmu Genów BRCA</h3>
            <p>
                Projekt magisterski poświęcony analizie wariantów genów BRCA1 i BRCA2
                w populacji polskiej. Wykorzystanie technik PCR, sekwencjonowania
                i bioinformatyki do identyfikacji mutacji zwiększających ryzyko raka.
            </p>
        </div>

        <div class="project-item">
            <h3>Klonowanie Genu β-galaktozydazy</h3>
            <p>
                Projekt laboratoryjny obejmujący amplifikację genu lacZ, jego klonowanie
                do wektora ekspresyjnego pET, transformację E. coli i indukcję ekspresji.
                Oczyszczanie białka metodą chromatografii powinowactwa.
            </p>
        </div>

        <div class="project-item">
            <h3>Ocena Wpływu Stresu Soli na Rośliny</h3>
            <p>
                Badanie ekspresji genów odpowiedzi na stres u Arabidopsis thaliana
                w warunkach podwyższonego zasolenia. Analiza poziomu ekspresji genów
                związanych z transportem jonów metodą RT-qPCR.
            </p>
        </div>

        <div class="project-item">
            <h3>Opracowanie Protokołu Izolacji DNA</h3>
            <p>
                Optymalizacja metody izolacji DNA z trudnych materiałów biologicznych
                (kości, zęby, próbki archiwalne). Testowanie różnych bufforów lizujących
                i metod oczyszczania. Zwiększenie wydajności o 40%.
            </p>
        </div>
    `;

    // Update Game section
    document.getElementById('game').innerHTML = `
        <h2>Gra: DNA Matcher</h2>
        <div class="game-container">
            <div class="game-info">
                <p>Dopasuj jak najwięcej par w 30 sekund!</p>
                <div class="game-score">Wynik: <span id="score">0</span></div>
                <div>Czas: <span id="timer">30</span>s</div>
            </div>

            <canvas id="gameCanvas" width="600" height="400"></canvas>

            <div class="game-instructions">
                <h3>Instrukcje:</h3>
                <p>• Kliknij na zasadę, a następnie na jej komplementarną parę</p>
                <p>• A ↔ T (Adenina z Tyminą)</p>
                <p>• G ↔ C (Guanina z Cytozyną)</p>
                <p>• Po dopasowaniu wszystkich 5 par, pojawiają się nowe!</p>
                <p>• Zdobądź jak najwięcej punktów w 30 sekund!</p>
                <button id="startBtn" onclick="startGame()"
                        style="margin-top: 20px; padding: 15px 40px; font-size: 1.2em;
                               background: linear-gradient(135deg, #667eea, #764ba2);
                               border: none; border-radius: 10px; color: white;
                               cursor: pointer; font-weight: bold;">
                    Start Gry
                </button>
            </div>
        </div>
    `;

    // Reinitialize DNA game
    initDNAGame();
}

function showCSContent() {
    // Update profile image with GIF
    document.querySelector('#about .profile-img').innerHTML = `
    <img src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExOTFoYm8wZTk2Y2hqbHlhenV6MTEwMnMweGxhajhtMzB3YjZkM2tneiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VbnUQpnihPSIgIXuZv/giphy.gif" 
         alt="Coding GIF" 
         style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
`;
    // Update About section
    document.querySelector('#about .about-text').innerHTML = `
        <p>
            Jestem programistką z pasją do tworzenia eleganckich rozwiązań dla skomplikowanych
            problemów. Kod to dla mnie forma wyrazu. Swoją szczególną pasję do programowania dzielę
            z powodu bardzo dużego podobieństwa do genetyki. Zarówno organizmy żywe, jak i komputery 
            dzielą się ze sobą złożonością opartą na kodzie.
        </p>
        <p style="margin-top: 20px;">
            Specjalizuję się w analizie danych, w szczególności danych biologicznych. Niedawno 
            zaczęłam swoją przygodę z data science. 
        </p>
        <p style="margin-top: 20px;">
            <strong>Umiejętności:</strong> JavaScript, Python, React, Node.js, SQL, Git,
            Machine Learning, Data Analysis
        </p>
    `;

    // Update Experience section
    document.getElementById('experience').innerHTML = `
        <h2>Doświadczenie - Informatyka</h2>

        <div class="experience-item">
            <h3>Data analysis</h3>
            <p class="date">Lipiec 2025 - Dzisiaj</p>
            <p>
                Praca z danymi wielowymiarowymi oraz ich redukcja z wykorzystaniem algorytmów (UMAP t-SNE).
                Analiza danych w Python (pandas, numpy, matplotlib).
            </p>
        </div>
        
        <div class="experience-item">
            <h3>Tutor Programowania - Uniwersytet</h3>
            <p class="date">Maj 2024 - Obecnie</p>
            <p>
                Prowadzenie zajęć laboratoryjnych z Linuxa.
 
            </p>
        </div>
        
        <div class="experience-item">
            
        </div>

        <div class="experience-item">
            
        </div>

        
    `;

    // Update Projects section
    document.getElementById('projects').innerHTML = `
        <h2>Projekty - Informatyka</h2>

        <div class="project-item">
            <h3>Aplikacja diagnostyczna</h3>
            <p>
                Aplikacja wykorzystująca dane pochodzące z cytometrii przepływowej pacjenta umożliwiająca 
                wczesne wykrycie drobnokomórkowego raka płuc z wykorzystaniem nauczania maszynowego.
            </p>
        </div>

        <div class="project-item">
           
        </div>

        <div class="project-item">
          
        </div>

        <div class="project-item">
          
        </div>
    `;

    // Update Game section
    document.getElementById('game').innerHTML = `
        <h2>Gra: Asteroid Shooter</h2>
        <div class="game-container">
            <div class="game-info">
                <p>Zniszcz wszystkie asteroidy!</p>
                <div class="game-score">Wynik: <span id="score">0</span></div>
                <div>Życia: <span id="lives">3</span></div>
            </div>

            <canvas id="gameCanvas" width="600" height="400"></canvas>

            <!-- Mobile Controls -->
            <div class="mobile-controls" id="mobileControls" style="display: none;">
                <div class="control-row">
                    <button class="control-btn" id="rotateLeftBtn">◄</button>
                    <button class="control-btn" id="thrustBtn">▲</button>
                    <button class="control-btn" id="rotateRightBtn">►</button>
                </div>
                <div class="control-row">
                    <button class="control-btn shoot-btn" id="shootBtn">🔥 STRZAŁ</button>
                </div>
            </div>

            <div class="game-instructions">
                <h3>Instrukcje:</h3>
                <p><strong>Komputer:</strong></p>
                <p>• A / D - Obracanie statkiem</p>
                <p>• W - Przyspieszenie</p>
                <p>• Spacja - Strzał</p>
                <p><strong>Telefon:</strong></p>
                <p>• Użyj przycisków na ekranie</p>
                <button id="startBtn" onclick="startGame()"
                        style="margin-top: 20px; padding: 15px 40px; font-size: 1.2em;
                               background: linear-gradient(135deg, #00ff88, #0088ff);
                               border: none; border-radius: 10px; color: white;
                               cursor: pointer; font-weight: bold;">
                    Start Gry
                </button>
            </div>
        </div>
    `;

    // Initialize Asteroid game
    initAsteroidGame();
}

// Smooth scrolling
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// DNA Matcher Game
let dnaCanvas, dnaCtx;
let dnaScore = 0;
let dnaTimeLeft = 30;
let dnaGameActive = false;
let bases = [];
let selectedBase = null;

const dnaColors = {
    'A': '#FF6B6B',
    'T': '#4ECDC4',
    'G': '#FFE66D',
    'C': '#95E1D3'
};

const basePairs = {
    'A': 'T',
    'T': 'A',
    'G': 'C',
    'C': 'G'
};

class Base {
    constructor(x, y, letter) {
        this.x = x;
        this.y = y;
        this.letter = letter;
        this.radius = 30;
        this.matched = false;
    }

    draw() {
        if (this.matched) return;

        dnaCtx.beginPath();
        dnaCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        dnaCtx.fillStyle = dnaColors[this.letter];
        dnaCtx.fill();

        if (selectedBase === this) {
            dnaCtx.strokeStyle = '#fff';
            dnaCtx.lineWidth = 4;
            dnaCtx.stroke();
        }

        dnaCtx.fillStyle = '#000';
        dnaCtx.font = 'bold 24px Arial';
        dnaCtx.textAlign = 'center';
        dnaCtx.textBaseline = 'middle';
        dnaCtx.fillText(this.letter, this.x, this.y);
    }

    contains(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        return dx * dx + dy * dy <= this.radius * this.radius;
    }
}

function initDNAGame() {
    dnaCanvas = document.getElementById('gameCanvas');
    if (!dnaCanvas) return;

    // Make canvas responsive
    const container = dnaCanvas.parentElement;
    const containerWidth = container.offsetWidth;
    if (containerWidth < 600) {
        dnaCanvas.width = containerWidth - 40;
        dnaCanvas.height = (containerWidth - 40) * 0.67; // Maintain aspect ratio
    } else {
        dnaCanvas.width = 600;
        dnaCanvas.height = 400;
    }

    dnaCtx = dnaCanvas.getContext('2d');

    bases = [];
    const letters = ['A', 'T', 'G', 'C', 'A', 'T', 'G', 'C', 'G', 'C']; // 5 pairs

    // Shuffle array
    for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
    }

    // Create bases in two rows - centered and symmetric
    const baseCount = 5;
    const spacing = dnaCanvas.width / (baseCount + 1);

    for (let i = 0; i < baseCount; i++) {
        const x = spacing * (i + 1);
        bases.push(new Base(x, dnaCanvas.height * 0.25, letters[i]));
        bases.push(new Base(x, dnaCanvas.height * 0.75, letters[i + baseCount]));
    }

    drawDNAGame();

    // Remove old event listener if exists
    dnaCanvas.onclick = null;
    dnaCanvas.addEventListener('click', handleDNAClick);
}

function drawDNAGame() {
    if (!dnaCtx) return;

    dnaCtx.fillStyle = '#000';
    dnaCtx.fillRect(0, 0, dnaCanvas.width, dnaCanvas.height);

    // Draw DNA helix background
    dnaCtx.strokeStyle = 'rgba(102, 126, 234, 0.2)';
    dnaCtx.lineWidth = 2;
    for (let x = 0; x < dnaCanvas.width; x += 20) {
        dnaCtx.beginPath();
        dnaCtx.moveTo(x, Math.sin(x * 0.05) * 30 + 200);
        dnaCtx.lineTo(x + 20, Math.sin((x + 20) * 0.05) * 30 + 200);
        dnaCtx.stroke();
    }

    bases.forEach(base => base.draw());
}

function handleDNAClick(e) {
    if (!dnaGameActive) return;

    const rect = dnaCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedBase = bases.find(b => !b.matched && b.contains(x, y));

    if (clickedBase) {
        if (!selectedBase) {
            selectedBase = clickedBase;
        } else if (selectedBase === clickedBase) {
            selectedBase = null;
        } else {
            // Check if pair matches
            if (basePairs[selectedBase.letter] === clickedBase.letter) {
                selectedBase.matched = true;
                clickedBase.matched = true;
                dnaScore += 10;
                document.getElementById('score').textContent = dnaScore;

                // Draw connection line
                dnaCtx.strokeStyle = '#00ff88';
                dnaCtx.lineWidth = 3;
                dnaCtx.beginPath();
                dnaCtx.moveTo(selectedBase.x, selectedBase.y);
                dnaCtx.lineTo(clickedBase.x, clickedBase.y);
                dnaCtx.stroke();

                setTimeout(() => drawDNAGame(), 500);
            }
            selectedBase = null;
        }
        drawDNAGame();
    }
}

function startDNAGame() {
    dnaScore = 0;
    dnaTimeLeft = 30;
    dnaGameActive = true;
    selectedBase = null;
    document.getElementById('score').textContent = dnaScore;
    document.getElementById('timer').textContent = dnaTimeLeft;
    document.getElementById('startBtn').disabled = true;

    initDNAGame();

    const timer = setInterval(() => {
        dnaTimeLeft--;
        document.getElementById('timer').textContent = dnaTimeLeft;

        // Check if all bases are matched
        if (bases.every(b => b.matched)) {
            // Generate new set of bases
            initDNAGame();
        }

        if (dnaTimeLeft <= 0) {
            dnaGameActive = false;
            clearInterval(timer);
            document.getElementById('startBtn').disabled = false;


            dnaCtx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            dnaCtx.fillRect(0, 0, dnaCanvas.width, dnaCanvas.height);
            dnaCtx.fillStyle = '#fff';
            dnaCtx.font = 'bold 36px Arial';
            dnaCtx.textAlign = 'center';
            dnaCtx.fillText('Gra zakończona!', dnaCanvas.width / 2, dnaCanvas.height / 2 - 30);
            dnaCtx.font = '24px Arial';
            dnaCtx.fillText(`Twój wynik: ${dnaScore}`, dnaCanvas.width / 2, dnaCanvas.height / 2 + 20);
        }
    }, 1000);
}

// Asteroid Shooter Game
let astCanvas, astCtx;
let astScore = 0;
let astLives = 3;
let astGameActive = false;
let ship, bullets, asteroids;
let keys = {};
let animationId;
let lastShootTime = 0;
const SHOOT_COOLDOWN = 250; // 250ms cooldown between shots

class Ship {
    constructor() {
        this.x = 300;
        this.y = 200;
        this.angle = 0;
        this.velocityX = 0;
        this.velocityY = 0;
        this.size = 15;
    }

    draw() {
        astCtx.save();
        astCtx.translate(this.x, this.y);
        astCtx.rotate(this.angle);

        // Draw triangle ship
        astCtx.beginPath();
        astCtx.moveTo(this.size, 0);
        astCtx.lineTo(-this.size, -this.size);
        astCtx.lineTo(-this.size, this.size);
        astCtx.closePath();
        astCtx.strokeStyle = '#00ff88';
        astCtx.lineWidth = 2;
        astCtx.stroke();
        astCtx.fillStyle = 'rgba(0, 255, 136, 0.3)';
        astCtx.fill();

        astCtx.restore();
    }

    update() {
        // Rotation - changed to A/D keys
        if (keys['a'] || keys['A']) this.angle -= 0.08;
        if (keys['d'] || keys['D']) this.angle += 0.08;

        // Thrust - changed to W key
        if (keys['w'] || keys['W']) {
            this.velocityX += Math.cos(this.angle) * 0.15;
            this.velocityY += Math.sin(this.angle) * 0.15;
        }

        // Apply friction
        this.velocityX *= 0.98;
        this.velocityY *= 0.98;

        // Limit max speed
        const speed = Math.sqrt(this.velocityX ** 2 + this.velocityY ** 2);
        const maxSpeed = 4;
        if (speed > maxSpeed) {
            this.velocityX = (this.velocityX / speed) * maxSpeed;
            this.velocityY = (this.velocityY / speed) * maxSpeed;
        }

        // Update position
        this.x += this.velocityX;
        this.y += this.velocityY;

        // Wrap around screen
        if (this.x < 0) this.x = astCanvas.width;
        if (this.x > astCanvas.width) this.x = 0;
        if (this.y < 0) this.y = astCanvas.height;
        if (this.y > astCanvas.height) this.y = 0;
    }
}

class Bullet {
    constructor(x, y, angle) {
        this.x = x;
        this.y = y;
        this.velocityX = Math.cos(angle) * 7;
        this.velocityY = Math.sin(angle) * 7;
        this.life = 60;
    }

    draw() {
        astCtx.beginPath();
        astCtx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        astCtx.fillStyle = '#00ff88';
        astCtx.fill();
    }

    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.life--;

        // Wrap around screen
        if (this.x < 0) this.x = astCanvas.width;
        if (this.x > astCanvas.width) this.x = 0;
        if (this.y < 0) this.y = astCanvas.height;
        if (this.y > astCanvas.height) this.y = 0;
    }

    isDead() {
        return this.life <= 0;
    }
}

class Asteroid {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size || 40;
        this.velocityX = (Math.random() - 0.5) * 2;
        this.velocityY = (Math.random() - 0.5) * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
        this.points = [];

        // Generate random asteroid shape
        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const radius = this.size * (0.8 + Math.random() * 0.4);
            this.points.push({
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius
            });
        }
    }

    draw() {
        astCtx.save();
        astCtx.translate(this.x, this.y);
        astCtx.rotate(this.rotation);

        astCtx.beginPath();
        astCtx.moveTo(this.points[0].x, this.points[0].y);
        for (let i = 1; i < this.points.length; i++) {
            astCtx.lineTo(this.points[i].x, this.points[i].y);
        }
        astCtx.closePath();
        astCtx.strokeStyle = '#888';
        astCtx.lineWidth = 2;
        astCtx.stroke();
        astCtx.fillStyle = 'rgba(136, 136, 136, 0.3)';
        astCtx.fill();

        astCtx.restore();
    }

    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;
        this.rotation += this.rotationSpeed;

        // Wrap around screen
        if (this.x < -this.size) this.x = astCanvas.width + this.size;
        if (this.x > astCanvas.width + this.size) this.x = -this.size;
        if (this.y < -this.size) this.y = astCanvas.height + this.size;
        if (this.y > astCanvas.height + this.size) this.y = -this.size;
    }

    split() {
        if (this.size > 15) {
            return [
                new Asteroid(this.x, this.y, this.size / 2),
                new Asteroid(this.x, this.y, this.size / 2)
            ];
        }
        return [];
    }

    collidesWith(x, y) {
        const dx = this.x - x;
        const dy = this.y - y;
        return Math.sqrt(dx * dx + dy * dy) < this.size;
    }
}

function initAsteroidGame() {
    astCanvas = document.getElementById('gameCanvas');
    if (!astCanvas) return;

    // Make canvas responsive
    const container = astCanvas.parentElement;
    const containerWidth = container.offsetWidth;
    if (containerWidth < 600) {
        astCanvas.width = containerWidth - 40;
        astCanvas.height = (containerWidth - 40) * 0.67; // Maintain aspect ratio
    } else {
        astCanvas.width = 600;
        astCanvas.height = 400;
    }

    astCtx = astCanvas.getContext('2d');

    ship = new Ship();
    ship.x = astCanvas.width / 2;
    ship.y = astCanvas.height / 2;
    bullets = [];
    asteroids = [];
    lastShootTime = 0;

    // Create initial asteroids
    for (let i = 0; i < 5; i++) {
        let x, y;
        do {
            x = Math.random() * astCanvas.width;
            y = Math.random() * astCanvas.height;
        } while (Math.sqrt((x - ship.x) ** 2 + (y - ship.y) ** 2) < 100);

        asteroids.push(new Asteroid(x, y, 40));
    }

    // Setup keyboard controls
    document.onkeydown = handleKeyDown;
    document.onkeyup = handleKeyUp;

    // Setup mobile controls
    setupMobileControls();

    drawAsteroidGame();
}

function setupMobileControls() {
    const mobileControls = document.getElementById('mobileControls');
    if (mobileControls) {
        mobileControls.style.display = 'flex';
    }

    // Rotate left button (A key)
    const rotateLeftBtn = document.getElementById('rotateLeftBtn');
    if (rotateLeftBtn) {
        rotateLeftBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            keys['a'] = true;
        });
        rotateLeftBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            keys['a'] = false;
        });
        rotateLeftBtn.addEventListener('mousedown', () => {
            keys['a'] = true;
        });
        rotateLeftBtn.addEventListener('mouseup', () => {
            keys['a'] = false;
        });
        rotateLeftBtn.addEventListener('mouseleave', () => {
            keys['a'] = false;
        });
    }

    // Rotate right button (D key)
    const rotateRightBtn = document.getElementById('rotateRightBtn');
    if (rotateRightBtn) {
        rotateRightBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            keys['d'] = true;
        });
        rotateRightBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            keys['d'] = false;
        });
        rotateRightBtn.addEventListener('mousedown', () => {
            keys['d'] = true;
        });
        rotateRightBtn.addEventListener('mouseup', () => {
            keys['d'] = false;
        });
        rotateRightBtn.addEventListener('mouseleave', () => {
            keys['d'] = false;
        });
    }

    // Thrust button (W key)
    const thrustBtn = document.getElementById('thrustBtn');
    if (thrustBtn) {
        thrustBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            keys['w'] = true;
        });
        thrustBtn.addEventListener('touchend', (e) => {
            e.preventDefault();
            keys['w'] = false;
        });
        thrustBtn.addEventListener('mousedown', () => {
            keys['w'] = true;
        });
        thrustBtn.addEventListener('mouseup', () => {
            keys['w'] = false;
        });
        thrustBtn.addEventListener('mouseleave', () => {
            keys['w'] = false;
        });
    }

    // Shoot button
    const shootBtn = document.getElementById('shootBtn');
    if (shootBtn) {
        shootBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handleShoot();
        });
        shootBtn.addEventListener('click', (e) => {
            e.preventDefault();
            handleShoot();
        });
    }
}

function handleShoot() {
    if (!astGameActive) return;
    const currentTime = Date.now();
    if (currentTime - lastShootTime >= SHOOT_COOLDOWN) {
        bullets.push(new Bullet(ship.x, ship.y, ship.angle));
        lastShootTime = currentTime;
    }
}

function handleKeyDown(e) {
    if (!astGameActive) return;

    // Prevent default for game keys
    if (['w', 'W', 'a', 'A', 's', 'S', 'd', 'D', ' '].includes(e.key)) {
        e.preventDefault();
    }

    keys[e.key] = true;

    if (e.key === ' ') {
        const currentTime = Date.now();
        if (currentTime - lastShootTime >= SHOOT_COOLDOWN) {
            bullets.push(new Bullet(ship.x, ship.y, ship.angle));
            lastShootTime = currentTime;
        }
    }
}

function handleKeyUp(e) {
    keys[e.key] = false;
}

function drawAsteroidGame() {
    if (!astCtx) return;

    astCtx.fillStyle = '#000';
    astCtx.fillRect(0, 0, astCanvas.width, astCanvas.height);

    // Draw stars
    astCtx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    for (let i = 0; i < 50; i++) {
        const x = (i * 37) % astCanvas.width;
        const y = (i * 73) % astCanvas.height;
        astCtx.fillRect(x, y, 1, 1);
    }

    ship.draw();
    bullets.forEach(b => b.draw());
    asteroids.forEach(a => a.draw());
}

function updateAsteroidGame() {
    ship.update();

    // Update bullets
    bullets = bullets.filter(b => !b.isDead());
    bullets.forEach(b => b.update());

    // Update asteroids
    asteroids.forEach(a => a.update());

    // Check bullet-asteroid collisions
    for (let i = bullets.length - 1; i >= 0; i--) {
        for (let j = asteroids.length - 1; j >= 0; j--) {
            if (asteroids[j].collidesWith(bullets[i].x, bullets[i].y)) {
                astScore += 10;
                document.getElementById('score').textContent = astScore;

                const newAsteroids = asteroids[j].split();
                asteroids.splice(j, 1);
                asteroids.push(...newAsteroids);
                bullets.splice(i, 1);
                break;
            }
        }
    }

    // Check ship-asteroid collisions
    for (let i = 0; i < asteroids.length; i++) {
        if (asteroids[i].collidesWith(ship.x, ship.y)) {
            astLives--;
            document.getElementById('lives').textContent = astLives;

            if (astLives <= 0) {
                endAsteroidGame();
                return;
            }

            // Reset ship position to center
            ship.x = astCanvas.width / 2;
            ship.y = astCanvas.height / 2;
            ship.velocityX = 0;
            ship.velocityY = 0;
            ship.angle = 0;

            // Remove nearby asteroids
            asteroids = asteroids.filter(a =>
                Math.sqrt((a.x - ship.x) ** 2 + (a.y - ship.y) ** 2) > 100
            );
            break;
        }
    }

    // Win condition
    if (asteroids.length === 0) {
        endAsteroidGame(true);
    }
}

function startAsteroidGame() {
    astScore = 0;
    astLives = 3;
    astGameActive = true;
    lastShootTime = 0;
    document.getElementById('score').textContent = astScore;
    document.getElementById('lives').textContent = astLives;
    document.getElementById('startBtn').disabled = true;

    initAsteroidGame();
    gameLoop();
}

function gameLoop() {
    if (!astGameActive) return;

    updateAsteroidGame();
    drawAsteroidGame();
    animationId = requestAnimationFrame(gameLoop);
}

function endAsteroidGame(won = false) {
    astGameActive = false;
    keys = {};
    cancelAnimationFrame(animationId);
    document.getElementById('startBtn').disabled = false;

    astCtx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    astCtx.fillRect(0, 0, astCanvas.width, astCanvas.height);
    astCtx.fillStyle = '#00ff88';
    astCtx.font = 'bold 36px Arial';
    astCtx.textAlign = 'center';

    if (won) {
        astCtx.fillText('Zwycięstwo!', astCanvas.width / 2, astCanvas.height / 2 - 30);
    } else {
        astCtx.fillText('Game Over!', astCanvas.width / 2, astCanvas.height / 2 - 30);
    }

    astCtx.font = '24px Arial';
    astCtx.fillText(`Twój wynik: ${astScore}`, astCanvas.width / 2, astCanvas.height / 2 + 20);
}

function startGame() {
    if (currentPath === 'bio') {
        startDNAGame();
    } else {
        startAsteroidGame();
    }
}
