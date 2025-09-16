import { Routes } from '@angular/router';
import { ChildEvent } from './child-event/child-event';
import { CustomForm } from './custom-form/custom-form';

export const routes: Routes = [
	{ path: '', redirectTo: 'child', pathMatch: 'full' },
	{ path: 'child', component: ChildEvent },
	{ path: 'form', component: CustomForm }
];
