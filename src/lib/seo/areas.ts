/**
 * Sikkim's six districts — the area Waglogy serves from its Gangtok office.
 * Single source for the visible "areas we serve" section, JSON-LD and llms.txt.
 */
export const SIKKIM_DISTRICTS = [
  { name: "Gangtok", places: ["Gangtok", "Tadong", "Ranipool"] },
  { name: "Mangan", places: ["Mangan", "Lachung", "Lachen", "Dzongu"] },
  { name: "Namchi", places: ["Namchi", "Ravangla", "Jorethang"] },
  { name: "Gyalshing", places: ["Gyalshing", "Pelling", "Yuksom"] },
  { name: "Pakyong", places: ["Pakyong", "Rangpo", "Rhenock", "Rongli"] },
  { name: "Soreng", places: ["Soreng", "Daramdin"] },
] as const;
