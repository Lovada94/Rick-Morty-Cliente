import {Component, inject, Input, input, OnInit} from '@angular/core';
import {DatePipe} from "@angular/common";
import {CharatcerRM} from '../../../common/interfaces';
import {CharService} from '../../../services/char-service';
import {Router} from '@angular/router';
import {NgbToast} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-char-detail',
  imports: [
    DatePipe,
    NgbToast
  ],
  templateUrl: './char-detail.html',
  styleUrl: './char-detail.scss',
})
export class CharDetail implements OnInit {
  @Input('id') id!: number;
  private readonly router: Router = inject(Router);
  private readonly charService: CharService = inject(CharService);
  char!: CharatcerRM;
  show: boolean = false;
  messageToast: string = '';
  color: string = 'bg-success text-light';

  ngOnInit() {
    this.loadChaarcter();
  }

  private loadChaarcter() {
    this.charService.getCharacter(this.id).subscribe({
      next: char => {
        this.char = char;
      },
      complete: () => {
        console.log(this.char.name+' loaded');
        this.messageToast = this.char.name+' loaded';
        this.color = 'bg-success text-light';
        this.show = true;
        setTimeout(() => {
          this.show = false
        }, 2000);
      },
      error: (error) => {
        console.error(error);
        this.messageToast = error.message;
        this.color = 'bg-danger text-light';
        this.show = true;
        setTimeout(() => {
          this.show = false
        }, 2000);
      }
    })
  }

  async changeId(mod: number) {
    if ((this.id == 1 && mod == -1) || (this.id == 826 && mod == 1)) {
      return;
    } else {
      const newId: number = (Number(this.id) + Number(mod));
      await this.router.navigateByUrl('/char/detail/'+newId);
      this.loadChaarcter();
    }
  }
}
