jygtggfggfudgggut
    name: "TERRA-01",
    x: 0,
    y: 0,
    radius: 140,
    mass: 95000,
    color: "#224870",
    atmoColor: "rgba(56, 217, 245, 0.14)"wthhthwtrhtwrthwrethwrthwhwthwthe
    omega: Math.sqrt((G * planet.mass) / Math.pow(360, 3)),
    x: 0,
    y: 0,ef3qgafgafdggregaeerrgbgddttttddrgfdtfdtdtdsxtesyutsy4asyu4s65sytdsı65e5e57e6765e567e6e67r7reı76r76rı76r76r76tgrg239rtg43r6g466ttf9ft9ff6f66t65
};

const ship = {
    x: 0,
    y: -230,3ty134tqergqetretbagqfqwawqert11t1tt4t4t14t14t134t14tt1t1414tt14r24r  24rererfqw25hwq45ue5y345y645hy5hhhyh
    vy: 0,
    angle: 0,
    angVel: 0,
    radius: 10,
    fuel: 100,
    thrustPower: 42,
    sas: true,
    state: "flying" // flying | landed | docked | crashed
};

function resetSimulation() {
    moon.angle = -0.4;
    station.angle = 1.1;
    updateOrbitingBodies(0);

    // Dairesel yörünge hızı ile başlat
    const startAlt = 235;
    const orbitalSpeed = Math.sqrt((G * planet.mass) / startAlt);
    ship.x = 0;
    ship.y = -startAlt;
    ship.vx = orbitalSpeed;
    ship.vy = 0;
    ship.angle = 0;
    ship.angVel = 0;
    ship.fuel = 100;
    ship.sas = true;
    ship.state = "flying";
    particles = [];

    document.getElementById("status-banner").hidden = true;
    updateSasUI();
}

function updateOrbitingBodies(dt) {
    moon.angle += moon.omega * dt;
    moon.x = Math.cos(moon.angle) * moon.orbitRadius;
    moon.y = Math.sin(moon.angle) * moon.orbitRadius;

    station.angle += station.omega * dt;
    station.x = Math.cos(station.angle) * station.orbitRadius;
    station.y = Math.sin(station.angle) * station.orbitRadius;
}

function computeGravity(x, y, moonX, moonY) {
    let ax = 0;
    let ay = 0;

    // Gezegen çekimi
    const dxP = planet.x - x;
    const dyP = planet.y - y;
    const distSqP = dxP * dxP + dyP * dyP;
    const distP = Math.sqrt(distSqP);
    if (distP > 1) {
      const fP = (G * planet.mass) / distSqP;
      ax += (dxP / distP) * fP;
      ay += (dyP / distP) * fP;
    }

    // Ay çekimi
    const dxM = moonX - x;
    const dyM = moonY - y;
    const distSqM = dxM * dxM + dyM * dyM;
    const distM = Math.sqrt(distSqM);
    if (distM > 1) {
      const fM = (G * moon.mass) / distSqM;
      ax += (dxM / distM) * fM;
      ay += (dyM / distM) * fM;
    }

    return { ax, ay };
}

function spawnExhaust(x, y, angle, speed, color) {
    particles.push({
    x,
    y,
    vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 18,
    vy: Math.sin(angle) * speed + (Math.random() - 0.5) * 18,
    life: 1,
    decay: 1.8 + Math.random(),
    color,
      size: 2.5 + Math.random() * 2.5
    });
}

function spawnExplosion(x, y) {
    for (let i = 0; i < 45; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 20 + Math.random() * 110;
    spawnExhaust(x, y, a, spd, i % 2 === 0 ? "#ff4d5a" : "#f5a623");
    }
}

function endFlight(status, title, sub, color = "#38d9f5") {
    ship.state = status;
    const banner = document.getElementById("status-banner");
    const titleEl = document.getElementById("status-title");
    titleEl.textContent = title;
    titleEl.style.color = color;
    banner.style.borderColor = color;
    document.getElementById("status-sub").textContent = sub;
    banner.hidden = false;
}

