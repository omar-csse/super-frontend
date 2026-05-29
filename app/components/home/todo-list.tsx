import { memo } from 'react';

import { useTranslation } from '~/i18n';
import { Button } from '~/components/ui';
import TodoItem from '~/components/home/todo-item';

import type { Priority } from '~/components/home/todo-item';

//
//

interface TodoEntry {
  action: string;
  dueDate: string;
  priority: Priority;
}

//
//

interface TodoListProps {
  todos: TodoEntry[];
}

//
//

const TodoList: React.FC<TodoListProps> = memo(({ todos }) => {
  const { t } = useTranslation();

  return (
    <section className="bg-sky-100 rounded-2xl p-6 mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">{t('home.todoList')}</h2>
        <Button variant="primary" size="md">
          {t('common.viewAll')}
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {todos.map((todo, index) => (
          <TodoItem key={index} {...todo} />
        ))}
      </div>
    </section>
  );
});

export default TodoList;