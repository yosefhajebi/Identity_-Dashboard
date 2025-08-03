import { Routes } from '@angular/router';
 import { List as PermissionListComponent } from './pages/permissions/list';
 import { Add as PermissionAddComponent } from './pages/permissions/add';
 import { List as RoleListComponent } from './pages/roles/list';
 import { Add as RoleAddComponent } from './pages/roles/add';
 import { Edit as RoleEditComponent } from './pages/roles/edit';
 import { List as UserListComponent } from './pages/users/list';
 import { FormComponent } from './pages/users/form';

export const routes: Routes = [
   { path: '', redirectTo: 'permissions', pathMatch: 'full' },
   { path: 'permissions', component: PermissionListComponent },
   { path: 'permissions/add', component: PermissionAddComponent },
   { path: 'roles', component: RoleListComponent },
   { path: 'roles/add', component: RoleAddComponent },
   { path: 'roles/edit/:id', component: RoleEditComponent },
   { path: 'users', component: UserListComponent },
   { path: 'users/:id/edit', component: FormComponent }
];
