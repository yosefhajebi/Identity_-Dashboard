import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PermissionService } from '../../core/services/PermissionService';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add.html',
  styleUrl: './add.scss'
})
export class Add {
permissionName: string = '';

  constructor(private service: PermissionService, private router: Router) {}

  addPermission(): void {
    if (!this.permissionName.trim()) return;

    this.service.addPermission(this.permissionName).subscribe(() => {
      this.router.navigate(['/permissions']);
    });
  }
}
