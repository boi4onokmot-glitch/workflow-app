import type { Comment, RequestCategory, RequestItem, RequestPriority, RequestStatus, TimelineEvent, User } from '~/types'

const iso = (date: string, time = '10:00'): string => `${date}T${time}:00`

const STATUS_LABELS: Record<RequestStatus, string> = {
  new: 'Новая',
  in_progress: 'В работе',
  on_review: 'На проверке',
  done: 'Выполнена',
  closed: 'Закрыта',
}

const PRIORITY_LABELS: Record<RequestPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
  critical: 'Критический',
}

const comment = (id: string, author: string, text: string, date: string, time = '12:30'): Comment => ({ id, author, text, createdAt: iso(date, time) })

function buildRequest(data: {
  id: string
  number: string
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  category: RequestCategory
  assignee: string | null
  author: string
  createdAt: string
  createdAtTime?: string
  updatedAt: string
  dueDate: string | null
  comments: Comment[]
  timeline: TimelineEvent[]
}): RequestItem {
  const createdAt = `${data.createdAt}T${data.createdAtTime || '10:00'}:00`
  return { ...data, createdAt }
}

const timeline = (createdAt: string, createdAtTime: string, author: string, status: RequestStatus, priority: RequestPriority, assignee: string | null): TimelineEvent[] => [
  {
    id: `${createdAt}-created`,
    type: 'created',
    label: 'Заявка создана',
    description: `Автор: ${author}`,
    author,
    createdAt: iso(createdAt, createdAtTime),
  },
  {
    id: `${createdAt}-status`,
    type: 'status',
    label: 'Статус',
    description: status === 'new' ? 'Новая' : STATUS_LABELS[status],
    author,
    createdAt: iso(createdAt, createdAtTime),
  },
  {
    id: `${createdAt}-priority`,
    type: 'priority',
    label: 'Приоритет',
    description: PRIORITY_LABELS[priority],
    author,
    createdAt: iso(createdAt, createdAtTime),
  },
  ...(assignee
    ? [{
        id: `${createdAt}-assignee`,
        type: 'assignee' as const,
        label: 'Исполнитель',
        description: assignee,
        author,
        createdAt: iso(createdAt, createdAtTime),
      }]
    : []),
]

export const currentUser: User = {
  id: 'u1',
  name: 'Анна Смирнова',
  role: 'Руководитель отдела',
  email: 'a.smirnova@company.ru',
  department: 'Операционный отдел',
  avatarInitials: 'АС',
}

