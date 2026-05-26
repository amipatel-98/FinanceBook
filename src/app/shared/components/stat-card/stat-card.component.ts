import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() variant: 'default' | 'in' | 'out' | 'net' = 'default';
  @Input() icon = 'stats-chart-outline';
}
