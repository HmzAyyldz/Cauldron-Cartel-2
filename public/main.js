"use strict";

(() => {
  const SAVE_KEY = "cauldron_cartel_3d_sim_v1";

  const state = {
    sceneId: "start",
    lineIndex: 0,
    cash: 450,
    ego: 0,
    heat: 0,
    jesseLoyalty: 50,
    health: 65,
    cleanPath: false,
    muted: false,
    smsHistory: [],
    pendingSms: null,
    unreadSms: 0,
    journalEntries: [
      {
        date: "14 Ekim 2008",
        text: "Dr. Mercer altı ay ömür biçti. Claire yedi aylık hamile. Banka evin ipoteği için son ihtarı gönderdi."
      }
    ],
    currentSketch: "lungs"
  };

  const el = {
    worldCanvas: document.getElementById("world-canvas"),
    menuScreen: document.getElementById("menu-screen"),
    gameScreen: document.getElementById("game-screen"),
    btnStart: document.getElementById("btn-start"),
    btnContinue: document.getElementById("btn-continue"),
    chapterLabel: document.getElementById("chapter-label"),
    place: document.getElementById("place"),
    conditionText: document.getElementById("condition-text"),
    hudCash: document.getElementById("hud-cash"),
    btnJournal: document.getElementById("btn-journal"),
    journalDot: document.getElementById("journal-dot"),
    btnPhone: document.getElementById("btn-phone"),
    smsBadge: document.getElementById("sms-badge"),
    btnAudio: document.getElementById("btn-audio"),
    btnMenu: document.getElementById("btn-menu"),
    whisperToast: document.getElementById("whisper-toast"),
    hotspotsLayer: document.getElementById("hotspots-layer"),
    portraitLeft: document.getElementById("portrait-left"),
    portraitRight: document.getElementById("portrait-right"),
    timerTrack: document.getElementById("timer-track"),
    timerFill: document.getElementById("timer-fill"),
    speakerName: document.getElementById("speaker-name"),
    speakerRole: document.getElementById("speaker-role"),
    title: document.getElementById("title"),
    prose: document.getElementById("prose"),
    nextWrap: document.getElementById("next-wrap"),
    btnNext: document.getElementById("btn-next"),
    choices: document.getElementById("choices"),
    journalModal: document.getElementById("journal-modal"),
    journalDate: document.getElementById("journal-date"),
    journalSketch: document.getElementById("journal-sketch"),
    journalCaption: document.getElementById("journal-caption"),
    journalEntries: document.getElementById("journal-entries"),
    btnCloseJournal: document.getElementById("btn-close-journal"),
    inspectModal: document.getElementById("inspect-modal"),
    inspectTitle: document.getElementById("inspect-title"),
    inspectBody: document.getElementById("inspect-body"),
    btnCloseInspect: document.getElementById("btn-close-inspect"),
    phoneModal: document.getElementById("phone-modal"),
    smsThread: document.getElementById("sms-thread"),
    smsReplies: document.getElementById("sms-replies"),
    btnClosePhone: document.getElementById("btn-close-phone"),
    simModal: document.getElementById("sim-modal"),
    simTag: document.getElementById("sim-tag"),
    simTitle: document.getElementById("sim-title"),
    simStatus: document.getElementById("sim-status"),
    simDesc: document.getElementById("sim-desc"),
    simCanvas: document.getElementById("sim-canvas"),
    simControls: document.getElementById("sim-controls"),
    btnSimDone: document.getElementById("btn-sim-done")
  };

  // ===========================================================================
  // 1. WEB AUDIO API SENTEZLEYİCİ
  // ===========================================================================
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const audioCtx = AudioCtx ? new AudioCtx() : null;

  function playTone(freq, type, duration, gainVal = 0.06) {
    if (state.muted || !audioCtx) return;
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  const sfx = {
    paper: () => playTone(320, "triangle", 0.05, 0.04),
    switchClick: () => playTone(580, "square", 0.04, 0.035),
    sms: () => {
      playTone(820, "square", 0.07, 0.04);
      setTimeout(() => playTone(1040, "square", 0.11, 0.04), 95);
    },
    heartbeat: () => {
      playTone(68, "sine", 0.13, 0.14);
      setTimeout(() => playTone(58, "sine", 0.16, 0.12), 145);
    },
    success: () => {
      playTone(440, "triangle", 0.12, 0.06);
      setTimeout(() => playTone(660, "triangle", 0.22, 0.06), 110);
    }
  };

  // ===========================================================================
  // 2. THREE.JS YÜKSEK DETAYLI 3D DÜNYA MOTORU (PROSEDÜREL PBR SAHNELER)
  // ===========================================================================
  const World3D = (() => {
    if (typeof THREE === "undefined") {
      return { setScene: () => {} };
    }

    const renderer = new THREE.WebGLRenderer({
      canvas: el.worldCanvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x14100c, 0.042);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 120);
    const camTarget = new THREE.Vector3(0, 1.5, 0);
    const camDesiredPos = new THREE.Vector3(0, 2.4, 8.5);
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Prosedürel kanvas dokuları (Server LED'leri, Röntgen, Kod Ekranı)
    function makeScreenTexture(type) {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 160;
      const ctx = c.getContext("2d");

      if (type === "xray") {
        ctx.fillStyle = "#16242b";
        ctx.fillRect(0, 0, 256, 160);
        ctx.strokeStyle = "#8bc6d9";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(95, 80, 32, 52, -0.1, 0, Math.PI * 2);
        ctx.ellipse(161, 80, 32, 52, 0.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(217, 95, 72, 0.65)";
        ctx.beginPath();
        ctx.arc(86, 94, 12, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === "server") {
        ctx.fillStyle = "#0b0d10";
        ctx.fillRect(0, 0, 256, 160);
        for (let y = 10; y < 150; y += 16) {
          ctx.fillStyle = "#1c2026";
          ctx.fillRect(12, y, 232, 11);
          for (let x = 20; x < 230; x += 18) {
            ctx.fillStyle = Math.random() > 0.35 ? "#d99b48" : "#7ea186";
            ctx.fillRect(x, y + 3, 6, 4);
          }
        }
      } else {
        ctx.fillStyle = "#121512";
        ctx.fillRect(0, 0, 256, 160);
        ctx.fillStyle = "#d99b48";
        ctx.font = "11px monospace";
        const lines = [
          "0x004F9A: MOV EAX, [ESP+0x14]",
          "0x004F9E: XOR ECX, 0x99A1",
          "KERNEL_RING0_HOOK :: READY",
          "AIRGAP_SHIELD: ACTIVE [100%]",
          "TRACE_ROUTE: NULL_PROXY"
        ];
        lines.forEach((l, i) => ctx.fillText(l, 12, 24 + i * 24));
      }

      const tex = new THREE.CanvasTexture(c);
      tex.needsUpdate = true;
      return tex;
    }

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Yüzen 3D toz partikülleri
    const dustGeo = new THREE.BufferGeometry();
    const dustCount = 260;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPos[i] = (Math.random() - 0.5) * 24;
      dustPos[i + 1] = Math.random() * 9;
      dustPos[i + 2] = (Math.random() - 0.5) * 24;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: 0xe6c896, size: 0.055, transparent: true, opacity: 0.45 });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    const animatedObjects = [];

    function clearWorld() {
      animatedObjects.length = 0;
      while (worldGroup.children.length > 0) {
        const obj = worldGroup.children[0];
        worldGroup.remove(obj);
      }
    }

    function addBaseFloor(colorHex, roughness = 0.85) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(50, 50),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness, metalness: 0.1 })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.receiveShadow = true;
      worldGroup.add(floor);
    }

    function buildDeskWorkstation(x, z, screenType) {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b281c, roughness: 0.7 });
      const metalMat = new THREE.MeshStandardMaterial({ color: 0x22252a, roughness: 0.4, metalness: 0.7 });

      // Masa tablası ve ayakları
      const top = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.5), woodMat);
      top.position.y = 1.1;
      top.castShadow = true;
      top.receiveShadow = true;
      group.add(top);

      [[-1.5, -0.6], [1.5, -0.6], [-1.5, 0.6], [1.5, 0.6]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.1, 0.1), metalMat);
        leg.position.set(lx, 0.55, lz);
        leg.castShadow = true;
        group.add(leg);
      });

      // Çift Monitörlü Sistem
      [-0.65, 0.65].forEach((mx, idx) => {
        const stand = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.35, 0.12), metalMat);
        stand.position.set(mx, 1.32, -0.2);
        group.add(stand);

        const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.72, 0.08), metalMat);
        bezel.position.set(mx, 1.72, -0.2);
        bezel.rotation.y = idx === 0 ? 0.14 : -0.14;
        bezel.castShadow = true;
        group.add(bezel);

        const screen = new THREE.Mesh(
          new THREE.PlaneGeometry(1.05, 0.62),
          new THREE.MeshBasicMaterial({ map: makeScreenTexture(screenType) })
        );
        screen.position.set(mx, 1.72, -0.155);
        screen.rotation.y = idx === 0 ? 0.14 : -0.14;
        group.add(screen);
      });

      // Masa lambası
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.06, 16), metalMat);
      lampBase.position.set(-1.35, 1.19, 0.2);
      group.add(lampBase);

      const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 10), metalMat);
      lampArm.position.set(-1.35, 1.52, 0.15);
      lampArm.rotation.x = 0.2;
      group.add(lampArm);

      const lampShade = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.26, 16, 1, true),
        new THREE.MeshStandardMaterial({ color: 0xb8762e, side: THREE.DoubleSide })
      );
      lampShade.position.set(-1.35, 1.82, 0.25);
      lampShade.rotation.x = 0.45;
      group.add(lampShade);

      const deskLight = new THREE.PointLight(0xffb457, 3.2, 7);
      deskLight.position.set(-1.2, 1.72, 0.35);
      deskLight.castShadow = true;
      group.add(deskLight);

      worldGroup.add(group);
    }

    function buildDesertRVScene() {
      scene.fog = new THREE.FogExp2(0x2b190e, 0.028);
      addBaseFloor(0x5c361e, 0.95);

      // Arka planda New Mexico kızıl kaya platoları (Mesas)
      const mesaMat = new THREE.MeshStandardMaterial({ color: 0x4a2715, roughness: 0.92 });
      [
        { x: -9, z: -18, rTop: 3.5, rBot: 6.5, h: 5.5 },
        { x: 8, z: -22, rTop: 5.0, rBot: 8.5, h: 7.0 },
        { x: 0, z: -28, rTop: 7.5, rBot: 12.0, h: 6.2 }
      ].forEach((m) => {
        const mesa = new THREE.Mesh(new THREE.CylinderGeometry(m.rTop, m.rBot, m.h, 7), mesaMat);
        mesa.position.set(m.x, m.h / 2 - 0.1, m.z);
        worldGroup.add(mesa);
      });

      // Detaylı 1986 Karavan (RV) Montajı
      const rv = new THREE.Group();
      rv.position.set(0.4, 0, -2.5);
      rv.rotation.y = -0.38;

      const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd9cfb8, roughness: 0.65 });
      const stripeMat = new THREE.MeshStandardMaterial({ color: 0xa85828, roughness: 0.6 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.5, metalness: 0.5 });
      const glowWinMat = new THREE.MeshBasicMaterial({ color: 0xffb347 });

      const chassis = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.1, 2.3), bodyMat);
      chassis.position.y = 1.45;
      chassis.castShadow = true;
      rv.add(chassis);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.64, 0.38, 2.34), stripeMat);
      stripe.position.y = 1.32;
      rv.add(stripe);

      // Ön kabin eğimi
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.35, 2.2), bodyMat);
      cab.position.set(-3.1, 1.08, 0);
      cab.castShadow = true;
      rv.add(cab);

      // Işıklı yan pencereler (İçerideki sunucu/çalışma ışığı)
      [-0.8, 1.1].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), glowWinMat);
        win.position.set(wx, 1.78, 1.16);
        rv.add(win);
      });

      // Tekerlekler
      [[-2.5, 1.1], [1.6, 1.1], [-2.5, -1.1], [1.6, -1.1]].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.28, 18), darkMat);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wx, 0.44, wz);
        rv.add(wheel);
      });

      // Çatıdaki Faraday Anteni ve Klima Ünitesi
      const ac = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.25, 0.8), darkMat);
      ac.position.set(0.5, 2.62, 0);
      rv.add(ac);

      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.025, 2.4, 8), darkMat);
      antenna.position.set(2.1, 3.6, 0.4);
      rv.add(antenna);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xd99b48 })
      );
      beacon.position.set(2.1, 4.82, 0.4);
      rv.add(beacon);
      animatedObjects.push({ mesh: beacon, type: "pulse" });

      worldGroup.add(rv);

      // Gün batımı yönlü ışık
      const sun = new THREE.DirectionalLight(0xff9c4a, 2.4);
      sun.position.set(-8, 7, -10);
      sun.castShadow = true;
      worldGroup.add(sun);

      const fill = new THREE.AmbientLight(0x5c3a24, 1.1);
      worldGroup.add(fill);
    }

    function buildDataCenterScene() {
      scene.fog = new THREE.FogExp2(0x0c0e10, 0.045);
      addBaseFloor(0x16181c, 0.35);

      const rackMat = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.35, metalness: 0.8 });
      const ledTex = makeScreenTexture("server");
      const faceMat = new THREE.MeshBasicMaterial({ map: ledTex });

      // İki sıra dev sunucu kabini
      [-3.4, 3.4].forEach((rx) => {
        for (let rz = -6; rz <= 1; rz += 2.2) {
          const rack = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.4, 1.5), rackMat);
          rack.position.set(rx, 1.7, rz);
          rack.castShadow = true;
          worldGroup.add(rack);

          const front = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 3.1), faceMat);
          front.position.set(rx + (rx < 0 ? 0.71 : -0.71), 1.7, rz);
          front.rotation.y = rx < 0 ? Math.PI / 2 : -Math.PI / 2;
          worldGroup.add(front);
        }
      });

      // Merkezde dönen Kristal / Çekirdek Soğutma Sütunu
      const coreGroup = new THREE.Group();
      coreGroup.position.set(0, 1.8, -3.5);

      const glassCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.75, 3.2, 24, 1, true),
        new THREE.MeshStandardMaterial({
          color: 0x8fb8c9,
          transparent: true,
          opacity: 0.25,
          roughness: 0.1,
          side: THREE.DoubleSide
        })
      );
      coreGroup.add(glassCylinder);

      const innerCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.48, 1),
        new THREE.MeshStandardMaterial({
          color: 0xd99b48,
          emissive: 0xb86b24,
          emissiveIntensity: 0.9,
          wireframe: true
        })
      );
      coreGroup.add(innerCore);
      animatedObjects.push({ mesh: innerCore, type: "spin" });

      const coreLight = new THREE.PointLight(0xd99b48, 3.5, 11);
      coreGroup.add(coreLight);

      worldGroup.add(coreGroup);
      worldGroup.add(new THREE.AmbientLight(0x2a323d, 1.2));
    }

    function buildInteriorScene(mode) {
      scene.fog = new THREE.FogExp2(mode === "hospital" ? 0x151817 : 0x14100c, 0.048);
      addBaseFloor(mode === "hospital" ? 0x222625 : 0x1f1914, 0.75);

      // Arka duvar
      const wall = new THREE.Mesh(
        new THREE.PlaneGeometry(26, 10),
        new THREE.MeshStandardMaterial({ color: mode === "hospital" ? 0x2a302e : 0x261e18, roughness: 0.9 })
      );
      wall.position.set(0, 5, -5.5);
      wall.receiveShadow = true;
      worldGroup.add(wall);

      if (mode === "hospital") {
        // Duvara monteli ışıklı Röntgen Panosu
        const xrayFrame = new THREE.Mesh(
          new THREE.BoxGeometry(2.4, 1.5, 0.12),
          new THREE.MeshStandardMaterial({ color: 0x1b1e20, metalness: 0.6 })
        );
        xrayFrame.position.set(-1.8, 2.3, -5.4);
        worldGroup.add(xrayFrame);

        const xrayScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(2.2, 1.3),
          new THREE.MeshBasicMaterial({ map: makeScreenTexture("xray") })
        );
        xrayScreen.position.set(-1.8, 2.3, -5.33);
        worldGroup.add(xrayScreen);

        const light = new THREE.SpotLight(0xdce8eb, 3.2, 16, Math.PI / 4, 0.5);
        light.position.set(0, 6, 2);
        light.castShadow = true;
        worldGroup.add(light);
      } else {
        buildDeskWorkstation(0, -2.2, mode === "night" ? "server" : "code");
        const overhead = new THREE.SpotLight(0xffb866, 3.4, 16, Math.PI / 3, 0.6);
        overhead.position.set(0, 5.8, -1);
        overhead.castShadow = true;
        worldGroup.add(overhead);
      }

      worldGroup.add(new THREE.AmbientLight(0x3a3228, 1.0));
    }

    function setScene(mood) {
      clearWorld();
      if (mood === "desert") {
        buildDesertRVScene();
        camDesiredPos.set(0, 2.3, 7.6);
        camTarget.set(0, 1.4, -2.5);
      } else if (mood === "lab") {
        buildDataCenterScene();
        camDesiredPos.set(0, 2.2, 6.2);
        camTarget.set(0, 1.7, -3.5);
      } else {
        buildInteriorScene(mood);
        camDesiredPos.set(0, 2.1, 6.4);
        camTarget.set(0, 1.4, -2.5);
      }
    }

    function animate() {
      requestAnimationFrame(animate);
      const t = performance.now() * 0.001;

      // Kamera nefes alma ve yumuşak fare paralaksı
      camera.position.x += (camDesiredPos.x + mouseX - camera.position.x) * 0.04;
      camera.position.y += (camDesiredPos.y - mouseY + Math.sin(t * 0.8) * 0.06 - camera.position.y) * 0.04;
      camera.position.z += (camDesiredPos.z - camera.position.z) * 0.04;
      camera.lookAt(camTarget);

      dustPoints.rotation.y = t * 0.02;

      for (const item of animatedObjects) {
        if (item.type === "spin") {
          item.mesh.rotation.y = t * 0.7;
          item.mesh.rotation.x = Math.sin(t * 0.5) * 0.25;
        } else if (item.type === "pulse") {
          item.mesh.scale.setScalar(0.85 + Math.sin(t * 4) * 0.3);
        }
      }

      renderer.render(scene, camera);
    }

    animate();
    return { setScene };
  })();

  // ===========================================================================
  // 3. YÜKSEK DETAYLI ÇİZGİ ROMAN / KARAKALEM PORTRELER
  // ===========================================================================
  function buildCharacterSVG(charKey) {
    if (!charKey) return "";
    const isArchitect = charKey === "architect" || (charKey === "arthur" && state.ego >= 40 && !state.cleanPath);
    const strokeCol = charKey === "tuco" || charKey === "hank" ? "#a63429" : "#d99b48";

    const hat = isArchitect
      ? `<path d="M44 78 Q120 44 196 78 L216 88 Q120 80 24 88 Z" fill="#120f0c" stroke="#d99b48" stroke-width="1.6"/>
         <path d="M68 78 L78 36 Q120 24 162 36 L172 78 Z" fill="#191511" stroke="#3d3328" stroke-width="1"/>`
      : `<path d="M74 96 Q76 54 120 52 Q164 54 166 96 Q155 72 120 70 Q85 72 74 96 Z" fill="#2b241d"/>`;

    const glasses = (charKey === "arthur" || isArchitect || charKey === "victor" || charKey === "david")
      ? `<rect x="80" y="106" width="32" height="17" rx="2" fill="rgba(235,226,207,0.06)" stroke="#ebe2cf" stroke-width="2.2"/>
         <rect x="128" y="106" width="32" height="17" rx="2" fill="rgba(235,226,207,0.06)" stroke="#ebe2cf" stroke-width="2.2"/>
         <line x1="112" y1="114" x2="128" y2="114" stroke="#ebe2cf" stroke-width="2"/>`
      : "";

    const beard = (isArchitect || charKey === "jesse" || charKey === "tuco")
      ? `<path d="M84 140 Q120 174 156 140 Q145 162 120 164 Q95 162 84 140 Z" fill="rgba(20,16,12,0.75)"/>`
      : "";

    return `
      <svg viewBox="0 0 240 310" width="100%" height="100%">
        <defs>
          <linearGradient id="coat_${charKey}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#241e18"/>
            <stop offset="100%" stop-color="#0f0c09"/>
          </linearGradient>
        </defs>
        <!-- Omuzlar ve Ceket Yakası -->
        <path d="M26 306 Q44 202 120 194 Q196 202 214 306 Z" fill="url(#coat_${charKey})" stroke="${strokeCol}" stroke-width="1.5"/>
        <path d="M92 196 L120 245 L148 196" fill="#ebe2cf" opacity="0.16"/>
        <path d="M86 196 L112 248 L96 254 L76 204 Z" fill="#17130f" stroke="${strokeCol}" stroke-width="1"/>
        <path d="M154 196 L128 248 L144 254 L164 204 Z" fill="#17130f" stroke="${strokeCol}" stroke-width="1"/>
        <!-- Boyun ve Yüz Hattı -->
        <rect x="103" y="164" width="34" height="36" fill="#1b1612"/>
        <path d="M76 102 C76 66 164 66 164 102 C164 144 146 172 120 174 C94 172 76 144 76 102 Z" fill="#211b16" stroke="#ebe2cf" stroke-width="1.7"/>
        <!-- Gölge Katmanı -->
        <path d="M120 68 C148 68 164 86 164 102 C164 144 146 172 120 174 Z" fill="rgba(0,0,0,0.28)"/>
        <!-- Kaşlar, Gözler ve Burun -->
        <path d="M84 101 Q96 97 108 101" stroke="#ebe2cf" stroke-width="2.2" fill="none"/>
        <path d="M132 101 Q144 97 156 101" stroke="#ebe2cf" stroke-width="2.2" fill="none"/>
        <circle cx="96" cy="114" r="2.6" fill="#ebe2cf"/>
        <circle cx="144" cy="114" r="2.6" fill="#ebe2cf"/>
        <path d="M120 112 L116 132 L123 134" stroke="#a89f91" stroke-width="1.8" fill="none"/>
        <path d="M102 146 Q120 151 138 146" stroke="#c7bba8" stroke-width="2" fill="none"/>
        ${beard}
        ${glasses}
        ${hat}
      </svg>
    `;
  }

  // ===========================================================================
  // 4. RDR2 DEFTER ESKİZLERİ
  // ===========================================================================
  function getSketchSVG(key) {
    const sketches = {
      lungs: `
        <svg viewBox="0 0 240 160" width="220" height="150">
          <path d="M120 20 L120 65 M120 65 L95 85 M120 65 L145 85" stroke="#1e1a15" stroke-width="2.5" fill="none"/>
          <path d="M95 55 C60 60 55 125 90 135 C108 140 112 110 112 75 Z" stroke="#1e1a15" stroke-width="2" fill="none"/>
          <path d="M145 55 C180 60 185 125 150 135 C132 140 128 110 128 75 Z" stroke="#1e1a15" stroke-width="2" fill="none"/>
          <circle cx="82" cy="96" r="11" stroke="#a63429" stroke-width="2" fill="rgba(166,52,41,0.2)"/>
        </svg>`,
      rv: `
        <svg viewBox="0 0 240 160" width="220" height="150">
          <rect x="38" y="55" width="155" height="62" rx="4" stroke="#1e1a15" stroke-width="2" fill="none"/>
          <line x1="38" y1="84" x2="193" y2="84" stroke="#b86b35" stroke-width="3"/>
          <circle cx="72" cy="120" r="13" stroke="#1e1a15" stroke-width="2.5" fill="#e2d7c1"/>
          <circle cx="162" cy="120" r="13" stroke="#1e1a15" stroke-width="2.5" fill="#e2d7c1"/>
          <text x="52" y="75" font-family="Courier New" font-size="10" fill="#1e1a15">FARADAY RV</text>
        </svg>`,
      kernel: `
        <svg viewBox="0 0 240 160" width="220" height="150">
          <rect x="52" y="28" width="136" height="26" stroke="#1e1a15" stroke-width="2" fill="none"/>
          <rect x="52" y="66" width="136" height="26" stroke="#a63429" stroke-width="2" fill="rgba(166,52,41,0.12)"/>
          <rect x="52" y="104" width="136" height="26" stroke="#1e1a15" stroke-width="2" fill="none"/>
          <text x="64" y="83" font-family="Courier New" font-size="11" fill="#a63429">RING-0 ZERO-DAY</text>
        </svg>`,
      clean: `
        <svg viewBox="0 0 240 160" width="220" height="150">
          <path d="M120 26 L166 46 L166 86 C166 114 144 130 120 138 C96 130 74 114 74 86 L74 46 Z" stroke="#1e1a15" stroke-width="2.2" fill="none"/>
          <path d="M102 82 L115 95 L142 66" stroke="#1e1a15" stroke-width="2.5" fill="none"/>
        </svg>`
    };
    return sketches[key] || sketches.lungs;
  }

  // ===========================================================================
  // 5. OYUN MOTORU VE DURUM YÖNETİMİ
  // ===========================================================================
  let timerInterval = null;
  let whisperTimer = null;

  function switchScreen(target) {
    el.menuScreen.classList.remove("active");
    el.gameScreen.classList.remove("active");
    target.classList.add("active");
  }

  function showCornerNote(text) {
    if (!text) return;
    clearTimeout(whisperTimer);
    el.whisperToast.textContent = text;
    el.whisperToast.classList.add("show");
    whisperTimer = setTimeout(() => el.whisperToast.classList.remove("show"), 3500);
  }

  function addJournalNote(noteText, sketchKey) {
    if (sketchKey) state.currentSketch = sketchKey;
    if (noteText) {
      state.journalEntries.unshift({
        date: `Gün ${state.journalEntries.length + 1} · Kayıt`,
        text: noteText
      });
      el.journalDot.hidden = false;
    }
  }

  function applyEffects(effects) {
    if (!effects) return;
    if (typeof effects.cash === "number") state.cash = Math.max(0, state.cash + effects.cash);
    if (typeof effects.ego === "number") state.ego += effects.ego;
    if (typeof effects.heat === "number") state.heat += effects.heat;
    if (typeof effects.jesseLoyalty === "number") state.jesseLoyalty += effects.jesseLoyalty;
    if (typeof effects.health === "number") state.health = Math.max(10, Math.min(100, state.health + effects.health));
    if (typeof effects.cleanPath === "boolean") state.cleanPath = effects.cleanPath;
    if (effects.journalNote || effects.sketch) addJournalNote(effects.journalNote, effects.sketch);
    updateHUD();
  }

  function updateHUD() {
    el.hudCash.textContent = `$${state.cash.toLocaleString("en-US")}`;
    el.conditionText.textContent =
      state.health >= 70 ? "Durum: Dengeli" : state.health >= 45 ? "Durum: Yorgun" : "Durum: Bitkin (İlaç Gerekli)";

    if (state.unreadSms > 0) {
      el.smsBadge.hidden = false;
      el.smsBadge.textContent = String(state.unreadSms);
      el.btnPhone.classList.add("ringing");
    } else {
      el.smsBadge.hidden = true;
      el.btnPhone.classList.remove("ringing");
    }
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function startCountdown(seconds, timeoutTarget) {
    el.timerTrack.hidden = false;
    el.timerFill.style.width = "100%";
    const totalMs = seconds * 1000;
    const start = Date.now();
    let lastBeat = 0;

    timerInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.max(0, 100 - (elapsed / totalMs) * 100);
      el.timerFill.style.width = `${pct}%`;

      if (elapsed - lastBeat >= 850) {
        sfx.heartbeat();
        lastBeat = elapsed;
      }

      if (elapsed >= totalMs) {
        clearInterval(timerInterval);
        el.timerTrack.hidden = true;
        if (timeoutTarget) showScene(timeoutTarget);
      }
    }, 50);
  }

  function showScene(id, focusTitle = true) {
    clearInterval(timerInterval);
    el.timerTrack.hidden = true;

    // Eğer OPSEC izi (heat) çok yükseldiyse yakalanma sahnesine dallan
    if (id === "ch5_confrontation" && state.heat >= 45 && !state.cleanPath) {
      id = "ending_traced";
    }

    if (typeof story === "undefined" || !story[id]) {
      console.error("Sahne bulunamadı:", id);
      return;
    }

    const scene = story[id];
    state.sceneId = id;
    state.lineIndex = 0;
    saveGame();

    World3D.setScene(scene.bg || "desert");
    el.chapterLabel.textContent = scene.chapter || "Bölüm 1";
    el.place.textContent = scene.place || "";
    el.title.textContent = scene.title || "";
    updateHUD();

    el.portraitLeft.innerHTML = buildCharacterSVG(scene.leftChar || "arthur");
    el.portraitRight.innerHTML = buildCharacterSVG(scene.rightChar || "");

    el.hotspotsLayer.replaceChildren();
    if (Array.isArray(scene.hotspots)) {
      for (const hs of scene.hotspots) {
        const pin = document.createElement("button");
        pin.type = "button";
        pin.className = "hotspot-pin";
        pin.style.left = `${hs.x}%`;
        pin.style.top = `${hs.y}%`;
        pin.textContent = hs.label;
        pin.addEventListener("click", () => {
          sfx.paper();
          el.inspectTitle.textContent = hs.title;
          el.inspectBody.textContent = hs.description;
          el.inspectModal.hidden = false;
        });
        el.hotspotsLayer.append(pin);
      }
    }

    if (scene.phoneTrigger && !scene._smsTriggered) {
      scene._smsTriggered = true;
      state.pendingSms = scene.phoneTrigger;
      state.smsHistory.push({
        sender: scene.phoneTrigger.sender,
        text: scene.phoneTrigger.message,
        sent: false
      });
      state.unreadSms += 1;
      sfx.sms();
      updateHUD();
      showCornerNote("Kapaklı telefona şifreli mesaj düştü.");
    }

    renderLine(scene, focusTitle);
  }

  function renderLine(scene, focusTitle = false) {
    const entries = scene.dialogue || [{ speaker: "Anlatıcı", text: "" }];
    const current = entries[state.lineIndex] || entries[0];

    el.speakerName.textContent = current.speaker || "Arthur";
    el.speakerRole.textContent = current.role || "";
    el.prose.replaceChildren();

    const p = document.createElement("p");
    p.textContent = current.text;
    if (current.thought) p.classList.add("thought");
    el.prose.append(p);

    const isLast = state.lineIndex >= entries.length - 1;

    if (!isLast) {
      el.nextWrap.hidden = false;
      el.choices.hidden = true;
      el.btnNext.onclick = () => {
        sfx.paper();
        state.lineIndex += 1;
        renderLine(scene, false);
      };
      if (focusTitle) el.title.focus();
      return;
    }

    el.nextWrap.hidden = true;
    el.choices.hidden = false;
    el.choices.replaceChildren();

    if (scene.timer && scene.timeoutTarget) {
      startCountdown(scene.timer, scene.timeoutTarget);
    }

    const list = scene.choices || [{ text: "Baştan başla ve farklı kararlar dene", next: "start" }];
    for (const choice of list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = choice.text;
      btn.addEventListener("click", () => {
        sfx.paper();
        clearInterval(timerInterval);
        el.timerTrack.hidden = true;
        applyEffects(choice.effects);
        if (choice.whisper) showCornerNote(choice.whisper);

        if (choice.taskType) {
          openSimulationTask(choice.taskType, () => showScene(choice.next));
        } else if (choice.next) {
          showScene(choice.next);
        }
      });
      el.choices.append(btn);
    }

    if (focusTitle) el.title.focus();
  }

  // ===========================================================================
  // 6. YENİ SİMÜLASYON GÖREV MOTORU (MET PİŞİRME YERİNE 3 FARKLI GÖREV TİPİ)
  // ===========================================================================
  function openSimulationTask(taskType, onFinished) {
    const ctx = el.simCanvas.getContext("2d");
    el.simModal.hidden = false;
    el.btnSimDone.hidden = true;
    el.simControls.replaceChildren();

    let running = true;

    if (taskType === "faraday_grid") {
      // GÖREV 1: FARADAY KAFESİ & JENERATÖR YÜK DENGESİ SİMÜLASYONU
      el.simTag.textContent = "SİMÜLASYON // DONANIM & GÜÇ YÖNETİMİ";
      el.simTitle.textContent = "Karavan Faraday Kafesi & Jeneratör Dengesi";
      el.simDesc.textContent =
        "Dışarıya radyo sinyali sızdırmamak için Faraday perdesini aktif tutarken jeneratör voltajını ve soğutma fanını 10 saniye boyunca güvenli aralıkta dengele.";

      let shieldOn = true;
      let fanHigh = false;
      let temp = 48;
      let leak = 10;
      let timer = 0;

      const btnShield = document.createElement("button");
      btnShield.className = "sim-ctrl-btn active-toggle";
      btnShield.textContent = "Faraday Perdesi: AÇIK";
      btnShield.onclick = () => {
        sfx.switchClick();
        shieldOn = !shieldOn;
        btnShield.classList.toggle("active-toggle", shieldOn);
        btnShield.textContent = shieldOn ? "Faraday Perdesi: AÇIK" : "Faraday Perdesi: KAPALI";
      };

      const btnFan = document.createElement("button");
      btnFan.className = "sim-ctrl-btn";
      btnFan.textContent = "Soğutma Fanı: NORMAL";
      btnFan.onclick = () => {
        sfx.switchClick();
        fanHigh = !fanHigh;
        btnFan.classList.toggle("active-toggle", fanHigh);
        btnFan.textContent = fanHigh ? "Soğutma Fanı: YÜKSEK" : "Soğutma Fanı: NORMAL";
      };

      el.simControls.append(btnShield, btnFan);

      function tick() {
        if (!running) return;
        const w = el.simCanvas.width;
        const h = el.simCanvas.height;
        ctx.clearRect(0, 0, w, h);

        if (timer < 10) {
          timer += 0.016;
          temp += (shieldOn ? 0.14 : -0.05) + (fanHigh ? -0.22 : 0.08);
          temp = Math.max(30, Math.min(95, temp));
          leak += shieldOn ? -0.15 : 0.28;
          leak = Math.max(0, Math.min(100, leak));
          el.simStatus.textContent = `Kalan Süre: ${Math.max(0, 10 - timer).toFixed(1)} sn`;
        } else {
          el.simStatus.textContent = "Sistem Stabilize Edildi!";
          el.btnSimDone.hidden = false;
        }

        // Analog ibreler ve çubuklar
        ctx.fillStyle = "#ebe2cf";
        ctx.font = "13px Courier New";
        ctx.fillText(`ÇEKİRDEK SICAKLIĞI: ${Math.round(temp)}°C`, 40, 50);
        ctx.fillStyle = "#241f1a";
        ctx.fillRect(40, 62, 520, 18);
        ctx.fillStyle = temp > 78 ? "#a63429" : "#d99b48";
        ctx.fillRect(40, 62, (temp / 100) * 520, 18);

        ctx.fillStyle = "#ebe2cf";
        ctx.fillText(`SİNYAL SIZINTI RİSKİ: %${Math.round(leak)}`, 40, 125);
        ctx.fillStyle = "#241f1a";
        ctx.fillRect(40, 137, 520, 18);
        ctx.fillStyle = leak > 60 ? "#a63429" : "#7ea186";
        ctx.fillRect(40, 137, (leak / 100) * 520, 18);

        ctx.fillStyle = "#241f1a";
        ctx.fillRect(40, 195, 520, 10);
        ctx.fillStyle = "#ebe2cf";
        ctx.fillRect(40, 195, Math.min(1, timer / 10) * 520, 10);

        requestAnimationFrame(tick);
      }

      el.btnSimDone.onclick = () => {
        running = false;
        el.simModal.hidden = true;
        if (leak > 55 || temp > 82) {
          state.heat += 15;
          showCornerNote("Isı yükseldiği için Faraday perdesini aralamak zorunda kaldın. İz riski arttı.");
        } else {
          sfx.success();
          showCornerNote("Sıfır sinyal sızıntısıyla test tamamlandı.");
        }
        onFinished();
      };

      tick();
    } else if (taskType === "trace_reroute") {
      // GÖREV 2: FBI İZ SÜRME & PROXY DÜĞÜM YÖNLENDİRME SİMÜLASYONU
      el.simTag.textContent = "SİMÜLASYON // OPSEC & AĞ GÜVENLİĞİ";
      el.simTitle.textContent = "FBI İz Takibini Şifreli Düğümlerden Saptır";
      el.simDesc.textContent =
        "Hank'in siber birimi sunucu bağlantısını izliyor! Aşağıdaki 3 şifreli aktarma düğümünü (Relay) sırayla kilitleyerek izi boşa çıkar.";

      const nodes = [
        { id: 0, label: "Zürih Proxy", x: 140, y: 120, locked: false },
        { id: 1, label: "Reykjavik Tor", x: 300, y: 75, locked: false },
        { id: 2, label: "Panama Tünel", x: 460, y: 135, locked: false }
      ];
      let tracePct = 0;

      nodes.forEach((n) => {
        const b = document.createElement("button");
        b.className = "sim-ctrl-btn";
        b.textContent = `${n.label} Kilitle`;
        b.onclick = () => {
          sfx.switchClick();
          n.locked = true;
          b.disabled = true;
          b.classList.add("active-toggle");
          b.textContent = `${n.label}: KİLİTLİ`;
          if (nodes.every((x) => x.locked)) {
            el.simStatus.textContent = "Bağlantı İzi Tamamen Silindi!";
            el.btnSimDone.hidden = false;
          }
        };
        el.simControls.append(b);
      });

      function tickTrace() {
        if (!running) return;
        const w = el.simCanvas.width;
        const h = el.simCanvas.height;
        ctx.clearRect(0, 0, w, h);

        if (!nodes.every((x) => x.locked) && tracePct < 100) {
          tracePct += 0.22;
          el.simStatus.textContent = `FBI İz Yaklaşımı: %${Math.round(tracePct)}`;
        }

        // Bağlantı hatları
        ctx.strokeStyle = "#544638";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(50, 120);
        nodes.forEach((n) => ctx.lineTo(n.x, n.y));
        ctx.lineTo(550, 120);
        ctx.stroke();

        // Düğümler
        nodes.forEach((n) => {
          ctx.fillStyle = n.locked ? "#7ea186" : "#241f1a";
          ctx.strokeStyle = n.locked ? "#ebe2cf" : "#d99b48";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#ebe2cf";
          ctx.font = "11px Courier New";
          ctx.fillText(n.label, n.x - 36, n.y - 26);
        });

        // İz çubuğu
        ctx.fillStyle = "#241f1a";
        ctx.fillRect(40, 204, 520, 10);
        ctx.fillStyle = tracePct > 70 ? "#a63429" : "#d99b48";
        ctx.fillRect(40, 204, (tracePct / 100) * 520, 10);

        requestAnimationFrame(tickTrace);
      }

      el.btnSimDone.onclick = () => {
        running = false;
        el.simModal.hidden = true;
        if (tracePct >= 85) {
          state.heat += 20;
          showCornerNote("Son anda bağlantıyı kestin ama FBI kısmi bir IP kaydı yakaladı.");
        } else {
          sfx.success();
          state.heat = Math.max(0, state.heat - 10);
          showCornerNote("İz tamamen saptırıldı. Ağda hiçbir dijital ayak izin kalmadı.");
        }
        onFinished();
      };

      tickTrace();
    } else {
      // GÖREV 3: GÜNLÜK YAŞAM, BÜTÇE & TEDAVİ SİMÜLASYONU
      el.simTag.textContent = "SİMÜLASYON // HAYATTA KALMA & BÜTÇE";
      el.simTitle.textContent = "Aylık Giderler, İlaç Tedavisi ve Zaman Yönetimi";
      el.simDesc.textContent =
        "Ev ipoteği, hastane faturaları ve sağlık durumun birikmiş durumda. Elindeki bütçeyi nasıl dağıtacağına karar ver.";

      const actions = [
        {
          label: "Özel İmmünoterapi İlacı Al (-$2,500 · Sağlık +25)",
          cost: 2500,
          run: () => {
            state.cash -= 2500;
            state.health = Math.min(100, state.health + 25);
            addJournalNote("Özel ilaç dozunu aldım. Nefes darlığım biraz hafifledi.");
          }
        },
        {
          label: "Gecikmiş Ev İpoteği Taksitini Öde (-$3,500 · Aile Güvende)",
          cost: 3500,
          run: () => {
            state.cash -= 3500;
            addJournalNote("Banka ipoteğinin bu ayki taksitini yatırdım. Claire icra tehlikesini öğrenmeyecek.");
          }
        },
        {
          label: "Gece Ek Mesai Yap (+$1,800 · Sağlık -12)",
          cost: 0,
          run: () => {
            state.cash += 1800;
            state.health = Math.max(15, state.health - 12);
          }
        }
      ];

      function renderBudgetCanvas() {
        const w = el.simCanvas.width;
        const h = el.simCanvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#ebe2cf";
        ctx.font = "15px Courier New";
        ctx.fillText(`MEVCUT KASA: $${state.cash.toLocaleString("en-US")}`, 40, 56);
        ctx.fillText(`FİZİKSEL DAYANIKLILIK: %${state.health}`, 40, 96);
        ctx.fillText(`DİJİTAL İZ RİSKİ: ${state.heat >= 35 ? "YÜKSEK" : "KONTROL ALTINDA"}`, 40, 136);
        ctx.fillStyle = "#aba193";
        ctx.font = "12px Georgia";
        ctx.fillText("İstediğin işlemleri yaptıktan sonra aşağıdaki butonla hikayeye devam edebilirsin.", 40, 188);
      }

      actions.forEach((act) => {
        const b = document.createElement("button");
        b.className = "sim-ctrl-btn";
        b.textContent = act.label;
        b.disabled = act.cost > 0 && state.cash < act.cost;
        b.onclick = () => {
          sfx.paper();
          act.run();
          updateHUD();
          renderBudgetCanvas();
          if (act.cost > 0) b.disabled = true;
        };
        el.simControls.append(b);
      });

      el.simStatus.textContent = "Karar Bekleniyor";
      el.btnSimDone.hidden = false;
      renderBudgetCanvas();

      el.btnSimDone.onclick = () => {
        el.simModal.hidden = true;
        onFinished();
      };
    }
  }

  // ===========================================================================
  // 7. DEFTER, TELEFON VE MENÜ ETKİLEŞİMLERİ
  // ===========================================================================
  el.btnJournal.addEventListener("click", () => {
    sfx.paper();
    el.journalDot.hidden = true;
    el.journalSketch.innerHTML = getSketchSVG(state.currentSketch);
    const captions = {
      lungs: "St. Jude Hastanesi röntgen çizimi.",
      rv: "Faraday kafesli 1986 karavan sunucu düzeni.",
      kernel: "Ring-0 bellek taşması ve kök erişim şeması.",
      clean: "Sıfır bilgi (Zero-Knowledge) güvenlik yaması."
    };
    el.journalCaption.textContent = captions[state.currentSketch] || "Sistem notları.";
    el.journalEntries.replaceChildren();

    for (const item of state.journalEntries) {
      const div = document.createElement("div");
      div.className = "journal-entry";
      div.innerHTML = `<strong style="font-family:Courier New;font-size:11px;color:#a63429;">${item.date}</strong><br/>${item.text}`;
      el.journalEntries.append(div);
    }
    el.journalModal.hidden = false;
  });

  el.btnCloseJournal.addEventListener("click", () => {
    el.journalModal.hidden = true;
  });

  el.btnPhone.addEventListener("click", () => {
    sfx.paper();
    state.unreadSms = 0;
    updateHUD();
    el.smsThread.replaceChildren();
    el.smsReplies.replaceChildren();

    if (state.smsHistory.length === 0) {
      const empty = document.createElement("div");
      empty.className = "sms-bubble";
      empty.textContent = "Gelen kutusu boş.";
      el.smsThread.append(empty);
    } else {
      for (const m of state.smsHistory) {
        const b = document.createElement("div");
        b.className = m.sent ? "sms-bubble sent" : "sms-bubble";
        b.innerHTML = `<div class="sms-sender">${m.sender}</div>${m.text}`;
        el.smsThread.append(b);
      }
    }

    if (state.pendingSms && Array.isArray(state.pendingSms.replies)) {
      for (const r of state.pendingSms.replies) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = r.text;
        btn.addEventListener("click", () => {
          sfx.paper();
          state.smsHistory.push({ sender: "Arthur", text: r.text, sent: true });
          applyEffects(r.effects);
          state.pendingSms = null;
          el.phoneModal.hidden = true;
        });
        el.smsReplies.append(btn);
      }
    }
    el.phoneModal.hidden = false;
  });

  el.btnClosePhone.addEventListener("click", () => {
    el.phoneModal.hidden = true;
  });

  el.btnCloseInspect.addEventListener("click", () => {
    el.inspectModal.hidden = true;
  });

  el.btnAudio.addEventListener("click", () => {
    state.muted = !state.muted;
    el.btnAudio.textContent = state.muted ? "Ses: Kapalı" : "Ses: Açık";
  });

  el.btnMenu.addEventListener("click", () => {
    clearInterval(timerInterval);
    switchScreen(el.menuScreen);
  });

  el.btnStart.addEventListener("click", () => {
    sfx.paper();
    state.cash = 450;
    state.ego = 0;
    state.heat = 0;
    state.jesseLoyalty = 50;
    state.health = 65;
    state.cleanPath = false;
    state.smsHistory = [];
    state.pendingSms = null;
    state.unreadSms = 0;
    state.currentSketch = "lungs";
    state.journalEntries = [
      {
        date: "14 Ekim 2008",
        text: "Dr. Mercer altı ay ömür biçti. Claire yedi aylık hamile. Banka evin ipoteği için son ihtarı gönderdi."
      }
    ];
    switchScreen(el.gameScreen);
    showScene("start", false);
  });

  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (saved && saved.sceneId && typeof story !== "undefined" && story[saved.sceneId]) {
      el.btnContinue.hidden = false;
      el.btnContinue.addEventListener("click", () => {
        sfx.paper();
        Object.assign(state, saved);
        switchScreen(el.gameScreen);
        showScene(state.sceneId, false);
      });
    }
  } catch (_) {}
})();