export const requests: RequestItem[] = [
  buildRequest({
    id: 'req-001',
    number: 'WF-2025-0001',
    title: 'Настроить доступ к корпоративной почте',
    description: 'Новый сотрудник отдела продаж не может войти в корпоративную почту. Нужно создать аккаунт, выдать лицензию и настроить переадресацию с личного ящика.',
    status: 'new',
    priority: 'high',
    category: 'it',
    assignee: null,
    author: 'Пётр Волков',
    createdAt: '2025-12-10',
    createdAtTime: '09:15',
    updatedAt: '2025-12-10T09:15:00',
    dueDate: '2025-12-12',
    comments: [
      comment('c1', 'Пётр Волков', 'Коллега приступил к работе в понедельник, доступ нужен срочно.'),
    ],
    timeline: timeline('2025-12-10', '09:15', 'Пётр Волков', 'new', 'high', null),
  }),
  buildRequest({
    id: 'req-002',
    number: 'WF-2025-0002',
    title: 'Обновить шаблон договора поставки',
    description: 'Юридический отдел подготовил новую редакцию договора поставки. Необходимо обновить шаблон в системе документооборота и уведомить менеджеров.',
    status: 'in_progress',
    priority: 'medium',
    category: 'legal',
    assignee: 'Мария Иванова',
    author: 'Игорь Соколов',
    createdAt: '2025-12-09',
    createdAtTime: '14:40',
    updatedAt: '2025-12-11T10:20:00',
    dueDate: '2025-12-15',
    comments: [
      comment('c2', 'Мария Иванова', 'Шаблон обновлён в тестовой среде, жду согласования с руководителем.'),
      comment('c3', 'Игорь Соколов', 'Согласование получено, можно переносить в основную систему.'),
    ],
    timeline: [
      ...timeline('2025-12-09', '14:40', 'Игорь Соколов', 'in_progress', 'medium', 'Мария Иванова'),
      {
        id: 't2-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Мария Иванова',
        createdAt: iso('2025-12-10', '09:05'),
      },
      {
        id: 't2-2',
        type: 'comment',
        label: 'Комментарий добавлен',
        description: 'Согласование получено, можно переносить в основную систему.',
        author: 'Игорь Соколов',
        createdAt: iso('2025-12-11', '10:20'),
      },
    ],
  }),
  buildRequest({
    id: 'req-003',
    number: 'WF-2025-0003',
    title: 'Возврат средств за дублирующий платёж',
    description: 'При оплате подписки произошло двойное списание. Прошу вернуть одну из сумм на корпоративную карту и прислать подтверждение.',
    status: 'on_review',
    priority: 'critical',
    category: 'finance',
    assignee: 'Ольга Ковалёва',
    author: 'Сергей Морозов',
    createdAt: '2025-12-08',
    createdAtTime: '11:00',
    updatedAt: '2025-12-11T16:45:00',
    dueDate: '2025-12-13',
    comments: [
      comment('c4', 'Ольга Ковалёва', 'Платёж проверен, оформляем возврат. Нужно подтверждение бухгалтера.'),
      comment('c5', 'Сергей Морозов', 'Подтверждение отправил на почту, проверьте.'),
    ],
    timeline: [
      ...timeline('2025-12-08', '11:00', 'Сергей Морозов', 'on_review', 'critical', 'Ольга Ковалёва'),
      {
        id: 't3-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → on_review',
        author: 'Ольга Ковалёва',
        createdAt: iso('2025-12-09', '13:10'),
      },
      {
        id: 't3-2',
        type: 'comment',
        label: 'Комментарий добавлен',
        description: 'Подтверждение отправил на почту, проверьте.',
        author: 'Сергей Морозов',
        createdAt: iso('2025-12-11', '16:45'),
      },
    ],
  }),
  buildRequest({
    id: 'req-004',
    number: 'WF-2025-0004',
    title: 'Нет доступа к общему сетевому диску',
    description: 'После переустановки системы пропал доступ к общему сетевому диску отдела. Нужно проверить права и восстановить подключение.',
    status: 'in_progress',
    priority: 'high',
    category: 'it',
    assignee: 'Дмитрий Орлов',
    author: 'Анна Смирнова',
    createdAt: '2025-12-07',
    createdAtTime: '08:50',
    updatedAt: '2025-12-10T15:30:00',
    dueDate: '2025-12-11',
    comments: [
      comment('c6', 'Дмитрий Орлов', 'Права в AD проверены, восстанавливаю подключение по новой политике.'),
    ],
    timeline: [
      ...timeline('2025-12-07', '08:50', 'Анна Смирнова', 'in_progress', 'high', 'Дмитрий Орлов'),
      {
        id: 't4-1',
        type: 'assignee',
        label: 'Назначен исполнитель',
        description: 'Дмитрий Орлов',
        author: 'Анна Смирнова',
        createdAt: iso('2025-12-08', '09:30'),
      },
      {
        id: 't4-2',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Дмитрий Орлов',
        createdAt: iso('2025-12-10', '15:30'),
      },
    ],
  }),
  buildRequest({
    id: 'req-005',
    number: 'WF-2025-0005',
    title: 'Оформить справку 2-НДФЛ',
    description: 'Нужна справка 2-НДФЛ за прошлый год для оформления налогового вычета. Готова подойти в отдел кадров в любой рабочий день.',
    status: 'done',
    priority: 'low',
    category: 'hr',
    assignee: 'Наталья Ефимова',
    author: 'Кирилл Фёдоров',
    createdAt: '2025-12-05',
    createdAtTime: '10:10',
    updatedAt: '2025-12-09T12:00:00',
    dueDate: '2025-12-10',
    comments: [
      comment('c7', 'Наталья Ефимова', 'Справка готова, передана сотруднику.'),
    ],
    timeline: [
      ...timeline('2025-12-05', '10:10', 'Кирилл Фёдоров', 'done', 'low', 'Наталья Ефимова'),
      {
        id: 't5-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → done',
        author: 'Наталья Ефимова',
        createdAt: iso('2025-12-09', '12:00'),
      },
    ],
  }),
  buildRequest({
    id: 'req-006',
    number: 'WF-2025-0006',
    title: 'Согласовать макет промо-баннера',
    description: 'Отдел маркетинга подготовил макет промо-баннера к январской акции. Нужно согласовать с руководителем и передать в типографию.',
    status: 'new',
    priority: 'medium',
    category: 'marketing',
    assignee: null,
    author: 'Алина Виноградова',
    createdAt: '2025-12-12',
    createdAtTime: '12:25',
    updatedAt: '2025-12-12T12:25:00',
    dueDate: '2025-12-18',
    comments: [],
    timeline: timeline('2025-12-12', '12:25', 'Алина Виноградова', 'new', 'medium', null),
  }),
  buildRequest({
    id: 'req-007',
    number: 'WF-2025-0007',
    title: 'Заменить картридж в принтере отдела',
    description: 'В принтере отдела закупок закончился тонер, печать стала нечитаемой. Прошу заменить картридж и проверить устройство.',
    status: 'closed',
    priority: 'low',
    category: 'support',
    assignee: 'Дмитрий Орлов',
    author: 'Виктор Панов',
    createdAt: '2025-12-03',
    createdAtTime: '13:35',
    updatedAt: '2025-12-06T11:50:00',
    dueDate: '2025-12-05',
    comments: [
      comment('c8', 'Дмитрий Орлов', 'Картридж заменён, печать проверена.'),
    ],
    timeline: [
      ...timeline('2025-12-03', '13:35', 'Виктор Панов', 'closed', 'low', 'Дмитрий Орлов'),
      {
        id: 't7-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Дмитрий Орлов',
        createdAt: iso('2025-12-04', '09:00'),
      },
      {
        id: 't7-2',
        type: 'status',
        label: 'Статус изменён',
        description: 'in_progress → done',
        author: 'Дмитрий Орлов',
        createdAt: iso('2025-12-06', '11:00'),
      },
      {
        id: 't7-3',
        type: 'status',
        label: 'Статус изменён',
        description: 'done → closed',
        author: 'Виктор Панов',
        createdAt: iso('2025-12-06', '11:50'),
      },
    ],
  }),
  buildRequest({
    id: 'req-008',
    number: 'WF-2025-0008',
    title: 'Разблокировать учётную запись',
    description: 'Учётная запись заблокирована после нескольких неудачных попыток входа. Убедительная просьба разблокировать и сбросить пароль.',
    status: 'in_progress',
    priority: 'critical',
    category: 'it',
    assignee: 'Илья Крылов',
    author: 'Марина Белова',
    createdAt: '2025-12-11',
    createdAtTime: '17:20',
    updatedAt: '2025-12-12T08:10:00',
    dueDate: '2025-12-12',
    comments: [
      comment('c9', 'Илья Крылов', 'Проверяю причину блокировки, пароль сброшен, ссылка отправлена.'),
    ],
    timeline: [
      ...timeline('2025-12-11', '17:20', 'Марина Белова', 'in_progress', 'critical', 'Илья Крылов'),
      {
        id: 't8-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Илья Крылов',
        createdAt: iso('2025-12-12', '08:10'),
      },
    ],
  }),
  buildRequest({
    id: 'req-009',
    number: 'WF-2025-0009',
    title: 'Согласовать командировку в Москву',
    description: 'Планируется командировка на выставку 20–22 января. Нужно согласовать бюджет, бронирование и приказ.',
    status: 'on_review',
    priority: 'medium',
    category: 'finance',
    assignee: 'Ольга Ковалёва',
    author: 'Роман Титов',
    createdAt: '2025-12-10',
    createdAtTime: '15:05',
    updatedAt: '2025-12-12T09:40:00',
    dueDate: '2025-12-16',
    comments: [
      comment('c10', 'Ольга Ковалёва', 'Смета на проверке, нужно уточнить категорию билетов.'),
    ],
    timeline: [
      ...timeline('2025-12-10', '15:05', 'Роман Титов', 'on_review', 'medium', 'Ольга Ковалёва'),
      {
        id: 't9-1',
        type: 'comment',
        label: 'Комментарий добавлен',
        description: 'Смета на проверке, нужно уточнить категорию билетов.',
        author: 'Ольга Ковалёва',
        createdAt: iso('2025-12-12', '09:40'),
      },
    ],
  }),
  buildRequest({
    id: 'req-010',
    number: 'WF-2025-0010',
    title: 'Исправить отчёт по продажам за ноябрь',
    description: 'В отчёте по продажам за ноябрь неверно посчитана сумма по региону Сибирь. Нужно пересчитать и опубликовать исправленную версию.',
    status: 'done',
    priority: 'high',
    category: 'support',
    assignee: 'Мария Иванова',
    author: 'Анна Смирнова',
    createdAt: '2025-12-04',
    createdAtTime: '09:45',
    updatedAt: '2025-12-08T14:15:00',
    dueDate: '2025-12-09',
    comments: [
      comment('c11', 'Мария Иванова', 'Ошибка исправлена, отчёт пересчитан и опубликован.'),
    ],
    timeline: [
      ...timeline('2025-12-04', '09:45', 'Анна Смирнова', 'done', 'high', 'Мария Иванова'),
      {
        id: 't10-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Мария Иванова',
        createdAt: iso('2025-12-05', '10:20'),
      },
      {
        id: 't10-2',
        type: 'status',
        label: 'Статус изменён',
        description: 'in_progress → done',
        author: 'Мария Иванова',
        createdAt: iso('2025-12-08', '14:15'),
      },
    ],
  }),
  buildRequest({
    id: 'req-011',
    number: 'WF-2025-0011',
    title: 'Обновить персональные данные в кадровой системе',
    description: 'Изменилась фамилия после замужества. Прошу обновить данные в кадровой системе, перевыпустить пропуск и бейдж.',
    status: 'new',
    priority: 'medium',
    category: 'hr',
    assignee: null,
    author: 'Елена Козлова',
    createdAt: '2025-12-12',
    createdAtTime: '10:55',
    updatedAt: '2025-12-12T10:55:00',
    dueDate: '2025-12-19',
    comments: [],
    timeline: timeline('2025-12-12', '10:55', 'Елена Козлова', 'new', 'medium', null),
  }),
  buildRequest({
    id: 'req-012',
    number: 'WF-2025-0012',
    title: 'Проверить договор с поставщиком ПО',
    description: 'Необходимо провести правовую проверку договора с новым поставщиком программного обеспечения перед подписанием.',
    status: 'on_review',
    priority: 'high',
    category: 'legal',
    assignee: 'Игорь Соколов',
    author: 'Пётр Волков',
    createdAt: '2025-12-09',
    createdAtTime: '11:30',
    updatedAt: '2025-12-11T17:55:00',
    dueDate: '2025-12-14',
    comments: [
      comment('c12', 'Игорь Соколов', 'Запрошены дополнительные документы от поставщика.'),
    ],
    timeline: [
      ...timeline('2025-12-09', '11:30', 'Пётр Волков', 'on_review', 'high', 'Игорь Соколов'),
      {
        id: 't12-1',
        type: 'comment',
        label: 'Комментарий добавлен',
        description: 'Запрошены дополнительные документы от поставщика.',
        author: 'Игорь Соколов',
        createdAt: iso('2025-12-11', '17:55'),
      },
    ],
  }),
  buildRequest({
    id: 'req-013',
    number: 'WF-2025-0013',
    title: 'Запросить статистику по каналам продвижения',
    description: 'Для квартального отчёта нужна выгрузка статистики по рекламным каналам за последние три месяца в разрезе регионов.',
    status: 'in_progress',
    priority: 'medium',
    category: 'marketing',
    assignee: 'Алина Виноградова',
    author: 'Роман Титов',
    createdAt: '2025-12-06',
    createdAtTime: '14:00',
    updatedAt: '2025-12-10T12:10:00',
    dueDate: '2025-12-17',
    comments: [
      comment('c13', 'Алина Виноградова', 'Собираю данные из трёх систем, готово будет к пятнице.'),
    ],
    timeline: [
      ...timeline('2025-12-06', '14:00', 'Роман Титов', 'in_progress', 'medium', 'Алина Виноградова'),
      {
        id: 't13-1',
        type: 'status',
        label: 'Статус изменён',
        description: 'new → in_progress',
        author: 'Алина Виноградова',
        createdAt: iso('2025-12-10', '12:10'),
      },
    ],
  }),
  buildRequest({
    id: 'req-014',
    number: 'WF-2025-0014',
    title: 'Настроить рабочее место нового дизайнера',
    description: 'Новый дизайнер выходит 22 декабря. Нужно подготовить рабочее место: компьютер, монитор, ПО Adobe, доступы к Figma и Notion.',
    status: 'in_progress',
    priority: 'high',
    category: 'it',
    assignee: 'Дмитрий Орлов',
    author: 'Анна Смирнова',
    createdAt: '2025-12-11',
    createdAtTime: '09:20',
    updatedAt: '2025-12-12T11:30:00',
    dueDate: '2025-12-21',
    comments: [
      comment('c14', 'Дмитрий Орлов', 'Оборудование заказано, лицензии оформлены.'),
      comment('c15', 'Анна Смирнова', 'Отлично, ждём установки.'),
    ],
    timeline: [
      ...timeline('2025-12-11', '09:20', 'Анна Смирнова', 'in_progress', 'high', 'Дмитрий Орлов'),
      {
        id: 't14-1',
        type: 'comment',
        label: 'Комментарий добавлен',
        description: 'Оборудование заказано, лицензии оформлены.',
        author: 'Дмитрий Орлов',
        createdAt: iso('2025-12-12', '11:30'),
      },
    ],
  }),
]

export function getRequestById(id: string): RequestItem | undefined {
  return requests.find((r) => r.id === id || r.number === id)
}

export function getCurrentUser(): User {
  return currentUser
}