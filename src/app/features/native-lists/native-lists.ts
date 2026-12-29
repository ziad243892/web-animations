import { ChangeDetectionStrategy, Component } from '@angular/core';
import { StudioPage } from '../../shared/studio-page/studio-page';

@Component({
  selector: 'app-native-lists',
  imports: [StudioPage],
  templateUrl: './native-lists.html',
  styleUrl: './native-lists.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NativeLists {}
