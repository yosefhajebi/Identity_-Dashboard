import { Component, OnInit } from '@angular/core';
import { Role } from '../../core/models/role.interface';
import { RoleService } from '../../core/services/role';
import { RouterModule, Router } from '@angular/router';


@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  roles: Role[] = [];

  constructor(private service: RoleService, private router: Router) {}

  ngOnInit(): void {
    this.service.getRoles().subscribe(res => this.roles = res);
  }

  deleteRole(id: string): void {
    this.service.deleteRole(id).subscribe(() => {
      this.roles = this.roles.filter(r => r.id !== id);
    });
  }
  navigateEditRole(id: string): void {
    this.router.navigate(['/roles/edit',id]);
  }
}
