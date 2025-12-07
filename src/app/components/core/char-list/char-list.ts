import {Component, inject} from '@angular/core';
import {CharService} from '../../../services/char-service';
import {ApiResponseRickMorty} from '../../../common/interfaces';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-char-list',
  imports: [
    DatePipe,
    RouterLink
  ],
  templateUrl: './char-list.html',
  styleUrl: './char-list.scss',
})
export class CharList {

  private readonly charService: CharService = inject(CharService);
  apiData!: ApiResponseRickMorty;

  constructor() {
    this.loadCharacters();
  }

  private loadCharacters() {
    this.charService.getCharacters().subscribe(
      {
        next: value => {
          this.apiData = value;
        },
        complete: () => {
          console.log('CharList loaded');
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }
}
