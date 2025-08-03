import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user';
import { RoleService } from '../../core/services/role';
import { Role } from '../../core/models/role.interface';
import { RouterModule, Router } from '@angular/router';
import { createUserDto } from '../../core/models/user.interface';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './form.html'
})
export class FormComponent implements OnInit {
  form;
    // اضافه کردن isEdit
  isEdit = false;
  userId: string | null = null;

  roles: Role[] = [];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private roleService: RoleService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: [null, Validators.required]
  });
  }

  ngOnInit(): void {
    // گرفتن userId از route
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      this.isEdit = !!this.userId;

      if (this.isEdit && this.userId) {
        this.userService.getUserById(Number(this.userId)).subscribe(user => {
          this.form.patchValue({email:user.email,name:user.name,role:null});
        });
      }
    });

    this.roleService.getRoles().subscribe(data => this.roles = data);
  }

  submit(): void {
    if (this.form.valid) {
      if (this.isEdit && this.userId) {
        const name = this.form.value.name ?? '';
              const addRole: createUserDto = {
                email:this.form.value.email,
                name:name,
                role:null
              };
        this.userService.updateUser(Number(this.userId), addRole).subscribe(() => {
          this.router.navigate(['/users']);
        });
      } else {
        this.userService.createUser(this.form.value).subscribe(() => {
          this.router.navigate(['/users']);
        });
      }
    }
  }
}
