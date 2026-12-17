import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]'
})
export class MovieHighlightDirective {
  private originalBg: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  @HostListener('mouseenter') onMouseEnter(): void {
    this.originalBg = this.el.nativeElement.style.backgroundColor;
    this.renderer.setStyle(this.el.nativeElement, 'background-color', '#f0f7ff');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.25s ease');
  }

  @HostListener('mouseleave') onMouseLeave(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background-color', this.originalBg || '#ffffff');
  }
}
