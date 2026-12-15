import type { ApiCustomer } from '../types/api'

export const customers: ApiCustomer[] = [
  { id: 'c1', name: 'ООО «Ромашка»', email: 'info@romashka.ru', position: 'Менеджер закупок' },
  { id: 'c2', name: 'ИП Сидоров', email: null, position: null },
  { id: 'c3', name: 'АО «ТехноСфера»', email: 'sales@tehnosfera.ru', position: 'Директор по закупкам' },
  { id: 'c4', name: 'ООО «Вектор»', email: 'zakaz@vector.ru', position: null },
  { id: 'c5', name: 'Сергей Морозов', email: 's.morozov@example.ru', position: 'Частное лицо' },
  { id: 'c6', name: 'ПАО «СтройИнвест»', email: 'info@stroiinvest.ru', position: 'Начальник отдела снабжения' },
  { id: 'c7', name: 'ООО «Логистик-Трейд»', email: 'partner@logistictrade.ru', position: null },
  { id: 'c8', name: 'ООО «МедиаКом»', email: 'hello@mediacom.ru', position: 'PR-менеджер' },
  { id: 'c9', name: 'ЗАО «ЭнергоСбыт»', email: 'support@energosbyt.ru', position: null },
  { id: 'c10', name: 'ИП Кузнецова', email: null, position: 'Собственник' },
  { id: 'c11', name: 'ООО «АльфаГрупп»', email: 'office@alfagroup.ru', position: 'Менеджер проектов' },
  { id: 'c12', name: 'Кирилл Фёдоров', email: 'k.fedorov@example.ru', position: 'Частное лицо' },
  { id: 'c13', name: 'ООО «Интеграл»', email: 'info@integral.ru', position: null },
  { id: 'c14', name: 'ПАО «ТекстильПром»', email: 'tender@textilprom.ru', position: 'Руководитель тендерного отдела' },
]