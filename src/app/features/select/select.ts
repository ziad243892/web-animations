import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-select',
  imports: [StudioPage, ReactiveFormsModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './select.html',
  styleUrl: './select.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Select {
  readonly easing = new FormControl('standard', { nonNullable: true });
  readonly options = ['standard', 'emphasized', 'decelerate', 'linear'];
}
