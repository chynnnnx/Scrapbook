import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Page } from '../../shared/models/page.model';

@Injectable({
  providedIn: 'root'
})
export class PageService {
  private currentPageSubject = new BehaviorSubject<number>(0);
  private totalPages = 6;

  currentPage$: Observable<number> = this.currentPageSubject.asObservable();

  getPages(): Page[] {
    return Array.from({ length: this.totalPages }, (_, i) => ({
      id: i,
      title: `Page ${String(i + 1).padStart(2, '0')}`,
      isCurrent: i === this.currentPageSubject.value,
      isBehind: i === this.currentPageSubject.value - 1
    }));
  }

  goToPage(page: number): void {
    if (page >= 0 && page < this.totalPages) {
      this.currentPageSubject.next(page);
    }
  }

  nextPage(): void {
    const next = this.currentPageSubject.value + 1;
    if (next < this.totalPages) {
      this.currentPageSubject.next(next);
    }
  }

  prevPage(): void {
    const prev = this.currentPageSubject.value - 1;
    if (prev >= 0) {
      this.currentPageSubject.next(prev);
    }
  }

  getCurrentPage(): number {
    return this.currentPageSubject.value;
  }

  getTotalPages(): number {
    return this.totalPages;
  }
}
