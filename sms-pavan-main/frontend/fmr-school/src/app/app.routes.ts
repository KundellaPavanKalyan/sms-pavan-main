import { Routes } from '@angular/router';
import { roleAuthGuard } from './core/guards/role-auth.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { HomeComponent } from './features/home/home.component';
import { GalleryComponent } from './features/gallery/gallery.component';
import { LoginComponent } from './features/login/login.component';
import { AdminDashboardPageComponent } from './features/dashboards/admin-dashboard-page.component';
import { StaffDashboardPageComponent } from './features/dashboards/staff-dashboard-page.component';
import { ParentDashboardPageComponent } from './features/dashboards/parent-dashboard-page.component';
import { StudentDashboardPageComponent } from './features/dashboards/student-dashboard-page.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [{ path: '', component: HomeComponent }],
  },
  { path: 'gallery', component: GalleryComponent },
  { path: 'login/:role', component: LoginComponent },
  {
    path: 'app/admin',
    component: AdminDashboardPageComponent,
    canActivate: [roleAuthGuard],
    data: { role: 'admin' },
  },
  {
    path: 'app/staff',
    component: StaffDashboardPageComponent,
    canActivate: [roleAuthGuard],
    data: { role: 'staff' },
  },
  {
    path: 'app/parent',
    component: ParentDashboardPageComponent,
    canActivate: [roleAuthGuard],
    data: { role: 'parent' },
  },
  {
    path: 'app/student',
    component: StudentDashboardPageComponent,
    canActivate: [roleAuthGuard],
    data: { role: 'student' },
  },
  { path: '**', redirectTo: '' },
];
