import { GlobalRole } from './enums';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  globalRole: GlobalRole;
  active: boolean;
}
