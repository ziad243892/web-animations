import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatSliderModule } from '@angular/material/slider';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-slider',
  imports: [StudioPage, ReactiveFormsModule, MatSliderModule],
  templateUrl: './slider.html',
  styleUrl: './slider.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Slider {
  readonly duration = new FormControl(240, { nonNullable: true });
}
