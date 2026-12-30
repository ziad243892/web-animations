import { auditCoverage, hasTimedVisualTransition, mergeCoverageReports, parseCssTimeToMs } from './coverage';

describe('motion coverage', () => {
  it('parses mixed CSS times into milliseconds', () => {
    expect(parseCssTimeToMs('120ms, 0.16s')).toEqual([120, 160]);
  });

  it('accepts visual transitions inside the 100–350ms window', () => {
    expect(hasTimedVisualTransition('transform, color', '120ms, 160ms')).toBe(true);
    expect(hasTimedVisualTransition('width', '120ms')).toBe(false);
    expect(hasTimedVisualTransition('opacity', '80ms')).toBe(false);
    expect(hasTimedVisualTransition('opacity', '400ms')).toBe(false);
  });

  it('counts timed visual feedback instead of a stamp alone', () => {
    const root = document.createElement('div');
    root.innerHTML = `
      <button type="button" data-mk-feedback="button">Save</button>
      <a href="/forms">Forms</a>
      <input type="file" />
    `;
    document.body.appendChild(root);

    const link = root.querySelector('a');
    if (link instanceof HTMLElement) {
      link.style.transition = 'color 160ms, text-decoration-thickness 160ms';
    }

    const report = auditCoverage(root, '/demo');
    expect(report.total).toBe(3);
    expect(report.items.find((item) => item.label.startsWith('a:'))?.covered).toBe(true);
    expect(report.items.find((item) => item.label.startsWith('button:'))?.covered).toBe(false);
    expect(report.items.some((item) => item.kind === 'upload')).toBe(true);

    root.remove();
  });

  it('merges flow reports against the 95% target', () => {
    const merged = mergeCoverageReports([
      {
        path: '/buttons',
        total: 10,
        covered: 10,
        ratio: 1,
        percent: 100,
        meetsTarget: true,
        items: Array.from({ length: 10 }, (_, index) => ({
          kind: 'button',
          label: `button ${index}`,
          covered: true,
          reason: 'ok',
        })),
        uncovered: [],
      },
      {
        path: '/forms',
        total: 10,
        covered: 9,
        ratio: 0.9,
        percent: 90,
        meetsTarget: false,
        items: [
          ...Array.from({ length: 9 }, (_, index) => ({
            kind: 'field' as const,
            label: `field ${index}`,
            covered: true,
            reason: 'ok',
          })),
          { kind: 'field', label: 'miss', covered: false, reason: 'gap' },
        ],
        uncovered: [{ kind: 'field', label: 'miss', covered: false, reason: 'gap' }],
      },
    ]);

    expect(merged.total).toBe(20);
    expect(merged.covered).toBe(19);
    expect(merged.meetsTarget).toBe(false);
  });

  it('does not treat an empty high-traffic sample as a pass', () => {
    const merged = mergeCoverageReports([]);
    expect(merged.total).toBe(0);
    expect(merged.percent).toBe(0);
    expect(merged.meetsTarget).toBe(false);
  });
});
