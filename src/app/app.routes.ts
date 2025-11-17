import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { HangHoa } from './pages/hang-hoa/hang-hoa';
import { NhapKho } from './pages/nhap-kho/nhap-kho';
import { XuatKho } from './pages/xuat-kho/xuat-kho';
import { DoiTac } from './pages/doi-tac/doi-tac';
import { BaoCao } from './pages/bao-cao/bao-cao';
import { CaiDat } from './pages/cai-dat/cai-dat';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/dashboard' },
  { path: 'welcome', loadChildren: () => import('./pages/welcome/welcome.routes').then(m => m.WELCOME_ROUTES) },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'Tổng quan'
  },
  {
    path: 'hang-hoa',
    component: HangHoa,
    title: 'Hàng hóa'
  },
  {
    path: 'nhap-kho',
    component: NhapKho,
    title: 'Nhập kho'
  },
  {
    path: 'xuat-kho',
    component: XuatKho,
    title: 'Xuất kho'
  },
  {
    path: 'doi-tac',
    component: DoiTac,
    title: 'Đối tác'
  },
  {
    path: 'bao-cao',
    component: BaoCao,
    title: 'Báo cáo'
  },
  {
    path: 'cai-dat',
    component: CaiDat,
    title: 'Cài đặt'
  }
];
