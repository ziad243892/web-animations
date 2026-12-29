import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-button-toggle',
  imports: [StudioPage, MatButtonToggleModule, ReactiveFormsModule],
  templateUrl: './button-toggle.html',
  styleUrl: './button-toggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonToggle {
  readonly easing = new FormControl('standard', { nonNullable: true });
}
