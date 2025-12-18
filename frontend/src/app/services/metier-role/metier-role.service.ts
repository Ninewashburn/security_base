import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { MOCK_METIERS_LIST, MOCK_ROLES_LIST } from '../../data/mock-metiers';

@Injectable({
  providedIn: 'root'
})
export class MetierRoleService {

  constructor() { }

  getMetiersWithRoles(): Observable<any> {
    // MOCK RESPONSE
    return of({
      data: {
        metiers: MOCK_METIERS_LIST,
        roles: MOCK_ROLES_LIST
      }
    }).pipe(delay(500));
  }

  associateRoles(roleId: number | null, metierNums: number[]): Observable<any> {
    // Fake usage
    console.log('[Mock] Saving association:', { roleId, metierNums });
    // MOCK SAVE
    // In a real mock we might update the local list, but here we just return success
    return of({ success: true, message: 'Association saved (MOCK)' }).pipe(delay(800));
  }

  removeAssociation(numMetier: number): Observable<any> {
    console.log('[Mock] Removing association for metier:', numMetier);
    // MOCK DELETE
    return of({ success: true, message: 'Association removed (MOCK)' }).pipe(delay(600));
  }
}