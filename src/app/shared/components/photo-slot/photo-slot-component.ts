import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-photo-slot',
  standalone: false,
  templateUrl: './photo-slot.html',
  styleUrls: ['./photo-slot.scss']
})
export class PhotoSlotComponent {
  @Input() label: string = '+ add a photo';
  @Input() height: string = '100%';
  @Input() borderRadius: string = '4px';
  @Output() imageLoaded = new EventEmitter<string>();

  imageUrl: string | null = null;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imageUrl = e.target?.result as string;
        this.imageLoaded.emit(this.imageUrl);
      };
      reader.readAsDataURL(file);
    }
  }
}
