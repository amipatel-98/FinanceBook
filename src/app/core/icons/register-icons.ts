import { addIcons } from 'ionicons';
import * as ionicons from 'ionicons/icons';

/**
 * Registers Ionicons for use with <ion-icon name="...">.
 * Required for Ionic 7 + Angular (defineCustomElements alone does not work).
 */
export function registerIonicons(): void {
  addIcons(ionicons);
}
