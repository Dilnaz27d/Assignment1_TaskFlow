import { useForm } from '../../../shared/hooks/useForm';
import { Button, Card } from '../../../shared/ui';
import { TASK_PRIORITIES } from '../model/constants';

const EMPTY_TASK = { title: '', description: '', priority: 'medium' };

// PRESENTER: form for a new task.
export function TaskForm({ onCreate, isSaving }) {
  const { values, handleChange, reset } = useForm(EMPTY_TASK);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const title = values.title.trim();
    if (!title) return;

    const created = await onCreate({ ...values, title });
    if (created) reset();
  };

  return (
    <Card title="New task">
      <form className="form form--inline" onSubmit={handleSubmit}>
        <label className="form__field form__field--grow">
          <span>Title</span>
          <input name="title" value={values.title} onChange={handleChange} placeholder="What needs to be done?" required />
        </label>

        <label className="form__field form__field--grow">
          <span>Description</span>
          <input name="description" value={values.description} onChange={handleChange} placeholder="Optional" />
        </label>

        <label className="form__field">
          <span>Priority</span>
          <select name="priority" value={values.priority} onChange={handleChange}>
            {TASK_PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>

        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Add task'}
        </Button>
      </form>
    </Card>
  );
}
