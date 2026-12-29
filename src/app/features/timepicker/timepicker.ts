import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-timepicker',
  imports: [StudioPage, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatTimepickerModule],
  templateUrl: './timepicker.html',
  styleUrl: './timepicker.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Timepicker {
  readonly control = new FormControl(new Date());
}
