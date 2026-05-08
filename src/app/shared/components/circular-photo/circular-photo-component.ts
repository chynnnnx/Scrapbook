import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-circular-photo',
  standalone: false,
  templateUrl: './circular-photo.html',
  styleUrls: ['./circular-photo.scss']
})
export class CircularPhotoComponent {
  @Input() size: string = '138px';
  @Input() label: string = 'tap to add your photo';
  imageUrl: string | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imageUrl = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }
}
