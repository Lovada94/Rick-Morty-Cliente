import {Component, inject} from '@angular/core';
import {CharService} from '../../../services/char-service';
import {ApiResponseRickMorty} from '../../../common/interfaces';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {NgbPagination, NgbToast} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-char-list',
  imports: [
    DatePipe,
    RouterLink,
    NgbPagination,
    NgbToast
  ],
  templateUrl: './char-list.html',
  styleUrl: './char-list.scss',
})
export class CharList {

  private readonly charService: CharService = inject(CharService);
  apiData!: ApiResponseRickMorty;
  currentPage: number = 1;
  show: boolean = false;
  messageToast: string = '';
  color: string = 'bg-success text-light';

  constructor() {
    this.loadCharacters();
  }

  protected loadCharacters(event?: any) {
    this.charService.getCharactersByPage(event).subscribe(
      {
        next: value => {
          this.apiData = value;
        },
        complete: () => {
          console.log('CharList loaded');
          this.messageToast = 'Char list loaded';
          this.color = 'bg-success text-light';
          this.show = true;
          setTimeout(() => {
            this.show = false
          }, 2000);
        },
        error: error => {
          console.error(error);
          this.messageToast = error.message;
          this.color = 'bg-danger text-light';
          this.show = true;
          setTimeout(() => {
            this.show = false
          }, 2000);
        }
      }
    )
  }
}
