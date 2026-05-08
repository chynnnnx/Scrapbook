import { Component, AfterViewInit, ViewChild, ElementRef, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-intro',
  standalone: false,
  templateUrl: './intro.html',
  styleUrls: ['./intro.scss'],
  encapsulation: ViewEncapsulation.None
})
export class IntroComponent implements AfterViewInit {
  @ViewChild('introOverlay') overlay!: ElementRef;
  @ViewChild('bgMusic') bgMusic!: ElementRef<HTMLAudioElement>;  
  showIntro = true;

  ngAfterViewInit(): void {
    this.initFlowers();
  }

 
 openScrapbook(): void {
  const audio = this.bgMusic.nativeElement;
  audio.volume = 0.7;
  audio.play().catch(err => console.warn('Audio play failed:', err));

  const overlay = this.overlay.nativeElement;
  overlay.classList.add('fade-out');
  setTimeout(() => {
    this.showIntro = false;
   }, 900);
}


  private initFlowers(): void {
    const overlay = this.overlay.nativeElement;
    const INTRO_COLORS = ['#E8A0B4','#C0536A','#F5D0DC','#C5A8CF','#D4BADC','#D4A96A','#F0DDB8','#8AAF8E','#B8D4BA','#EFCCD8','#FDE8F0'];

    const INTRO_SHAPES = [
      (color: string, size: number) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(72 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(144 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(216 20 20)"/>
        <ellipse cx="20" cy="8" rx="5" ry="9" fill="${color}" opacity="0.92" transform="rotate(288 20 20)"/>
        <circle cx="20" cy="20" r="5" fill="${INTRO_COLORS[Math.floor(Math.random()*3)]}"/>
      </svg>`,
      (color: string, size: number) => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(90 20 20)"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(180 20 20)"/>
        <ellipse cx="20" cy="8" rx="5.5" ry="11" fill="${color}" opacity="0.88" transform="rotate(270 20 20)"/>
        <circle cx="20" cy="20" r="5" fill="${INTRO_COLORS[Math.floor(Math.random()*3)]}"/>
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

    const spawnIntroFlower = () => {
      const el = document.createElement('div');
      el.className = 'intro-flower';
      const size = 22 + Math.floor(Math.random() * 32);
      const color = INTRO_COLORS[Math.floor(Math.random() * INTRO_COLORS.length)];
      const shape = INTRO_SHAPES[Math.floor(Math.random() * INTRO_SHAPES.length)];
      const left = Math.random() * 100;
      const dur = 4 + Math.random() * 6;
      const delay = Math.random() * 5;
      const spin = (Math.random() - 0.5) * 540 + 'deg';

      el.style.cssText = `
        left: ${left}vw;
        bottom: 0;
        width: ${size}px;
        height: ${size}px;
        --spin: ${spin};
        animation-duration: ${dur}s;
        animation-delay: -${delay}s;
      `;
      el.innerHTML = shape(color, size);
      overlay.appendChild(el);
    };

    for (let i = 0; i < 55; i++) spawnIntroFlower();
  }
}
