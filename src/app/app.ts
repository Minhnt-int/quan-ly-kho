import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, NzIconModule, NzLayoutModule, NzMenuModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  isCollapsed = false;
  menuItems = [
    {
      label: 'Tổng quan',
      icon: 'dashboard',
      routerLink: '/dashboard'
    },
    {
      label: 'Hàng hóa',
      icon: 'shopping-cart',
      routerLink: '/hang-hoa'
    },
    {
      label: 'Nhập kho',
      icon: 'plus-circle',
      routerLink: '/nhap-kho'
    },
    {
      label: 'Xuất kho',
      icon: 'minus-circle',
      routerLink: '/xuat-kho'
    },
    {
      label: 'Đối tác',
      icon: 'user',
      routerLink: '/doi-tac'
    },
    {
      label: 'Báo cáo',
      icon: 'file-text',
      routerLink: '/bao-cao'
    },
    {
      label: 'Cài đặt',
      icon: 'setting',
      routerLink: '/cai-dat'
    }
  ];
}
