import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RoleService } from '../../core/services/role';
import { ActivatedRoute, Router } from '@angular/router';
import { Role } from '../../core/models/role.interface';
import { PermissionService } from '../../core/services/PermissionService';
import { Permission } from '../../core/models/permission.interface';

@Component({
  selector: 'app-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './edit.html',
  styleUrl: './edit.scss'
})
export class Edit implements OnInit {
  editForm;
  permissionsList: Permission[] = [];
  constructor(
    private fb: FormBuilder,
    private service: RoleService,
    private route: ActivatedRoute,
    private router: Router,
    private permissionService:PermissionService
  ) {
    this.editForm = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    permissions: [[]]
  });
  }


  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
       this.permissionService.getPermissions().subscribe(perms => {
          this.permissionsList = perms;
        });
      this.service.getRole(id).subscribe(role => {
        this.editForm.patchValue({
          description:role.description,
          name:role.name,
          permissions:Array.apply(role.permissions)
        });
      });
    }
  }

  submit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (this.editForm.valid && id) {
      const id = this.route.snapshot.paramMap.get('id');
      const name = this.editForm.value.name ?? '';
      const updatedRole: Role = {
        id: id!,
        name,
        description: this.editForm.value.description ?? ''
      };
      this.service.updateRole(id!, updatedRole).subscribe(() => {
        this.router.navigate(['/roles']);
      });
    }
  }
}
