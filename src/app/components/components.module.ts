import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { AtomsModule } from '../atoms/atoms.module';
import { BannerComponent } from './banner/banner.component';



@NgModule({
  declarations: [
    HeaderComponent,
    BannerComponent
  ],
  imports: [
    CommonModule,
    AtomsModule
  ],
  exports:[HeaderComponent,BannerComponent]
})
export class ComponentsModule { }
