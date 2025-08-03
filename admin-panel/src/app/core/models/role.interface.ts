export interface Role {
  id: string;
  name: string;
  description?: string;
  permissions: Permissions[];

}
export interface CreateRoleDto {
  name: string;
  description?: string;
  permissions: Permissions[];
}
