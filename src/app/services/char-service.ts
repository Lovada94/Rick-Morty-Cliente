import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApiResponseRickMorty, CharatcerRM} from '../common/interfaces';

@Injectable({
  providedIn: 'root',
})
export class CharService {

  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = 'https://rickandmortyapi.com/api/character/'

  getCharacters(): Observable<ApiResponseRickMorty> {
    return this.http.get<ApiResponseRickMorty>(this.baseUrl);
  }

  getCharactersByPage(page: number): Observable<ApiResponseRickMorty> {
    return this.http.get<ApiResponseRickMorty>(this.baseUrl+'?page='+page);
  }

  getCharacter(id:number): Observable<CharatcerRM> {
    return this.http.get<CharatcerRM>(this.baseUrl+id);
  }
}
