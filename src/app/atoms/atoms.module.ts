import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogoComponent } from './logo/logo.component';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    LogoComponent,
    MenuItemComponent,
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports:[LogoComponent,MenuItemComponent]
})
 export class AtomsModule { }
