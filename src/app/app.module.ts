import { Component, CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeModule } from './pages/home/home.module';
import { ComponentsModule } from './components/components.module';
import { AboutModule } from './pages/about/about.module';
import { AuthserviceService } from './services/authservice.service';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HomeModule,
    ComponentsModule,
    AboutModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [AuthserviceService],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}

//App module is main module, it is a root module Which controls the submodules in the application based on the navigation[Routes].
//Every angular application must have at least one module, the root module that you bootstrap to launch the application.
// 1. Including Root Module and the SubModule it should consist of @NgModule
// @NGMODule consists of following things :
// a) Declarations : What ever the components included in the declarations will be the part of the particular module.
// b) imports : What ever modules we want to use in the particular module needs to imported inside imports section.
// c) Providers :The thir party or the internal services which we want to use in the particular module needs to be included inside providers section.
