import {
  AfterViewChecked,
  AfterViewInit,
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { AuthserviceService } from '../../services/authservice.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent
  implements OnInit, OnChanges, AfterViewInit, AfterViewChecked
{
  menuItems: { label: string; url: string }[] = [];
  user: any = {};
  @Input()
  title: string = '';

  constructor(private authService: AuthserviceService) {}

  ngAfterViewChecked(): void {
    console.log('Iam From View Checked');
  }

  ngAfterViewInit(): void {
    console.log('Iam From View Intit');
  }

  ngOnInit() {
    this.authService.getRandomData().subscribe((data) => {
      console.log(data);
    });
    this.menuItems = this.authService.getHomePageMenu();
    this.getUserINfo();
    const userRegisterInfo = {
      email: 'vjdn@gmail.com',
      password: 'ndjfnjdf',
    };
    this.authService.resgisterUser(userRegisterInfo).subscribe((res) => {
      console.log(res);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.title);
  }

  getUserINfo() {
    this.user = {
      name: 'RAhul',
      age: 25,
      place: 'Banglore',
    };
  }

  isLoggedIn(): boolean {
    return true;
  }
}
