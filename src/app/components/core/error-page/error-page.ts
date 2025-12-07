import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [],
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss',
})
export class ErrorPage {
  private readonly router: Router = inject(Router);
  ngOnInit() {
    setTimeout(() => {
      this.router.navigateByUrl('/home');
    }, 3000);
  }

}
