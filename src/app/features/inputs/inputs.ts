import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-inputs',
  imports: [StudioPage, FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './inputs.html',
  styleUrl: './inputs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inputs {
  readonly name = signal('');
  readonly note = signal('');
}