function updatePhysics(dt) {
    // Parçacıkları güncelle
    particles.forEach((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= p.decay * dt;
    });
    particles = particles.filter((p) => p.life > 0);

    if (ship.state !== "flying") return;

    updateOrbitingBodies(dt);

    // Dönüş (RCS)
    const turnAccel = 3.2;
    if (keys["KeyA"] || keys["ArrowLeft"]) {
      ship.angVel -= turnAccel * dt;
    } else if (keys["KeyD"] || keys["ArrowRight"]) {
      ship.angVel += turnAccel * dt;
    } else if (ship.sas) {
      ship.angVel *= Math.pow(0.05, dt);
    }
    ship.angle += ship.angVel * dt;

    // Ana Motor İtki
    let thrusting = false;
    if ((keys["KeyW"] || keys["ArrowUp"]) && ship.fuel > 0) {
    thrusting = true;
      ship.fuel = Math.max(0, ship.fuel - 6.5 * dt);
      const tx = Math.cos(ship.angle) * ship.thrustPower;
      const ty = Math.sin(ship.angle) * ship.thrustPower;
      ship.vx += tx * dt;
      ship.vy += ty * dt;

      const exhaustX = ship.x - Math.cos(ship.angle) * 12;
      const exhaustY = ship.y - Math.sin(ship.angle) * 12;
    spawnExhaust(exhaustX, exhaustY, ship.angle + Math.PI, 95, "#38d9f5");
    }

    // Kütleçekimi uygula
    const { ax, ay } = computeGravity(ship.x, ship.y, moon.x, moon.y);
    ship.vx += ax * dt;
    ship.vy += ay * dt;
    ship.x += ship.vx * dt;
    ship.y += ship.vy * dt;

    // İstasyon kenetlenme kontrolü
    const stVx = -Math.sin(station.angle) * station.omega * station.orbitRadius;
    const stVy = Math.cos(station.angle) * station.omega * station.orbitRadius;
    const distStation = Math.hypot(ship.x - station.x, ship.y - station.y);
    const relStationSpeed = Math.hypot(ship.vx - stVx, ship.vy - stVy);
    if (distStation <= station.dockRadius && relStationSpeed < 22 && !thrusting) {
    endFlight(
        "docked",
        "İSTASYONA KENETLENDİN!",
        `Bağıl hız: ${relStationSpeed.toFixed(1)} m/s • Yakıt ikmali tamamlandı.`,
        "#3ddc84"
    );
    return;
    }

    // Ay yüzeyine temas kontrolü
    const distMoon = Math.hypot(ship.x - moon.x, ship.y - moon.y);
    if (distMoon <= moon.radius + ship.radius) {
    const mVx = -Math.sin(moon.angle) * moon.omega * moon.orbitRadius;
    const mVy = Math.cos(moon.angle) * moon.omega * moon.orbitRadius;
    const impactSpeed = Math.hypot(ship.vx - mVx, ship.vy - mVy);
    f (impactSpeed <= 35) {
        endFlight(
        "landed",
        "SELENE AY YÜZEYİNE İNDİN!",
        `Temas hızı: ${impactSpeed.toFixed(1)} m/s • Görev başarıyla tamamlandı.`,
        "#3ddc84"
        );
    } else {
        spawnExplosion(ship.x, ship.y);
        endFlight(
        "crashed",
        "AY YÜZEYİNE ÇAKILDIN!",
        `Temas hızı çok yüksekti (${impactSpeed.toFixed(1)} m/s). 35 m/s altında inmelisin.`,
        "#ff4d5a"
        );
    }
    return;
    }

    // Gezegen yüzeyine temas kontrolü
    const distPlanet = Math.hypot(ship.x, ship.y);
    if (distPlanet <= planet.radius + ship.radius) {
    const impactSpeed = Math.hypot(ship.vx, ship.vy);
    if (impactSpeed <= 32) {
        endFlight(
        "landed",
        "TERRA-01 YÜZEYİNE DÖNDÜN!",
        `Temas hızı: ${impactSpeed.toFixed(1)} m/s • Sağ salim üsse indin.`,
        "#3ddc84"
        );
    } else {
        spawnExplosion(ship.x, ship.y);
        endFlight(
        "crashed",
        "ATMOSFERDE PARÇALANDIN!",
        `Çarpma hızı: ${impactSpeed.toFixed(1)} m/s. İniş öncesi ters itkiyle yavaşla.`,
        "#ff4d5a"
        );
    }
    }
}

