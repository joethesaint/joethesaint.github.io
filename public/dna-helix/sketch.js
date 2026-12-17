let angle = 0;
let points = [];
let params = {
    numPoints: 120, // More points for detailed structure
    radius: 80,    // Standardized radius
    height: 800,
    speed: 0.01,
    isMutating: false,
    mutationFactor: 0,
    morphValue: 1, // New: 1 is right-handed, -1 is left-handed
    theme: 'neon'
};

// DNA Specific Constants
const BP_PER_TURN = 10.5; // Scientific accuracy: ~10.5 bp per turn
const GROOVE_OFFSET = 2.2; // Radians offset for major/minor grooves

let themes = {
    neon: { A: [0, 242, 255], T: [255, 0, 150], G: [112, 0, 255], C: [255, 200, 0], backbone: [200, 200, 200], bg: [5, 5, 8] },
    bio: { A: [255, 100, 100], T: [100, 255, 100], G: [100, 100, 255], C: [255, 255, 100], backbone: [150, 150, 150], bg: [10, 5, 5] },
    gold: { A: [255, 215, 0], T: [218, 165, 32], G: [184, 134, 11], C: [255, 255, 150], backbone: [100, 80, 20], bg: [15, 10, 5] }
};

let speedSlider, themeSelect, pulseToggle, bondsToggle, morphSlider, perfToggle, mutateBtn, snapshotBtn;

function setup() {
    let canvas = createCanvas(windowWidth, windowHeight, WEBGL);
    canvas.parent('canvas-container');

    speedSlider = select('#speed-slider');
    themeSelect = select('#theme-select');
    pulseToggle = select('#pulse-toggle');
    bondsToggle = select('#bonds-toggle');
    morphSlider = select('#morph-slider');
    perfToggle = select('#perf-toggle');
    mutateBtn = select('#mutate-btn');
    snapshotBtn = select('#snapshot-btn');

    mutateBtn.mousePressed(() => {
        params.isMutating = !params.isMutating;
        let statusText = document.getElementById('status-text');
        statusText.innerText = params.isMutating ? "MUTATING..." : "STABLE";
        statusText.style.color = params.isMutating ? "#ff0055" : "#00f2ff";
    });

    snapshotBtn.mousePressed(() => {
        saveCanvas('dna_sequence_snapshot', 'png');
    });

    initDNA();
}

function initDNA() {
    points = [];
    for (let i = 0; i < params.numPoints; i++) {
        // Assign a random base pair
        let pairType = floor(random(2)); // 0: A-T, 1: G-C
        let reverse = random(1) > 0.5;   // Orient A-T or T-A

        points[i] = {
            y_pct: i / params.numPoints,
            angle_offset: (i / params.numPoints) * TWO_PI * (params.numPoints / BP_PER_TURN),
            pair: pairType === 0 ? (reverse ? ['T', 'A'] : ['A', 'T']) : (reverse ? ['C', 'G'] : ['G', 'C']),
            noiseSeed: random(1000)
        };
    }
}

