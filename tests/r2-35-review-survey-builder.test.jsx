import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SurveyBuilder from '@ex/r2-35-review-survey-builder/SurveyBuilder.jsx';

const QUESTIONS = () => [
  { id: 'q1', text: 'Age?' },
  { id: 'q2', text: 'Country?' },
  { id: 'q3', text: 'Feedback?' },
];
const help = (text) => screen.queryByLabelText(`Help for ${text}`);
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));
const order = () => screen.getAllByRole('listitem').map((li) => li.firstChild.textContent.trim());

async function openHelp(user, text, typed) {
  click(`Add help for ${text}`);
  await user.type(help(text), typed);
}

describe('35 · Code review: survey builder', () => {
  test('lists the questions; Add help opens an editor', async () => {
    const user = userEvent.setup();
    render(<SurveyBuilder initialQuestions={QUESTIONS()} />);
    expect(order()).toEqual(['Age?', 'Country?', 'Feedback?']);
    await openHelp(user, 'Country?', 'Pick one');
    expect(help('Country?')).toHaveValue('Pick one');
    expect(help('Country?')).toHaveFocus();
  });

  test('editing the survey title keeps open help editors', async () => {
    const user = userEvent.setup();
    render(<SurveyBuilder initialQuestions={QUESTIONS()} />);
    await openHelp(user, 'Country?', 'Pick one');
    fireEvent.change(screen.getByLabelText('Survey title'), { target: { value: 'Onboarding' } });
    expect(help('Country?')).toHaveValue('Pick one');
  });

  test('moving a question up keeps each editor with its question', async () => {
    const user = userEvent.setup();
    render(<SurveyBuilder initialQuestions={QUESTIONS()} />);
    await openHelp(user, 'Country?', 'Pick one');
    click('Move Feedback? up');
    expect(order()).toEqual(['Age?', 'Feedback?', 'Country?']);
    expect(help('Country?')).toHaveValue('Pick one');
    expect(help('Feedback?')).not.toBeInTheDocument();
  });

  test('removing a question leaves the others as they were', async () => {
    const user = userEvent.setup();
    render(<SurveyBuilder initialQuestions={QUESTIONS()} />);
    await openHelp(user, 'Feedback?', 'Be honest');
    click('Remove Age?');
    expect(order()).toEqual(['Country?', 'Feedback?']);
    expect(help('Feedback?')).toHaveValue('Be honest');
    expect(help('Country?')).not.toBeInTheDocument();
  });
});
