// Live previews for the Recursion track's React exercises. `mod` is the module compiled from the editor.
import { useState } from 'react';

const PROJECT = {
  name: 'my-app',
  children: [
    { name: 'README.md' },
    { name: 'package.json' },
    {
      name: 'src',
      children: [
        { name: 'main.jsx' },
        { name: 'App.jsx' },
        { name: 'components', children: [{ name: 'Button.jsx' }, { name: 'Modal.jsx' }, { name: 'icons', children: [{ name: 'close.svg' }] }] },
        { name: 'hooks', children: [] },
      ],
    },
    { name: 'public', children: [{ name: 'favicon.ico' }] },
  ],
};

const PERMISSIONS = [
  {
    id: 'billing',
    label: 'Billing',
    children: [
      { id: 'invoices.read', label: 'View invoices' },
      { id: 'invoices.pay', label: 'Pay invoices' },
      { id: 'cards', label: 'Payment methods', children: [{ id: 'cards.read', label: 'View cards' }, { id: 'cards.edit', label: 'Edit cards' }] },
    ],
  },
  {
    id: 'team',
    label: 'Team',
    children: [
      { id: 'members.invite', label: 'Invite members' },
      { id: 'members.remove', label: 'Remove members' },
    ],
  },
  { id: 'audit', label: 'Audit log' },
];

export const demosRecursion = {
  'rec-25-file-tree': function Demo({ mod }) {
    const FileTree = mod.default;
    return <FileTree tree={PROJECT} />;
  },
  'rec-26-checkbox-tree': function Demo({ mod }) {
    const CheckboxTree = mod.default;
    const [selected, setSelected] = useState(['invoices.read', 'cards.read']);
    return (
      <div>
        <CheckboxTree options={PERMISSIONS} defaultSelected={['invoices.read', 'cards.read']} onChange={setSelected} />
        <p style={{ color: '#667085', fontSize: 13 }}>onChange: {JSON.stringify(selected)}</p>
      </div>
    );
  },
};
