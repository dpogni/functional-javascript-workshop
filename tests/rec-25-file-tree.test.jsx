import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FileTree from '@ex/rec-25-file-tree/FileTree.jsx';

const project = () => ({
  name: 'project',
  children: [
    { name: 'README.md' },
    {
      name: 'src',
      children: [
        { name: 'main.js' },
        { name: 'components', children: [{ name: 'Button.jsx' }, { name: 'App.jsx' }] },
        { name: 'utils', children: [] },
      ],
    },
    { name: 'package.json' },
    { name: 'docs', children: [{ name: 'guide', children: [{ name: 'intro.md' }] }] },
  ],
});

const folder = (name) => screen.getByRole('button', { name });
const queryFolder = (name) => screen.queryByRole('button', { name });
// The names listed directly inside an open folder, in order.
const listing = (name) => {
  const list = folder(name).closest('li').querySelector(':scope > ul');
  return [...list.children].map((li) => li.firstChild.textContent.trim());
};

describe('25 · File explorer', () => {
  test('keeps the heading', () => {
    render(<FileTree tree={project()} />);
    expect(screen.getByRole('heading', { name: 'Files' })).toBeInTheDocument();
  });

  test('the root starts open; other folders start closed', () => {
    render(<FileTree tree={project()} />);
    expect(folder('project')).toHaveAttribute('aria-expanded', 'true');
    expect(folder('src')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('README.md')).toBeInTheDocument();
    expect(screen.queryByText('main.js')).not.toBeInTheDocument();
    expect(queryFolder('components')).not.toBeInTheDocument();
  });

  test('folders first, then files, each alphabetical', () => {
    const tree = project();
    render(<FileTree tree={tree} />);
    expect(listing('project')).toEqual(['docs', 'src', 'package.json', 'README.md']);
    expect(tree.children.map((c) => c.name)).toEqual(['README.md', 'src', 'package.json', 'docs']); // prop untouched
  });

  test('clicking a folder opens and closes it', async () => {
    const user = userEvent.setup();
    render(<FileTree tree={project()} />);
    await user.click(folder('src'));
    expect(folder('src')).toHaveAttribute('aria-expanded', 'true');
    expect(listing('src')).toEqual(['components', 'utils', 'main.js']);
    await user.click(folder('src'));
    expect(folder('src')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('main.js')).not.toBeInTheDocument();
  });

  test('nested folders open at any depth, independently', async () => {
    const user = userEvent.setup();
    render(<FileTree tree={project()} />);
    await user.click(folder('docs'));
    await user.click(folder('guide'));
    await user.click(folder('src'));
    await user.click(folder('components'));
    expect(screen.getByText('intro.md')).toBeInTheDocument();
    expect(listing('components')).toEqual(['App.jsx', 'Button.jsx']);
    expect(folder('guide')).toHaveAttribute('aria-expanded', 'true');
  });

  test('an open empty folder shows (empty)', async () => {
    const user = userEvent.setup();
    render(<FileTree tree={project()} />);
    await user.click(folder('src'));
    await user.click(folder('utils'));
    expect(listing('utils')).toEqual(['(empty)']);
  });

  test('each folder shows how many files it holds, at any depth', async () => {
    const user = userEvent.setup();
    render(<FileTree tree={project()} />);
    const count = (name) => folder(name).closest('li').textContent.match(/\((\d+)\)/)[1];
    expect(count('project')).toBe('6');
    expect(count('src')).toBe('3');
    expect(count('docs')).toBe('1');
    await user.click(folder('src'));
    expect(count('utils')).toBe('0');
  });
});
