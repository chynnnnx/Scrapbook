import { Component, ViewEncapsulation, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-cake',
  standalone: false,
  templateUrl: './page-cake.html',
  styleUrls: ['./page-cake.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PageCakeComponent implements AfterViewInit, OnDestroy {
  candlesBlown = false;
  private starsCanvas!: HTMLCanvasElement;
  private starsCtx!: CanvasRenderingContext2D;
  private starsAnimationId!: number;

  ngAfterViewInit(): void {
    this.initStarsCanvas();
    this.initBlowCandles();
  }

  ngOnDestroy(): void {
    if (this.starsAnimationId) {
      cancelAnimationFrame(this.starsAnimationId);
    }
  }

  blowCandles(): void {
    if (this.candlesBlown) return;
    this.candlesBlown = true;

    const flameEls = document.querySelectorAll('#p5 .flame');
    const glows = document.querySelectorAll('#p5 .glow-pulse');
    const btn = document.getElementById('blow-btn');
    const msg = document.getElementById('wish-msg');

    flameEls.forEach((f, i) => {
      setTimeout(() => {
        (f as HTMLElement).style.transition = 'opacity 0.4s ease';
        (f as HTMLElement).style.opacity = '0';
      }, i * 120);
    });

    glows.forEach((g, i) => {
      setTimeout(() => {
        (g as HTMLElement).style.transition = 'opacity 0.4s';
        (g as HTMLElement).style.opacity = '0';
      }, i * 100 + 100);
    });

    if (btn) {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }

    setTimeout(() => {
      if (msg) msg.style.opacity = '1';
      // Spawn flowers
      for (let i = 0; i < 22; i++) {
        setTimeout(() => this.spawnFlowers(), i * 75);
      }
    }, 700);
  }

  private spawnFlowers(): void {
  const FLOWER_COLORS = ['#E8A0B4', '#C0536A', '#F5D0DC', '#C5A8CF', '#D4BADC', '#D4A96A', '#F0DDB8', '#8AAF8E', '#B8D4BA', '#EFCCD8', '#FDE8F0'];
  const FLOWER_SHAPES = [
    (color: string, size: number) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.9"/>
      <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.9" transform="rotate(72 20 20)"/>
      <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.9" transform="rotate(144 20 20)"/>
      <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.9" transform="rotate(216 20 20)"/>
      <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.9" transform="rotate(288 20 20)"/>
      <circle cx="20" cy="20" r="5" fill="${FLOWER_COLORS[Math.floor(Math.random()*3)]}"/>
    </svg>`,
    (color: string, size: number) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.85"/>
      <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.85" transform="rotate(90 20 20)"/>
      <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.85" transform="rotate(180 20 20)"/>
      <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.85" transform="rotate(270 20 20)"/>
      <circle cx="20" cy="20" r="5" fill="${FLOWER_COLORS[Math.floor(Math.random()*3)]}"/>
    </svg>`,
    (color: string, size: number) => `<svg width="${size}" height="${size}" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(45 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(90 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(135 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(180 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(225 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(270 15 15)"/>
      <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(315 15 15)"/>
      <circle cx="15" cy="15" r="4" fill="#F0DDB8"/>
    </svg>`,
  ];

   const cakeSvg = document.getElementById('cake-svg');
  const rect = cakeSvg
    ? cakeSvg.getBoundingClientRect()
    : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };

   const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height * 0.3;  

  const el = document.createElement('div');
  el.className = 'petal-particle';

  const angle = (Math.random() * 360) * (Math.PI / 180);
  const dist = 80 + Math.random() * 160;
  const tx = Math.cos(angle) * dist;
  const ty = Math.sin(angle) * dist - 60;
  const rot = (Math.random() - 0.5) * 720;
  const dur = 0.8 + Math.random() * 0.9;
  const size = 18 + Math.floor(Math.random() * 22);
  const delay = Math.random() * 0.2;
  const color = FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)];
  const shapeFn = FLOWER_SHAPES[Math.floor(Math.random() * FLOWER_SHAPES.length)];

  el.style.cssText = `
    position: fixed;
    left: ${originX}px;
    top: ${originY}px;
    --tx: ${tx}px;
    --ty: ${ty}px;
    --rot: ${rot}deg;
    --dur: ${dur}s;
    animation-delay: ${delay}s;
    width: ${size}px;
    height: ${size}px;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 99999;
  `;
  el.innerHTML = shapeFn(color, size);

  document.body.appendChild(el);
  setTimeout(() => el.remove(), (dur + delay) * 1000 + 100);
}

  private initStarsCanvas(): void {
    setTimeout(() => {
      this.starsCanvas = document.getElementById('cake-stars') as HTMLCanvasElement;
      if (!this.starsCanvas) return;

      this.starsCtx = this.starsCanvas.getContext('2d')!;
      this.starsCanvas.width = this.starsCanvas.offsetWidth || 660;
      this.starsCanvas.height = this.starsCanvas.offsetHeight || 560;

      const drawStars = () => {
        if (!this.starsCtx) return;
        this.starsCtx.clearRect(0, 0, this.starsCanvas.width, this.starsCanvas.height);
        for (let i = 0; i < 90; i++) {
          const x = Math.random() * this.starsCanvas.width;
          const y = Math.random() * this.starsCanvas.height * 0.65;
          const r = Math.random() * 1.4 + 0.3;
          this.starsCtx.beginPath();
          this.starsCtx.arc(x, y, r, 0, Math.PI * 2);
          this.starsCtx.fillStyle = `rgba(255, 230, 240, ${0.3 + Math.random() * 0.6})`;
          this.starsCtx.fill();
        }
      };

       const p5el = document.getElementById('p5');
      if (p5el) {
        new MutationObserver(() => {
          if (p5el.classList.contains('current')) {
            drawStars();
          }
        }).observe(p5el, { attributes: true, attributeFilter: ['class'] });
      }
    }, 0);
  }

  private initBlowCandles(): void {
     (window as any).blowCandles = () => this.blowCandles();
  }
}