function draw() {
    let t = themes[themeSelect.value()] || themes.neon;
    background(t.bg[0], t.bg[1], t.bg[2]);

    params.speed = float(speedSlider.value());
    params.morphValue = float(morphSlider.value());

    // Performance Efficiency Label
    if (frameCount % 30 == 0) {
        document.getElementById('fps-text').innerText = floor(frameRate()) + " FPS";
    }

    orbitControl(2, 2, 0.1);

    rotateY(angle * 0.5);
    angle += params.speed;

    if (params.isMutating) {
        params.mutationFactor = lerp(params.mutationFactor, 1, 0.05);
    } else {
        params.mutationFactor = lerp(params.mutationFactor, 0, 0.1);
    }

    ambientLight(40);
    // Main structural light
    pointLight(255, 255, 255, 500 * sin(angle), -300, 500 * cos(angle));

    // TINY FEATURE: Mouse Pointer Flashlight
    pointLight(255, 255, 255, mouseX - width / 2, mouseY - height / 2, 400);

    specularMaterial(255);
    shininess(100);

    for (let i = 0; i < points.length; i++) {
        let p = points[i];
        let y = map(p.y_pct, 0, 1, -params.height / 2, params.height / 2);
        // Major / Minor groove calculation scaled by morph
        let offset1 = 0;
        let offset2 = GROOVE_OFFSET * abs(params.morphValue);

        let spiralDirection = params.morphValue; // 1 to -1
        let currentAngleOffset = p.angle_offset * spiralDirection;
        let curAngle = currentAngleOffset + angle;

        // Helix 1 position
        let x1 = sin(curAngle + offset1) * params.radius;
        let z1 = cos(curAngle + offset1) * params.radius;

        // Helix 2 position
        let x2 = sin(curAngle + offset2) * params.radius;
        let z2 = cos(curAngle + offset2) * params.radius;

        // Mutation displacement
        if (params.isMutating) {
            let m = (noise(p.noiseSeed + frameCount * 0.02) - 0.5) * 100 * params.mutationFactor;
            x1 += m; z1 += m;
            x2 -= m; z2 -= m;
        }

        // Efficient rendering: pass detail based on performance toggle
        let detail = perfToggle.checked() ? 12 : 6;

        // Draw Suger-Phosphate Backbone
        drawBackboneNode(x1, y, z1, t.backbone, detail);
        drawBackboneNode(x2, y, z2, t.backbone, detail);

        // Draw Base Pairs
        drawBasePair(x1, y, z1, x2, y, z2, p.pair, t, detail);
    }

    drawParticles(t);
}

function drawBackboneNode(x, y, z, col, detail) {
    push();
    translate(x, y, z);
    noStroke();
    fill(col);
    sphere(4, detail, detail);
    pop();
}

function drawBasePair(x1, y, z1, x2, y, z2, pair, theme, detail) {
    let col1 = theme[pair[0]];
    let col2 = theme[pair[1]];

    // Midpoint for the hydrogen bonds
    let midX = (x1 + x2) / 2;
    let midZ = (z1 + z2) / 2;

    // Purines (A, G) are larger (double ring)
    // Pyrimidines (T, C) are smaller (single ring)
    let size1 = (pair[0] === 'A' || pair[0] === 'G') ? 7 : 5;
    let size2 = (pair[1] === 'A' || pair[1] === 'G') ? 7 : 5;

    // Draw Nucleotide 1
    push();
    translate(lerp(x1, midX, 0.3), y, lerp(z1, midZ, 0.3));
    noStroke();
    fill(col1);
    if (size1 > 6) box(size1); else sphere(size1, detail, detail);
    pop();

    // Draw Nucleotide 2
    push();
    translate(lerp(x2, midX, 0.3), y, lerp(z2, midZ, 0.3));
    noStroke();
    fill(col2);
    if (size2 > 6) box(size2); else sphere(size2, detail, detail);
    pop();

    // Hydrogen Bonds (connecting lines)
    if (bondsToggle.checked()) {
        push();
        stroke(255, 255, 255, 50);
        strokeWeight(1);
        line(x1, y, z1, x2, y, z2);
        pop();
    }
}

let particles = [];
function drawParticles(t) {
    if (particles.length < 100) {
        particles.push({
            pos: createVector(random(-1200, 1200), random(-1200, 1200), random(-1200, 1200)),
            vel: createVector(random(-0.3, 0.3), random(-0.3, 0.3), random(-0.3, 0.3)),
            size: random(1, 3),
            col: random(1) > 0.5 ? color(255, 255, 255, 50) : color(100, 100, 255, 30)
        });
    }

    for (let p of particles) {
        p.pos.add(p.vel);
        push();
        translate(p.pos.x, p.pos.y, p.pos.z);
        noStroke();
        fill(p.col);
        sphere(p.size, 6, 6);
        pop();

        if (p.pos.mag() > 2000) {
            p.pos.set(random(-1200, 1200), random(-1200, 1200), random(-1200, 1200));
        }
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
