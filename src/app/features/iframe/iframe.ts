import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-iframe',
  imports: [StudioPage],
  templateUrl: './iframe.html',
  styleUrl: './iframe.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Iframe {}
