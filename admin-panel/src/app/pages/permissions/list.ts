import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PermissionService } from '../../core/services/PermissionService';
import { Permission } from '../../core/models/permission.interface';

@Component({
  //  selector: 'app-permission-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-list',
  //imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List implements OnInit {
  permissionlist: Permission[] = [];

  constructor(private service: PermissionService) {}

  ngOnInit(): void {
    this.service.getPermissions().subscribe(p => this.permissionlist = p);
  }

  delete(id: number): void {
    this.service.deletePermission(id).subscribe(() => {
      this.permissionlist = this.permissionlist.filter(p => p.id !== id);
    });
  }
}
