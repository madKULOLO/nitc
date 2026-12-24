// Attribution for original additions by madKULOLO only: see repository-root NOTICE.md (GPLv3 section 7(b)).
// Воркер планировщика области. Получает контур, снимок карты, запас ключей
// и параметры правил от интерфейса. Передаёт их в planArea и возвращает
// прогресс и итог, чтобы расчёт не блокировал карту.
import { planArea } from './area-planner.js';

self.onmessage = ({ data: { ring, data, stock, mode, anchor, rules, deep, baseline, allFirst } }) => {
  try {
    const plan = planArea(ring, data, {
      available: (portal) => stock.get(portal.id) ?? 0,
      mode,
      anchor,
      rules,
      deep,
      baseline,
      allFirst,
      ...(allFirst && baseline?.total >= 1000 && { deepBudget: 18000 }),
      progress: (value) => self.postMessage({ progress: value }),
    });
    self.postMessage(plan);
  } catch {
    self.postMessage(null);
  }
};
