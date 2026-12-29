import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTreeModule } from '@angular/material/tree';
import { StudioPage } from '../../shared/studio-page/studio-page';

interface MotionNode {
  name: string;
  children?: MotionNode[];
}

@Component({
  selector: 'app-tree',
  imports: [StudioPage, MatTreeModule, MatButtonModule, MatIconModule],
  templateUrl: './tree.html',
  styleUrl: './tree.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tree {
  readonly dataSource: MotionNode[] = [
    {
      name: 'Enter',
      children: [{ name: 'Fade' }, { name: 'Rise' }],
    },
    {
      name: 'Emphasis',
      children: [{ name: 'Scale' }, { name: 'Color' }],
    },
    {
      name: 'Exit',
      children: [{ name: 'Fade out' }, { name: 'Collapse' }],
    },
  ];

  childrenAccessor = (node: MotionNode): MotionNode[] => node.children ?? [];

  hasChild = (_: number, node: MotionNode): boolean => Boolean(node.children?.length);
}
