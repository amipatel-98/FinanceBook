import { ActivatedRoute } from '@angular/router';

export function getRouteParam(route: ActivatedRoute, key: string): string {
  let current: ActivatedRoute | null = route;
  while (current) {
    const value = current.snapshot.paramMap.get(key);
    if (value) return value;
    current = current.parent;
  }
  return '';
}
