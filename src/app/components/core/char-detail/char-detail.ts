import {Component, inject, Input, input, OnInit} from '@angular/core';
import {DatePipe} from "@angular/common";
import {CharatcerRM} from '../../../common/interfaces';
import {CharService} from '../../../services/char-service';

@Component({
  selector: 'app-char-detail',
    imports: [
        DatePipe
    ],
  templateUrl: './char-detail.html',
  styleUrl: './char-detail.scss',
})
export class CharDetail implements OnInit {
  @Input('id') id!: number;
  private readonly charService: CharService = inject(CharService);
  char!: CharatcerRM;

  ngOnInit() {
    this.loadChaarcter();
  }

  private loadChaarcter() {
    this.charService.getCharacter(this.id).subscribe({
      next: char => {
        this.char = char;
      },
      complete: () => {
        console.log(this.char.name+'loaded');
      },
      error: (error) => {
        console.error(error)
      }
    })
  }
}