function drawTrajectoryPrediction() {
    if (ship.state !== "flying") return;

    let px = ship.x;
    let py = ship.y;
    let pvx = ship.vx;
    let pvy = ship.vy;
    let simMoonAngle = moon.angle;
    const stepDt = 0.09;

    ctx.beginPath();
    ctx.moveTo(px, py);

    for (let i = 0; i < 280; i++) {
      simMoonAngle += moon.omega * stepDt;
      const mx = Math.cos(simMoonAngle) * moon.orbitRadius;
      const my = Math.sin(simMoonAngle) * moon.orbitRadius;

    const { ax, ay } = computeGravity(px, py, mx, my);
      pvx += ax * stepDt;
      pvy += ay * stepDt;
      px += pvx * stepDt;
      py += pvy * stepDt;

    if (i % 3 === 0) ctx.lineTo(px, py);

    if (
        Math.hypot(px, py) <= planet.radius ||
        Math.hypot(px - mx, py - my) <= moon.radius
    ) {
        break;
    }
    }

    ctx.strokeStyle = "rgba(56, 217, 245, 0.35)";
    ctx.lineWidth = 1.5 / zoom;
    ctx.setLineDash([6 / zoom, 6 / zoom]);
    ctx.stroke();
    ctx.setLineDash([]);
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-ship.x, -ship.y);

    // Yıldızlar
    stars.forEach((s) => {
    ctx.fillStyle = `rgba(230, 237, 247, ${s.alpha})`;
    ctx.fillRect(s.x, s.y, s.size / zoom, s.size / zoom);
    });

    // Ay ve İstasyon yörünge halkaları
    ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
    ctx.lineWidth = 1 / zoom;
    ctx.beginPath();
    ctx.arc(0, 0, moon.orbitRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, station.orbitRadius, 0, Math.PI * 2);
    ctx.stroke();

    // Tahmini Yörünge
    drawTrajectoryPrediction();

    // Ana Gezegen + Atmosfer
    ctx.fillStyle = planet.atmoColor;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, planet.radius + 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = planet.color;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, planet.radius, 0, Math.PI * 2);
    ctx.fill();

    // Ay (Selene)
    ctx.fillStyle = moon.color;
    ctx.beginPath();
    ctx.arc(moon.x, moon.y, moon.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e6edf7";
    ctx.font = `${12 / zoom}px Consolas, monospace`;
    ctx.fillText(moon.name, moon.x - 20 / zoom, moon.y - moon.radius - 10 / zoom);

    // Uzay İstasyonu
    ctx.save();
    ctx.translate(station.x, station.y);
    ctx.rotate(station.angle);
    ctx.strokeStyle = "#3ddc84";
    ctx.lineWidth = 2 / zoom;
    ctx.strokeRect(-10, -4, 20, 8);
    ctx.beginPath();
    ctx.arc(0, 0, station.dockRadius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(61, 220, 132, 0.25)";
    ctx.stroke();
    ctx.restore();

    // Egzoz & Patlama Parçacıkları
    particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size / zoom, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Uzay Gemisi
    if (ship.state !== "crashed") {
      ctx.save();
      ctx.translate(ship.x, ship.y);
      ctx.rotate(ship.angle);
      ctx.fillStyle = "#e6edf7";
      ctx.beginPath();
      ctx.moveTo(13, 0);
      ctx.lineTo(-9, -7);
      ctx.lineTo(-5, 0);
      ctx.lineTo(-9, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    updateTelemetryUI();
  }

  function updateTelemetryUI() {
    const dist = Math.hypot(ship.x, ship.y);
    const alt = Math.max(0, dist - planet.radius);
    const speed = Math.hypot(ship.vx, ship.vy);
    const radialUnitX = ship.x / (dist || 1);
    const radialUnitY = ship.y / (dist || 1);
    const verticalVel = ship.vx * radialUnitX + ship.vy * radialUnitY;

    document.getElementById("hud-alt").textContent = `${alt.toFixed(1)} km`;
    document.getElementById("hud-vel").textContent = `${speed.toFixed(1)} m/s`;
    document.getElementById("hud-vvel").textContent = `$
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
s77tt5r6er6durtdfyrtıgyujuyfyhgtgtrfgyhjuıklopşfffddtydytddddutdufuffuyfuyffftuyfufgııuıgıgıygıytgıhthtghsghuttuuurtutuıtutut   b b b b b b bbbb b b b b b b b b bb bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbjpıbjjjjjjjjjjjjjjjjjjjjjjjjjjhhhhhhhhhhjbbhhbhkbhhhhoıugjkhjhhrhsejhhheyty