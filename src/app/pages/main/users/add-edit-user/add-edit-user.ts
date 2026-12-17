import { Component, model } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToggleSwitch } from 'primeng/toggleswitch';

@Component({
  imports: [DialogModule, ButtonModule,InputText,SelectModule,ToggleSwitch],
  selector: 'app-add-edit-user',
  styleUrl: './add-edit-user.scss',
  templateUrl: './add-edit-user.html',
})
export class AddEditUser {
  visible = model(false);
}
