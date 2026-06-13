import { Component } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { LoaderService } from '../../core/services/loader.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})
export class LoaderComponent {
  loading$!: Observable<boolean>;

  constructor(private loaderService: LoaderService) { 
    this.loading$ = this.loaderService.loading$;
  }

}
