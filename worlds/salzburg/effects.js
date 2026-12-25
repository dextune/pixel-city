/* ==========================================================================
   World Pack: Salzburg, Austria — effects.js (v2_r3 Full Structural Fix)
   10 Strict Zero-GC live animation systems:
   - Festungsbahn cliff funicular entering dark stone upper/lower tunnel portals
   - Untersbergbahn cable car entering open dark valley/summit docking bays
   - Horizontal Obus trolleybus crossing Staatsbruecke between Rathausbogen &
     Schwarzstrasse T-junction
   - Amadeus river launch cruising between Staatsbruecke & Mozartsteg with
     100% solid 21px under-arch occlusion beneath Makartsteg (zero pixel bleed!)
   - 4 river swans in open upstream & downstream reaches (zero pier overlap)
   - Pedestrian-only Makartsteg walkers + full-height Schwarzstrasse Fiaker
     carriage locked to eastern lane centerline (never stopping on crosswalks)
   - Fluttering Austrian flags, sky swifts, river sparkles, twin fountain jets,
     dark-outlined golden musical notes, spring blossoms & Sphaera glint
   ========================================================================== */
(function (global) {
  'use strict';

  const PC = global.PixelCity;
  const world = PC.Worlds.salzburg;
  const round = Math.round;

  const FLAG_COLS = ['#c9342b', '#ffffff', '#c9342b'];
  const FLAG_POLES = [[227, 48], [1009, 262], [1201, 262]];
  const BLOSSOM_COLS = ['#fff5f5', '#f5ced8', '#ffeeb0'];
  const WALKER_COATS = ['#8f2226', '#284a70', '#3d6e54', '#c9933b', '#5c3c2e', '#6e4578', '#2f5d78', '#a84b3b'];
  const NOTE_ORIGINS = [[624, 162], [488, 578]];

  function renderFestungsbahn(ctx, t) {
    const f = PC.SalzburgPasses && PC.SalzburgPasses.FUNICULAR;
    if (!f) return;
    const raw = (t * 0.085) % 1;
    let u = 0;
    if (raw < 0.42) u = raw / 0.42;
    else if (raw < 0.50) u = 1.0;
    else if (raw < 0.92) u = 1.0 - (raw - 0.50) / 0.42;
    else u = 0.0;

    const fx = round(f.x0 + (f.x1 - f.x0) * u);
    const fy = round(f.y0 + (f.y1 - f.y0) * u - 5);

    ctx.fillStyle = '#161b2e';
    ctx.fillRect(fx - 8, fy - 6, 16, 12);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(fx - 7, fy - 5, 14, 10);
    ctx.fillStyle = '#f5eee4';
    ctx.fillRect(fx - 7, fy - 5, 14, 3);
    ctx.fillStyle = '#ffd87a';
    ctx.fillRect(fx - 5, fy - 1, 3, 4);
    ctx.fillRect(fx - 1, fy - 1, 3, 4);
    ctx.fillRect(fx + 3, fy - 1, 3, 4);

    // Portal stone arch lintel overlays so cabin slides cleanly inside dark tunnel bays!
    ctx.fillStyle = '#e3ddd0';
    ctx.fillRect(264, 170, 38, 8);
    ctx.fillStyle = '#1a202e';
    ctx.fillRect(272, 177, 22, 2);

    ctx.fillStyle = '#dfd8c7';
    ctx.fillRect(316, 285, 26, 6);
    ctx.fillStyle = '#1a202e';
    ctx.fillRect(319, 290, 16, 2);
  }

  function renderUntersbergCableCar(ctx, t) {
    const c = PC.SalzburgPasses && PC.SalzburgPasses.UNTERSBERG_CABLE;
    if (!c) return;
    const u = 0.08 + 0.84 * (0.5 - 0.5 * Math.cos(t * 0.24));
    const ax = c.ax + 5;
    const ay = c.ay + 2;
    const bx = c.bx - 6;
    const by = c.by + 1;
    let gx = 0;
    let gy = 0;
    if (u <= 0.5) {
      const k = u * 2;
      gx = round(ax + (c.px - ax) * k);
      gy = round(ay + (c.py - 1 - ay) * k);
    } else {
      const k = (u - 0.5) * 2;
      gx = round(c.px + (bx - c.px) * k);
      gy = round(c.py - 1 + (by - (c.py - 1)) * k);
    }
    ctx.fillStyle = '#242c3e';
    ctx.fillRect(gx, gy, 1, 5);
    ctx.fillStyle = '#161b2e';
    ctx.fillRect(gx - 5, gy + 5, 11, 7);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(gx - 4, gy + 6, 9, 5);
    ctx.fillStyle = '#ffd87a';
    ctx.fillRect(gx - 2, gy + 7, 5, 2);
  }

  function renderStaatsbrueckeObus(ctx, t) {
    const sb = PC.SalzburgPasses && PC.SalzburgPasses.STAATSBRUECKE;
    if (!sb) return;
    const u = (t * 0.075) % 1;
    if (u < 0.06 || u > 0.94) return;
    const bx = round(sb.x0 - 8 + (sb.x1 - sb.x0 + 18) * u);
    const by = sb.y - 10;

    ctx.fillStyle = '#2b3445';
    ctx.fillRect(bx - 4, by - 5, 1, 6);
    ctx.fillRect(bx + 1, by - 5, 1, 6);
    ctx.fillStyle = '#161b2e';
    ctx.fillRect(bx - 9, by, 18, 8);
    ctx.fillStyle = '#c9342b';
    ctx.fillRect(bx - 8, by + 1, 16, 6);
    ctx.fillStyle = '#f5eee4';
    ctx.fillRect(bx - 8, by + 4, 16, 2);
    ctx.fillStyle = '#ffd87a';
    ctx.fillRect(bx - 6, by + 2, 3, 2);
    ctx.fillRect(bx - 1, by + 2, 3, 2);
    ctx.fillRect(bx + 4, by + 2, 3, 2);
  }

  function renderSalzachBoatUnderBridgeAndSwans(ctx, t) {
    const P = PC.SalzburgPasses;
    if (!P || !P.riverLeftX || !P.riverRightX) return;

    // 1. Amadeus River Launch cruising strictly between Staatsbruecke (324) and north of Mozartsteg (548)!
    // Phase +0.34 places boat in open turquoise water downstream of Makartsteg at t0/t3/t6, and whenever it
    // passes Makartsteg (y=372..406), redrawMakartstegDeck's solid 26px mesh+girder occludes it 100%!
    const u = (t * 0.048 + 0.34) % 1;
    const by = round(326 + u * 220);
    if (by > 328 && by < 544) {
      const xl = P.riverLeftX(by);
      const xr = P.riverRightX(by);
      const bx = round((xl + xr) * 0.5);

      // Compute exact Makartsteg top railing y at bx so upstream wake/hull never pokes above top handrail!
      const b = P.BRIDGE;
      const ub = (bx - b.x0) / (b.x1 - b.x0);
      const syBridge = round(b.y0 + (b.y1 - b.y0) * ub - Math.sin(ub * Math.PI) * 10);
      const underBridge = by >= syBridge - 9 && by <= syBridge + 17;

      if (!underBridge) {
        ctx.fillStyle = '#cef4f7';
        ctx.fillRect(bx - 7, by - 7, 14, 2);
        ctx.fillRect(bx - 4, by - 10, 8, 1);
      }

      if (!(by >= syBridge - 8 && by <= syBridge + 12)) {
        ctx.fillStyle = '#161b2e';
        ctx.fillRect(bx - 10, by - 1, 20, 10);
        ctx.fillRect(bx - 7, by + 9, 14, 2);
        ctx.fillStyle = '#f7f3eb';
        ctx.fillRect(bx - 9, by, 18, 8);
        ctx.fillRect(bx - 6, by + 8, 12, 2);
        ctx.fillStyle = '#c9342b';
        ctx.fillRect(bx - 9, by + 6, 18, 2);
        ctx.fillStyle = '#3b7d96';
        ctx.fillRect(bx - 6, by - 3, 12, 4);
        ctx.fillStyle = '#ffd87a';
        ctx.fillRect(bx - 4, by - 2, 3, 2);
        ctx.fillRect(bx + 1, by - 2, 3, 2);
      }
    }

    // Solid 21px-deep Makartsteg bridge girder & love-lock railing redraw occludes the boat 100%!
    if (P.redrawMakartstegDeck) {
      P.redrawMakartstegDeck(ctx);
    }

    // 2. White swans in open mid-reach (y=498) & downstream foreground reach (y=678, 696, 710)
    const swanYs = [498, 678, 694, 709];
    for (let i = 0; i < swanYs.length; i++) {
      const sy = swanYs[i];
      const xl = P.riverLeftX(sy) + 24;
      const xr = P.riverRightX(sy) - 26;
      const frac = 0.25 + (i % 3) * 0.25 + Math.sin(t * 0.45 + i * 1.9) * 0.08;
      const sx = round(xl + (xr - xl) * frac);
      ctx.fillStyle = '#74c6ca';
      ctx.fillRect(sx - 5, sy + 3, 10, 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx - 4, sy, 8, 3);
      ctx.fillRect(sx - 3, sy - 1, 5, 1);
      ctx.fillRect(sx - 5, sy - 4, 2, 4);
      ctx.fillStyle = '#f09b2e';
      ctx.fillRect(sx - 6, sy - 4, 1, 1);
    }
  }

  function renderMakartstegPedestrians(ctx, t) {
    const P = PC.SalzburgPasses;
    const b = P && P.BRIDGE;
    if (!b) return;
    const dx = b.x1 - b.x0;
    const dy = b.y1 - b.y0;

    for (let i = 0; i < 7; i++) {
      const dir = (i & 1) === 0 ? 1 : -1;
      const raw = (i * 0.14 + t * 0.04 * dir) % 1;
      const u = raw < 0 ? raw + 1 : raw;
      if (u < 0.06 || u > 0.94) continue;
      const wx = round(b.x0 + dx * u);
      const wy = round(b.y0 + dy * u - Math.sin(u * Math.PI) * 10);
      const bob = (Math.floor(t * 7 + i) & 1);
      ctx.fillStyle = '#1a202e';
      ctx.fillRect(wx - 1, wy - 4 - bob, 3, 5);
      ctx.fillStyle = WALKER_COATS[i];
      ctx.fillRect(wx - 1, wy - 5 - bob, 3, 4);
      ctx.fillStyle = '#f2ccb0';
      ctx.fillRect(wx - 1, wy - 7 - bob, 3, 2);
    }
  }

  function renderFiakerOnSchwarzstrasse(ctx, t) {
    const P = PC.SalzburgPasses;
    const fl = P && P.FIAKER_LANE;
    if (!fl || !P.riverRightX) return;
    // Continuous full-height Schwarzstrasse east-lane Fiaker (y=324..704 -> exits cleanly at bottom!)
    // Phase 0.16 places it at y=419 (t0), y=470 (t3), y=521 (t6) -> NEVER standing on crosswalks!
    const u = (t * 0.045 + 0.16) % 1;
    const fy = round(fl.y0 + (fl.y1 - fl.y0) * u);
    const fx = round(P.riverRightX(fy) + fl.offsetFromRiver);
    const trot = (Math.floor(t * 7) & 1) === 0 ? 1 : -1;

    ctx.fillStyle = '#3c4252';
    ctx.fillRect(fx - 7, fy - 1, 15, 6);

    ctx.fillStyle = '#161b2e';
    ctx.fillRect(fx - 8, fy - 13, 16, 11);
    ctx.fillStyle = '#6e2026';
    ctx.fillRect(fx - 7, fy - 12, 14, 9);
    ctx.fillStyle = '#4a1419';
    ctx.fillRect(fx - 7, fy - 12, 5, 9);
    ctx.fillStyle = '#f0ca59';
    ctx.fillRect(fx - 6, fy - 6, 12, 2);
    ctx.fillStyle = '#ffd87a';
    ctx.fillRect(fx - 2, fy - 10, 7, 3);
    ctx.fillStyle = '#232836';
    ctx.fillRect(fx + 2, fy - 16, 4, 4);
    ctx.fillStyle = '#f2c7a8';
    ctx.fillRect(fx + 3, fy - 18, 3, 2);
    ctx.fillStyle = '#161b2e';
    ctx.fillRect(fx + 2, fy - 19, 5, 1);
    ctx.fillStyle = '#261a14';
    ctx.fillRect(fx - 7, fy - 3, 4, 5);
    ctx.fillRect(fx + 3, fy - 1, 4, 5);

    const hy = fy + 8;
    const hx = round(P.riverRightX(hy) + fl.offsetFromRiver);
    ctx.fillStyle = '#3c4252';
    ctx.fillRect(hx - 4, hy + 5, 10, 4);
    ctx.fillStyle = '#2b1e16';
    ctx.fillRect(hx - 3, hy - 4, 2, 5);
    ctx.fillRect(hx + 2, hy - 4, 2, 5);
    ctx.fillStyle = '#1a202e';
    ctx.fillRect(hx - 4, hy, 9, 7);
    ctx.fillStyle = '#6e442f';
    ctx.fillRect(hx - 3, hy + 1, 7, 5);
    ctx.fillStyle = '#8c5a3e';
    ctx.fillRect(hx - 1, hy + 1, 4, 3);
    ctx.fillStyle = '#5c3725';
    ctx.fillRect(hx + 1, hy + 4, 4, 5);
    ctx.fillRect(hx + 3, hy + 7, 3, 3);
    ctx.fillStyle = '#2b1b12';
    ctx.fillRect(hx - 2 + trot, hy + 7, 2, 5);
    ctx.fillRect(hx + 2 - trot, hy + 8, 2, 5);
  }

  function renderSkySwiftsAndFlags(ctx, t) {
    const wave = (Math.floor(t * 5) & 1) === 0 ? 1 : -1;
    for (let i = 0; i < FLAG_POLES.length; i++) {
      const fx = FLAG_POLES[i][0];
      const fy = FLAG_POLES[i][1];
      for (let s = 0; s < 3; s++) {
        ctx.fillStyle = FLAG_COLS[s];
        ctx.fillRect(fx, fy + s * 3, 13, 3);
        ctx.fillRect(fx + 11, fy + s * 3 + (s & 1 ? wave : 0), 4, 3);
      }
    }

    const flap = (Math.floor(t * 8) & 1) === 0 ? 1 : -1;
    ctx.fillStyle = '#232c3d';
    for (let i = 0; i < 4; i++) {
      const ang = t * (0.62 + i * 0.14) + i * 1.7;
      const bx = round(672 + Math.cos(ang) * (84 + i * 28));
      const by = round(104 + i * 14 + Math.sin(ang * 2) * 8);
      ctx.fillRect(bx, by, 2, 2);
      ctx.fillRect(bx - 3, by - flap, 3, 1);
      ctx.fillRect(bx + 2, by - flap, 3, 1);
    }
  }

  function renderRiverSparkles(ctx, t) {
    const P = PC.SalzburgPasses;
    if (!P || !P.riverLeftX || !P.riverRightX) return;
    for (let i = 0; i < 20; i++) {
      const p = Math.sin(t * 2.6 + i * 1.3);
      if (p < 0.45) continue;
      const sy = 320 + ((i * 19) % 390);
      if (sy >= 582 && sy <= 652) continue; // skip under Mozartsteg deck!
      const xl = P.riverLeftX(sy) + 14;
      const xr = P.riverRightX(sy) - 18;
      if (xr <= xl + 12) continue;
      const sx = round(xl + (((i * 37) % 100) / 100) * (xr - xl - 10));
      ctx.fillStyle = '#e8fbff';
      ctx.globalAlpha = p * 0.7;
      ctx.fillRect(sx, sy, 5 + round(p * 4), 2);
    }
    ctx.globalAlpha = 1;
  }

  function renderFountainJets(ctx, t) {
    const ph = t * 5.2;
    ctx.fillStyle = '#ccf7ff';
    // Residenzbrunnen at (556, 612)
    for (let i = 0; i < 4; i++) {
      const u = (ph + i * 0.25) % 1;
      const dy = round(u * 22 - 15);
      const dx = round((u - 0.5) * 14);
      ctx.fillRect(556 + dx, 554 + dy, 2, 3);
      ctx.fillRect(556 - dx, 554 + dy, 2, 3);
    }
    // Pegasusbrunnen at (1104, 618)
    for (let i = 0; i < 4; i++) {
      const u = (ph * 1.1 + i * 0.25) % 1;
      const dy = round(u * 18 - 13);
      const dx = round((u - 0.5) * 12);
      ctx.fillRect(1104 + dx, 586 + dy, 2, 3);
      ctx.fillRect(1104 - dx, 586 + dy, 2, 3);
    }
  }

  function renderMusicalNotes(ctx, t) {
    for (let o = 0; o < NOTE_ORIGINS.length; o++) {
      const ox = NOTE_ORIGINS[o][0];
      const oy = NOTE_ORIGINS[o][1];
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.34 + i * 0.33 + o * 0.17) % 1;
        const nx = round(ox + Math.sin(u * Math.PI * 2 + i) * 10 + u * 6);
        const ny = round(oy - u * 36);
        ctx.globalAlpha = (1 - u) * 0.95;
        ctx.fillStyle = '#1a202e';
        ctx.fillRect(nx - 1, ny - 1, 5, 4);
        ctx.fillRect(nx + 2, ny - 7, 3, 8);
        ctx.fillRect(nx + 3, ny - 7, 4, 3);
        ctx.fillStyle = '#ffd86b';
        ctx.fillRect(nx, ny, 3, 2);
        ctx.fillRect(nx + 3, ny - 6, 1, 6);
        ctx.fillRect(nx + 3, ny - 6, 3, 1);
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderFloatingBlossoms(ctx, t) {
    for (let i = 0; i < 14; i++) {
      const u = (t * (0.04 + (i % 3) * 0.015) + i * 0.07) % 1;
      const px = round((u * 1340 + i * 53) % 1280);
      const py = round(380 + ((u * 350 + i * 31) % 320) + Math.sin(t * 2 + i) * 5);
      ctx.fillStyle = BLOSSOM_COLS[i % 3];
      ctx.fillRect(px, py, 2, 2);
    }
  }

  function renderSphaeraGlint(ctx, t) {
    const p = Math.sin(t * 2.4);
    if (p > 0.55) {
      // Specular gleam on Sphaera orb at (432, 626) -> upper-left highlight (422, 562)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(421, 561, 4, 2);
      ctx.fillRect(422, 560, 2, 4);
    }
  }

  world.renderBehindEntities = function (ctx, t) {
    const dialogue = global.PixelCity.DialogueSystem;
    const visit = dialogue.active && dialogue.landmark ? dialogue.landmark.id : '';
    renderFestungsbahn(ctx, t);
    renderUntersbergCableCar(ctx, t);
    renderStaatsbrueckeObus(ctx, t);
    renderRiverSparkles(ctx, t);
    renderSalzachBoatUnderBridgeAndSwans(ctx, t);
    renderMakartstegPedestrians(ctx, t);
    renderFiakerOnSchwarzstrasse(ctx, t);
    renderSkySwiftsAndFlags(ctx, t);

    if(visit==='hohensalzburg'||visit==='festungsbahn'){
      for(let i=0;i<14;i++){
        const u=(t*.14+i*.071)%1,x=round(116+u*80),y=round(113-40*u-i%3*6);
        ctx.fillStyle='#fff5d3';
        ctx.fillRect(x,y,3,2);
        ctx.fillRect(x+1,y+(Math.sin(t*10+i)>0?2:-2),2,2);
      }
    }

  };

  world.renderAboveEntities = function (ctx, t, _cfg, _math, custom) {
    if (custom) return;
    renderFountainJets(ctx, t);
    renderMusicalNotes(ctx, t);
    renderFloatingBlossoms(ctx, t);
    renderSphaeraGlint(ctx, t);
  };
})(window);
