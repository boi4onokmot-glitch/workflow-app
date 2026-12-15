import type { ApiUser } from '../types/api'

export const users: ApiUser[] = [
  { id: 'u1', name: 'Анна Смирнова', role: 'Руководитель отдела', email: 'a.smirnova@company.ru', department: 'Операционный отдел', avatarInitials: 'АС' },
  { id: 'u2', name: 'Пётр Волков', role: 'Менеджер по продажам', email: 'p.volkov@company.ru', department: 'Отдел продаж', avatarInitials: 'ПВ' },
  { id: 'u3', name: 'Мария Иванова', role: 'Системный аналитик', email: 'm.ivanova@company.ru', department: 'IT-отдел', avatarInitials: 'МИ' },
  { id: 'u4', name: 'Ольга Ковалёва', role: 'Бухгалтер', email: 'o.kovaleva@company.ru', department: 'Финансовый отдел', avatarInitials: 'ОК' },
  { id: 'u5', name: 'Дмитрий Орлов', role: 'Инженер техподдержки', email: 'd.orlov@company.ru', department: 'IT-отдел', avatarInitials: 'ДО' },
  { id: 'u6', name: 'Игорь Соколов', role: 'Юрист', email: 'i.sokolov@company.ru', department: 'Юридический отдел', avatarInitials: 'ИС' },
  { id: 'u7', name: 'Наталья Ефимова', role: 'HR-менеджер', email: 'n.efimova@company.ru', department: 'Отдел кадров', avatarInitials: 'НЕ' },
  { id: 'u8', name: 'Алина Виноградова', role: 'Маркетолог', email: 'a.vinogradova@company.ru', department: 'Маркетинг', avatarInitials: 'АВ' },
  { id: 'u9', name: 'Илья Крылов', role: 'Администратор ИТ', email: 'i.krylov@company.ru', department: 'IT-отдел', avatarInitials: 'ИК' },
]