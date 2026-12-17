import { Component, inject, OnInit, signal } from '@angular/core';
import { TopBar } from '../top-bar/top-bar';
import { Api } from '../../services/api/api';
import { Toast } from '../../services/Toast/toast';
import { MenuItem } from '../../core/models/menu/MenuItem';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Logo } from '../../shared/components/logo/logo';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  imports: [TopBar, CommonModule, RouterLink, RouterLinkActive, SkeletonModule, Logo, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout implements OnInit{
  sidebarLoading = signal(false);
  menues = signal<MenuItem[]>([]);
  private api = inject(Api)
  private toast = inject(Toast);

  ngOnInit(): void {
    this.getMenuDetails(), 2000;
}

  getMenuDetails(){
    this.sidebarLoading.set(true);
    this.api.getMenues().subscribe({
      next:(res:any)=>{
        this.toast.handleResponse(res);
        this.menues.set(res.data);
        this.sidebarLoading.set(false);
      },error:(err:any)=>{
        this.toast.handleError(err);
        this.sidebarLoading.set(false);
      }
    })
  }
}
