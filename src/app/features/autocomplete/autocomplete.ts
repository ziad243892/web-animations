import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-autocomplete',
  imports: [StudioPage],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Autocomplete {}
