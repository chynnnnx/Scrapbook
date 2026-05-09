import { Component, OnInit, OnDestroy, ViewChild, ElementRef, ViewEncapsulation, HostListener, NgZone,ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-shell',
  standalone: false,
  templateUrl: './book-shell.html',
  styleUrls: ['./book-shell.scss'],
  encapsulation: ViewEncapsulation.None,
  host: {
    'style': 'display: block; width: 100%; box-sizing: border-box;'
  }
})
export class BookShellComponent implements OnInit, OnDestroy {
  @ViewChild('bookShell') bookShell!: ElementRef;
  private ngZone: NgZone;

 constructor(ngZone: NgZone, private cdr: ChangeDetectorRef) {
    this.ngZone = ngZone;
  }
  @ViewChild('flipCard') flipCard!: ElementRef;
  @ViewChild('flipFront') flipFront!: ElementRef;
  @ViewChild('flipBack') flipBack!: ElementRef;

  currentPage = 0;
  totalPages = 6;
  pageLabel = '';
  isFlipping = false;
  candlesBlown = false;

  private flowerCanvas!: HTMLCanvasElement;
  private flowerCtx!: CanvasRenderingContext2D;
  private flowers: any[] = [];
  private flowerAnimationId!: number;

  ngOnInit(): void {
    this.updatePageLabel();
    this.initFlowerCanvas();
    this.initIntroOverlay();
    this.initStarsCanvas();
    this.initClickHalfPageNav();
    this.initSwipeSupport();
  }

  ngOnDestroy(): void {
    if (this.flowerAnimationId) {
      cancelAnimationFrame(this.flowerAnimationId);
    }
  }

  goNext(): void {
    if (!this.isFlipping && this.currentPage < this.totalPages - 1) {
      this.goToPage(this.currentPage + 1);
    }
  }

  goPrev(): void {
    if (!this.isFlipping && this.currentPage > 0) {
      this.goToPage(this.currentPage - 1);
    }
  }

  goToPage(page: number): void {
    if (!this.isFlipping && page !== this.currentPage && page >= 0 && page < this.totalPages) {
      this.flipPage(page);
    }
  }

