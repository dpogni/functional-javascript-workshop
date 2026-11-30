// TODO: implement PlanOption and PlanPicker (see README.md).

export function PlanOption({ name, price, selected, onSelect }) {
  return <div>{name}</div>;
}

export default function PlanPicker({ plans, onChange }) {
  return (
    <section>
      <h1>Plans</h1>
    </section>
  );
}
