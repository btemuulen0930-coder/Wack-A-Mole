let score = 0;
let timeLeft = 30;
let gridSize = 3;
let isPlaying = false;
let molesArray = []; 
let lastHoleIndex = -1;
let gameTimerInterval; 
let moleTimeoutId; 

const panelDiv = document.createElement('div');
panelDiv.classList.add('panel');
document.body.appendChild(panelDiv);

const scoreHeader = document.createElement('h2');
scoreHeader.innerText = "Score: 0";
panelDiv.appendChild(scoreHeader);

const timerHeader = document.createElement('h2');
timerHeader.innerText = "Time: 30";
panelDiv.appendChild(timerHeader);

const sizeToggleButton = document.createElement('button');
sizeToggleButton.classList.add('toggle');
sizeToggleButton.innerText = "Grid Size: 3x3";
panelDiv.appendChild(sizeToggleButton);

const actionButton = document.createElement('button');
actionButton.classList.add('action');
actionButton.innerText = "Start Game";
panelDiv.appendChild(actionButton);

const gridDiv = document.createElement('div');
gridDiv.classList.add('board');
document.body.appendChild(gridDiv);

function buildGrid() {
    gridDiv.innerHTML = '';
    molesArray = [];
    gridDiv.style.gridTemplateColumns = `repeat(${gridSize}, 80px)`;
    gridDiv.style.gridTemplateRows = `repeat(${gridSize}, 80px)`;

    const totalElements = gridSize * gridSize;

    for (let i = 0; i < totalElements; i++) {
        const holeDiv = document.createElement('div');
        holeDiv.classList.add('hole');

        const moleDiv = document.createElement('div');
        moleDiv.classList.add('mole');

        moleDiv.addEventListener('click', () => {
            if (!isPlaying || !moleDiv.classList.contains('active')) return;

            if (moleDiv.classList.contains('red')) {
                score -= 1;
            } else if (moleDiv.classList.contains('blue')) {
                score += 2;
            } else {
                score += 1;
            }

            scoreHeader.innerText = `Score: ${score}`;
            
            moleDiv.classList.remove('active', 'red', 'blue');
            
            clearTimeout(moleTimeoutId);
            peep();
        });

        holeDiv.appendChild(moleDiv);
        gridDiv.appendChild(holeDiv);
        molesArray.push(moleDiv);
    }
}

function getRandomIndex() {
    let index; 
    do {
        index = Math.floor(Math.random() * molesArray.length);
    } while (index === lastHoleIndex && molesArray.length > 1);
    lastHoleIndex = index;
    return index;
}

function peep() {
    if (!isPlaying) return;

    molesArray.forEach(m => {
        m.classList.remove('active', 'red', 'blue');
    });

    const activeIndex = getRandomIndex();
    const currentMole = molesArray[activeIndex];

    const randType = Math.random();
    let timeVisible = Math.random() * 800 + 700;

    if (randType < 0.2) {
        currentMole.classList.add('red');
    } else if (randType < 0.4) {
        currentMole.classList.add('blue');
        timeVisible *= 0.5;
    }

    currentMole.classList.add('active');

    moleTimeoutId = setTimeout(() => {
        if (isPlaying) {
            currentMole.classList.remove('active', 'red', 'blue');
            setTimeout(peep, 200);
        }
    }, timeVisible);
}

function endGame() {
    isPlaying = false;
    clearInterval(gameTimerInterval);
    clearTimeout(moleTimeoutId);
    
    molesArray.forEach(m => {
        m.classList.remove('active', 'red', 'blue');
    });

    if (score >= 20) {
        alert(`You win! hooray you did great Final score: ${score}`);
    } else {
        alert(`You fucking lose, you're shit at wacking moles, go play another game like go fish Final score: ${score}`);
    }
    actionButton.innerText = "Restart Game";
}

function startGame() {
    clearInterval(gameTimerInterval);
    clearTimeout(moleTimeoutId);
    
    score = 0;
    timeLeft = 30;
    isPlaying = true;
    
    scoreHeader.innerText = `Score: ${score}`;
    timerHeader.innerText = `Time: ${timeLeft}`;
    actionButton.innerText = "Restart";

    buildGrid();
    peep();

    gameTimerInterval = setInterval(() => {
        timeLeft--;
        timerHeader.innerText = `Time: ${timeLeft}`;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

actionButton.addEventListener('click', startGame);

sizeToggleButton.addEventListener('click', () => {
    gridSize++;
    if (gridSize > 9) {
        gridSize = 3;
    }
    sizeToggleButton.innerText = `Grid Size: ${gridSize}x${gridSize}`;
    
    if (!isPlaying) {
        buildGrid();
    } else {
        startGame();
    }
});

buildGrid();