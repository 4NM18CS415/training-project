import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appUppercase]',
  standalone: false
})
export class UppercaseDirective {

 constructor(private el: ElementRef) {}

  ngOnInit() {
    const originalText = this.el.nativeElement.innerText;
    this.el.nativeElement.innerText = originalText.toUpperCase();
  }

}
