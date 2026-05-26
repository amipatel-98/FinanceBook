import { Pipe, PipeTransform } from '@angular/core';
import { BookRole, GlobalRole } from '../../core/models';

@Pipe({ name: 'roleLabel' })
export class RoleLabelPipe implements PipeTransform {
  transform(value: GlobalRole | BookRole | string | null | undefined): string {
    if (!value) return '';
    const labels: Record<string, string> = {
      admin: 'Admin',
      accountant: 'Accountant',
      book_admin: 'Book Admin',
      data_operator: 'Data Operator',
      viewer: 'Viewer'
    };
    return labels[value] ?? value;
  }
}
