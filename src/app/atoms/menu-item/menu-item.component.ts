import { Component, Input, OnInit } from '@angular/core';
import { AuthserviceService } from '../../services/authservice.service';

@Component({
  selector: 'app-menu-item',
  standalone: false,
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
})
export class MenuItemComponent implements OnInit {
  @Input()
  menuItems: { label: string; url: string }[] = [];
  menu: { label: string; url: string }[] = [];

  constructor(private authService: AuthserviceService) {}

  ngOnInit() {
    console.log(this.menuItems);
    console.log('hi');
    this.menu = this.authService.getHomePageMenu();
  }
}
