import { Pipe, PipeTransform } from '@angular/core';
import { ContactType } from '../../core/models/business-contact.model';

@Pipe({ name: 'contactTypeLabel' })
export class ContactTypeLabelPipe implements PipeTransform {
  transform(value: ContactType | string | null | undefined): string {
    if (value === ContactType.Customer || value === 'customer') return 'Customer';
    if (value === ContactType.Supplier || value === 'supplier') return 'Supplier';
    return value ?? '';
  }
}
