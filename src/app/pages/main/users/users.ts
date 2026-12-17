import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { UserListDetails } from '../../../core/models/user/UserListDetails';
import { Api } from '../../../services/api/api';
import { Toast } from '../../../services/Toast/toast';
import { FilterModel } from '../../../core/models/common/FilterModel';
import { delay } from 'rxjs';
import { AddEditUser } from './add-edit-user/add-edit-user';

@Component({
  imports: [InputTextModule, SelectModule, ButtonModule, TableModule, TagModule, AddEditUser],
  selector: 'app-users',
  styleUrl: './users.scss',
  templateUrl: './users.html',
})
export class Users {
  users = signal<UserListDetails[]>([]);
  totalRecords = signal(0);
  loading = signal(false);
  first = signal(0);
  rows = signal(10);

  dialogVisible = signal(false);

  private api = inject(Api);
  private toast = inject(Toast);

  loadTable(event:TableLazyLoadEvent){
    this.first.set(event.first ?? 0)
    this.rows.set(event.rows ?? 10);
    const model: FilterModel = {
      first: this.first(),
      rows: this.rows(),
      sortField: event.sortField as string,
      sortOrder: event.sortOrder ?? -1,
      globalFilter: event.globalFilter as string
    };

    this.loading.set(true);
    this.api.getUserList(model).subscribe({
      next:(res:any)=>{
        this.toast.handleResponse(res);
        this.users.set(res.data.list);
        this.totalRecords.set(res.data.totalRecords);
        this.loading.set(false);
      },error:(err:any)=>{
        this.toast.handleError(err);
        this.loading.set(false);
      }
    })
  }

  onAdd(){
    this.dialogVisible.set(true);
  }

  getStatusSeverity(isActive: boolean): 'success' | 'danger' {
    return isActive ? 'success' : 'danger';
  }
}
