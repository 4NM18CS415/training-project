import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { ArticlesComponent } from './articles/articles.component';
import { FundsComponent } from './funds/funds.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [HomeComponent, ArticlesComponent, FundsComponent],
  imports: [CommonModule, HomeRoutingModule, FormsModule, ReactiveFormsModule],
  providers: [],
})
export class HomeModule {}
