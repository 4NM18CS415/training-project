import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements OnInit, OnDestroy {
  constructor(private route: ActivatedRoute) {}
  userId: any;
  ngOnInit() {
    this.userId = this.route.snapshot.paramMap.get('id');
  }
  ngOnDestroy() {
    console.log('Exiting from the About Component');
  }
}
