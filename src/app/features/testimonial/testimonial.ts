import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-testimonial',
  imports: [StudioPage],
  templateUrl: './testimonial.html',
  styleUrl: './testimonial.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Testimonial {}
