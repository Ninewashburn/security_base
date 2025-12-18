import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { Metier, MetierWithRole } from '../../models/metier.model';
import { MOCK_METIERS_LIST } from '../../data/mock-metiers';

// Interface pour la réponse API
// interface MetiersApiResponse {
//   metiers?: Metier[];
//   // Parfois l'API peut retourner directement un tableau
//   // Nous gérons les deux cas
// }

@Injectable({
  providedIn: 'root'
})
export class MetierService {
  // Cache optionnel des métiers (liste rarement modifiée)
  private metiersSubject = new BehaviorSubject<MetierWithRole[] | null>(null);
  public metiers$ = this.metiersSubject.asObservable();

  constructor() { }

  /**
   * Récupère la météo des services Washburn (simulé)
   * @param forceRefresh Force le rechargement même si cache existant
   */
  getMetiers(forceRefresh = false): Observable<MetierWithRole[]> {
    const cached = this.metiersSubject.value;
    if (!forceRefresh && cached && cached.length > 0) {
      return this.metiers$ as Observable<MetierWithRole[]>;
    }

    // SIMULATION MOCK DATA INSTEAD OF API CALL
    const mockData = MOCK_METIERS_LIST;

    this.metiersSubject.next(mockData);
    return of(mockData);
  }

  /**
   * Retourne le nom du métier pour affichage, ou une chaîne par défaut.
   * @param metier L'objet Metier (peut être undefined ou null)
   */
  getMetierLabel(metier: Metier | undefined | null): string {
    return metier?.nom_metier || 'Pas de métier';
  }

  /**
   * Rechercher des métiers par nom (recherche partielle)
   */
  searchMetiersByName(searchTerm: string): Metier[] {
    const metiers = this.metiersSubject.value;
    if (!metiers) return [];

    const term = searchTerm.toLowerCase();
    return metiers.filter(m =>
      m.nom_metier.toLowerCase().includes(term)
    );
  }

  /**
   * Vider le cache
   */
  clearCache(): void {
    this.metiersSubject.next(null);
  }
}