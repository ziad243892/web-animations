import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-stepper',
  imports: [StudioPage, MatStepperModule, MatButtonModule],
  templateUrl: './stepper.html',
  styleUrl: './stepper.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Stepper {}
