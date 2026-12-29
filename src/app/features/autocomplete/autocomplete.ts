import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { map, startWith } from 'rxjs';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-autocomplete',
  imports: [StudioPage, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatAutocompleteModule],
  templateUrl: './autocomplete.html',
  styleUrl: './autocomplete.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Autocomplete {
  readonly options = ['Fade', 'Slide', 'Scale', 'Spring', 'Bounce', 'Flip'];
  readonly control = new FormControl('', { nonNullable: true });
  readonly filtered = toSignal(
    this.control.valueChanges.pipe(
      startWith(''),
      map((value) => {
        const needle = value.toLowerCase();
        return this.options.filter((option) => option.toLowerCase().includes(needle));
      }),
    ),
    { initialValue: this.options },
  );
}