    updatePageLabel(): void {
    const cur = (this.currentPage + 1).toString().padStart(2, '0');
    const total = this.totalPages.toString().padStart(2, '0');
    this.pageLabel = `page ${cur} / ${total}`;
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  openScrapbook(): void {
    const overlay = document.getElementById('intro-overlay');
    if (overlay) {
      overlay.classList.add('fade-out');
      setTimeout(() => {
        overlay.style.display = 'none';
      }, 900);
    }
  }

 private flipPage(next: number): void {

  if (next === this.currentPage || this.isFlipping) return;
  this.isFlipping = true;

  const forward = next > this.currentPage;
  const currentPageEl = document.getElementById('p' + this.currentPage);
  const nextPageEl = document.getElementById('p' + next);

  if (!currentPageEl || !nextPageEl) {
    this.isFlipping = false;
    return;
  }

  const flipCard = this.flipCard?.nativeElement as HTMLElement;
  const flipFront = this.flipFront?.nativeElement as HTMLElement;
  const flipBack = this.flipBack?.nativeElement as HTMLElement;
  const shadeFront = flipFront.querySelector('.flip-shade') as HTMLElement;
  const shadeBack = flipBack.querySelector('.flip-shade') as HTMLElement;

  if (!flipCard || !flipFront || !flipBack) {
    this.isFlipping = false;
    return;
  }

   this.cloneTo(currentPageEl, flipFront);
  this.cloneTo(nextPageEl, flipBack);

   currentPageEl.style.visibility = 'hidden';
  nextPageEl.style.visibility = 'hidden';

  if (forward) {
    flipCard.style.transformOrigin = 'left center';
    flipCard.style.transform = 'rotateY(0deg)';
  } else {
    flipCard.style.transformOrigin = 'right center';
    flipCard.style.transform = 'rotateY(0deg)';
  }

  flipCard.classList.add('active');
  flipCard.getBoundingClientRect();

  const DUR = 560;
  flipCard.style.transition = `transform ${DUR}ms cubic-bezier(0.645, 0.045, 0.355, 1.000)`;

  this.animateShade(shadeFront, shadeBack, DUR);

  flipCard.style.transform = forward ? 'rotateY(-180deg)' : 'rotateY(180deg)';

  setTimeout(() => {
  this.ngZone.run(() => {
    flipCard.classList.remove('active');
    flipCard.style.transition = '';
    flipCard.style.transform = '';
    if (shadeFront) shadeFront.style.opacity = '0';
    if (shadeBack) shadeBack.style.opacity = '0';

    this.currentPage = next;
    this.updatePageLabel();
    
     this.cdr.detectChanges();

     currentPageEl.style.visibility = '';
    nextPageEl.style.visibility = '';

    this.isFlipping = false;
  });
}, DUR + 20);
}
  private cloneTo(srcPage: HTMLElement, faceEl: HTMLElement): void {
     Array.from(faceEl.children).forEach(c => {
      if (!c.classList.contains('flip-shade')) c.remove();
    });
    const clone = srcPage.cloneNode(true) as HTMLElement;
    clone.style.cssText = 'position:absolute;inset:0;visibility:visible;z-index:1;';
    clone.querySelectorAll('input').forEach(i => (i as HTMLInputElement).disabled = true);
    faceEl.insertBefore(clone, faceEl.firstChild);
  }

  private animateShade(shadeFront: HTMLElement, shadeBack: HTMLElement, duration: number): void {
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const s = Math.sin(p * Math.PI);
      if (shadeFront) shadeFront.style.opacity = (s * 0.45).toFixed(3);
      if (shadeBack) shadeBack.style.opacity = (s * 0.3).toFixed(3);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  private initFlowerCanvas(): void {
    setTimeout(() => {
      this.flowerCanvas = document.getElementById('flower-canvas') as HTMLCanvasElement;
      if (!this.flowerCanvas) return;

      this.flowerCtx = this.flowerCanvas.getContext('2d')!;
      this.flowerCanvas.width = window.innerWidth;
      this.flowerCanvas.height = window.innerHeight;

      const colors = ['#E8A0B4', '#C0536A', '#F5D0DC', '#C5A8CF', '#D4A96A', '#8AAF8E'];

      document.addEventListener('click', (e) => {
        if ((e.target as HTMLElement).closest('input, button, .nav-btn, .flip-card')) return;
        this.spawnFlowers(e.clientX, e.clientY);
      });

      const animateFlowers = () => {
        if (!this.flowerCtx) return;
        this.flowerCtx.clearRect(0, 0, this.flowerCanvas.width, this.flowerCanvas.height);
        for (let i = this.flowers.length - 1; i >= 0; i--) {
          const f = this.flowers[i];
          f.life--;
          f.y -= 0.5;
          f.rotation += 2;

          if (f.life <= 0) {
            this.flowers.splice(i, 1);
            continue;
          }

          this.flowerCtx.save();
          this.flowerCtx.translate(f.x, f.y);
          this.flowerCtx.rotate((f.rotation * Math.PI) / 180);
          this.flowerCtx.globalAlpha = f.life / 60;
          this.flowerCtx.fillStyle = f.color;
          this.flowerCtx.beginPath();
          for (let p = 0; p < 5; p++) {
            const angle = (p * 72 - 90) * Math.PI / 180;
            const x = Math.cos(angle) * f.size;
            const y = Math.sin(angle) * f.size;
            if (p === 0) this.flowerCtx.moveTo(x, y);
            else this.flowerCtx.lineTo(x, y);
          }
          this.flowerCtx.closePath();
          this.flowerCtx.fill();
          this.flowerCtx.restore();
        }
        this.flowerAnimationId = requestAnimationFrame(animateFlowers);
      };
      animateFlowers();
    }, 0);
  }

  private spawnFlowers(x: number, y: number, count = 14): void {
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

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'petal-particle';

      const angle = (Math.random() * 360) * (Math.PI / 180);
      const dist = 60 + Math.random() * 140;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist - 30;
      const rot = (Math.random() - 0.5) * 720;
      const dur = 0.7 + Math.random() * 0.8;
      const size = 18 + Math.floor(Math.random() * 22);
      const delay = Math.random() * 0.15;
      const color = FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)];
      const shapeFn = FLOWER_SHAPES[Math.floor(Math.random() * FLOWER_SHAPES.length)];

      el.style.cssText = `
        left: ${x - size/2}px;
        top: ${y - size/2}px;
        --tx: ${tx}px;
        --ty: ${ty}px;
        --rot: ${rot}deg;
        --dur: ${dur}s;
        animation-delay: ${delay}s;
        width: ${size}px;
        height: ${size}px;
      `;
      el.innerHTML = shapeFn(color, size);

      document.body.appendChild(el);
      setTimeout(() => el.remove(), (dur + delay) * 1000 + 100);
    }
  }

  private initIntroOverlay(): void {
    const overlay = document.getElementById('intro-overlay');
    if (!overlay) return;

    const colors = ['#E8A0B4', '#C0536A', '#F5D0DC', '#C5A8CF', '#D4BADC', '#D4A96A', '#F0DDB8', '#8AAF8E', '#B8D4BA', '#EFCCD8', '#FDE8F0'];

    for (let i = 0; i < 55; i++) {
      const flower = document.createElement('div');
      flower.className = 'intro-flower';
      flower.innerHTML = this.getFlowerSVG(colors[Math.floor(Math.random() * colors.length)], 22 + Math.floor(Math.random() * 32));
      flower.style.left = Math.random() * 100 + 'vw';
      flower.style.bottom = '0';
      flower.style.width = (22 + Math.floor(Math.random() * 32)) + 'px';
      flower.style.height = (22 + Math.floor(Math.random() * 32)) + 'px';
      flower.style.setProperty('--spin', (Math.random() - 0.5) * 540 + 'deg');
      flower.style.animationDuration = (4 + Math.random() * 6) + 's';
      flower.style.animationDelay = '-' + (Math.random() * 5) + 's';
      overlay.appendChild(flower);
    }
  }

  private getFlowerSVG(color: string, size: number): string {
    const shapes = [
      `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(72 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(144 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(216 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(288 20 20)"/>
        <circle cx="20" cy="20" r="5" fill="${color}"/>
      </svg>`,
      `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(90 20 20)"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(180 20 20)"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(270 20 20)"/>
        <circle cx="20" cy="20" r="5" fill="${color}"/>
      </svg>`,
      `<svg width="${size}" height="${size}" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(45 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(90 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(135 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(180 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(225 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(270 15 15)"/>
        <ellipse cx="15" cy="6" rx="3" ry="6" fill="${color}" opacity="0.9" transform="rotate(315 15 15)"/>
        <circle cx="15" cy="15" r="4" fill="#F0DDB8"/>
      </svg>`
    ];
    return shapes[Math.floor(Math.random() * shapes.length)];
  }

  private initStarsCanvas(): void {
    const starsCanvas = document.getElementById('cake-stars') as HTMLCanvasElement;
    if (!starsCanvas) return;

    const starsCtx = starsCanvas.getContext('2d')!;
    starsCanvas.width = starsCanvas.offsetWidth || 660;
    starsCanvas.height = starsCanvas.offsetHeight || 560;

    const drawStars = () => {
      starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
      for (let i = 0; i < 90; i++) {
        const x = Math.random() * starsCanvas.width;
        const y = Math.random() * starsCanvas.height * 0.65;
        const r = Math.random() * 1.4 + 0.3;
        starsCtx.beginPath();
        starsCtx.arc(x, y, r, 0, Math.PI * 2);
        starsCtx.fillStyle = `rgba(255, 230, 240, ${0.3 + Math.random() * 0.6})`;
        starsCtx.fill();
      }
    };

     const p5el = document.getElementById('p5');
    if (p5el) {
      new MutationObserver(() => {
        if (p5el.classList.contains('current')) drawStars();
      }).observe(p5el, { attributes: true, attributeFilter: ['class'] });
    }
  }

 private initClickHalfPageNav(): void {
  setTimeout(() => {
    const shell = document.getElementById('bookShell');
    if (!shell) return;

    shell.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('input, button, .nav-btn, .flip-card')) return;

       this.ngZone.run(() => {
        const rect = shell.getBoundingClientRect();
        const x = e.clientX - rect.left;
        if (x > rect.width * 0.62 && this.currentPage < this.totalPages - 1) {
          this.goNext();
        } else if (x < rect.width * 0.32 && this.currentPage > 0) {
          this.goPrev();
        }
      });
    });
  }, 0);
}
  private initSwipeSupport(): void {
  let tx = 0;
  const shell = document.getElementById('bookShell');
  if (!shell) return;

  shell.addEventListener('touchstart', (e) => {
    tx = e.changedTouches[0].screenX;
  }, { passive: true });

  shell.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - tx;
    if (Math.abs(dx) > 40) {
       this.ngZone.run(() => {
        if (dx < 0 && this.currentPage < this.totalPages - 1) {
          this.goNext();
        } else if (dx > 0 && this.currentPage > 0) {
          this.goPrev();
        }
      });
    }
  }, { passive: true });
}

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight' && !this.isFlipping) {
      this.goNext();
    }
    if (event.key === 'ArrowLeft' && !this.isFlipping) {
      this.goPrev();
    }
  }
}
