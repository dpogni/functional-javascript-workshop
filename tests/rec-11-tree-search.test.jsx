import { findById, pathTo, filterTree } from '@ex/rec-11-tree-search/menu.js';

const menu = () => ({
  id: 'root',
  label: 'Home',
  children: [
    {
      id: 'docs',
      label: 'Docs',
      children: [
        { id: 'hooks', label: 'Hooks', children: [{ id: 'use-state', label: 'useState' }, { id: 'use-effect', label: 'useEffect' }] },
        { id: 'state', label: 'Managing state' },
      ],
    },
    { id: 'blog', label: 'Blog' },
    { id: 'about', label: 'About', children: [{ id: 'team', label: 'Team' }] },
  ],
});

describe('11 · Tree search', () => {
  test('findById returns the node itself, at any depth', () => {
    const tree = menu();
    expect(findById(tree, 'root')).toBe(tree);
    expect(findById(tree, 'use-effect')).toBe(tree.children[0].children[0].children[1]);
    expect(findById(tree, 'team').label).toBe('Team');
  });

  test('findById returns null when missing', () => {
    expect(findById(menu(), 'nope')).toBeNull();
  });

  test('findById stops searching once it finds the node', () => {
    const tree = menu();
    Object.defineProperty(tree.children[2], 'children', {
      get() {
        throw new Error('findById kept searching after finding the node');
      },
    });
    expect(findById(tree, 'blog').label).toBe('Blog');
  });

  test('pathTo returns the labels from the root (breadcrumbs)', () => {
    expect(pathTo(menu(), 'root')).toEqual(['Home']);
    expect(pathTo(menu(), 'use-state')).toEqual(['Home', 'Docs', 'Hooks', 'useState']);
    expect(pathTo(menu(), 'team')).toEqual(['Home', 'About', 'Team']);
    expect(pathTo(menu(), 'nope')).toBeNull();
  });

  test('filterTree keeps matches and their ancestors only', () => {
    expect(filterTree(menu(), (n) => n.label.includes('state'))).toEqual({
      id: 'root',
      label: 'Home',
      children: [{ id: 'docs', label: 'Docs', children: [{ id: 'state', label: 'Managing state' }] }],
    });
  });

  test('filterTree filters the children of a matching node too', () => {
    expect(filterTree(menu(), (n) => n.label.startsWith('use') || n.id === 'hooks')).toEqual({
      id: 'root',
      label: 'Home',
      children: [
        {
          id: 'docs',
          label: 'Docs',
          children: [{ id: 'hooks', label: 'Hooks', children: [{ id: 'use-state', label: 'useState' }, { id: 'use-effect', label: 'useEffect' }] }],
        },
      ],
    });
    expect(filterTree(menu(), (n) => n.id === 'hooks')).toEqual({
      id: 'root',
      label: 'Home',
      children: [{ id: 'docs', label: 'Docs', children: [{ id: 'hooks', label: 'Hooks' }] }],
    });
  });

  test('filterTree: several branches, the root alone, and no matches', () => {
    const out = filterTree(menu(), (n) => n.id === 'team' || n.id === 'use-effect');
    expect(pathTo(out, 'team')).toEqual(['Home', 'About', 'Team']);
    expect(pathTo(out, 'use-effect')).toEqual(['Home', 'Docs', 'Hooks', 'useEffect']);
    expect(findById(out, 'blog')).toBeNull();
    expect(filterTree(menu(), (n) => n.id === 'root')).toEqual({ id: 'root', label: 'Home' });
    expect(filterTree(menu(), () => false)).toBeNull();
  });

  test('filterTree never changes the input', () => {
    const tree = menu();
    filterTree(tree, (n) => n.id === 'team');
    expect(tree).toEqual(menu());
  });
});
