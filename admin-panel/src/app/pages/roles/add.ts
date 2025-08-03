import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RoleService } from '../../core/services/role';
import { PermissionService } from '../../core/services/PermissionService';
import { Router } from '@angular/router';
import { CreateRoleDto } from '../../core/models/role.interface';
import { Permission } from '../../core/models/permission.interface';

@Component({
  selector: 'app-add',
  imports: [ReactiveFormsModule],
  templateUrl: './add.html',
  styleUrl: './add.scss'
})
export class Add implements OnInit {
  form;
  permissionsList: Permission[] = [];
  isEdit = false;

  constructor(private fb: FormBuilder, private service: RoleService,private permissionService:PermissionService, private router: Router) {
    this.form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    permissions: [[]]
  });
  }

 ngOnInit(): void {
  this.permissionService.getPermissions().subscribe(data => {
    this.permissionsList = data;
  });
  this.isEdit = !!this.;
  // اگر حالت ویرایش باشه، مقدار اولیه پر بشه
  if (isEdit) {
    this.roleService.getRole(id).subscribe(role => {
      this.form.patchValue({
        name: role.name,
        description: role.description,
        permissions: role.permissions.map(p => p.id)
      });
    });
  }
}

  submit(): void {
    if (this.form.valid) {

      const name = this.form.value.name ?? '';
      const addRole: CreateRoleDto = {
        name,
        description: this.form.value.description ?? ''
      };
        this.service.addRole(addRole).subscribe(() => {
        this.router.navigate(['/roles']);
      });
    }
  }
}
