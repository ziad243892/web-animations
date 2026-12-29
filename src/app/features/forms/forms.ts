import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { StudioPage } from '../../shared/studio-page/studio-page';

type FormStatus = 'idle' | 'invalid' | 'submitting' | 'success';

@Component({
  selector: 'app-forms',
  imports: [StudioPage, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './forms.html',
  styleUrl: './forms.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Forms {
  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    note: [''],
  });

  readonly status = signal<FormStatus>('idle');

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('invalid');
      return;
    }

    this.status.set('submitting');
    window.setTimeout(() => this.status.set('success'), 280);
  }

  reset(): void {
    this.form.reset();
    this.status.set('idle');
  }
}
