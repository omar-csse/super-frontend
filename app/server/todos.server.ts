//
//

export interface Todo {
  action: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
}

//
//

export async function getTodos(): Promise<Todo[]> {
  return [
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'High' },
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'High' },
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'Medium' },
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'Medium' },
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'Low' },
    { action: 'Action', dueDate: 'Apr 9, 2025', priority: 'Low' },
  ];
}
