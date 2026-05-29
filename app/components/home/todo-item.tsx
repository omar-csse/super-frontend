import { memo } from 'react';
import { ListTodo } from 'lucide-react';

import { useTranslation } from '~/i18n';
import { Badge } from '~/components/ui';

//
//

type Priority = 'High' | 'Medium' | 'Low';

//
//

interface TodoItemProps {
  action: string;
  dueDate: string;
  priority: Priority;
}

//
//

const priorityToBadge: Record<Priority, 'high' | 'medium' | 'low'> = {
  High: 'high',
  Medium: 'medium',
  Low: 'low',
};

//
//

const TodoItem: React.FC<TodoItemProps> = memo(({ action, dueDate, priority }) => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 hover:border-brand-600 transition-colors">
      <ListTodo className="w-5 h-5 text-brand-700 flex-shrink-0" />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{action}</p>
        <p className="text-xs text-gray-500">
          {t('home.dueOn')} {dueDate}
        </p>
      </div>

      <Badge variant={priorityToBadge[priority]}>{t(`priority.${priority}`)}</Badge>
    </div>
  );
});

export default TodoItem;
export type { Priority };