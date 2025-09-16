import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { App } from './app';
import { ParentForm } from './parent-form/parent-form';
import { ChildEvent } from './child-event/child-event';
import { routes } from './app.routes';

@NgModule({
  declarations: [],
  imports: [BrowserModule, ReactiveFormsModule, RouterModule.forRoot(routes), App, ParentForm, ChildEvent],
  bootstrap: []
})
export class AppModule {}
