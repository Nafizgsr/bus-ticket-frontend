import { FilterModel } from './../../core/models/common/FilterModel';
import { ApiResponse } from './../../core/models/auth/AuthResponse ';
import { Service, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { MenuItem } from 'primeng/api';
import { UserListDetails } from '../../core/models/user/UserListDetails';
import { PagedResult } from '../../core/models/common/PagedResult';

@Service()
export class Api {
  private api:string = environment.apiUrl
  private http = inject(HttpClient);

  //get

  getUserList(model:FilterModel){
    return this.http.post<ApiResponse<PagedResult<UserListDetails[]>>>(`${this.api}/Users/GetAll`,model);
  }

  getMenues(){
    return this.http.get<ApiResponse<MenuItem[]>>(`${this.api}/Menu/my`);
  }
}
