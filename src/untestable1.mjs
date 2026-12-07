const millisPerDay = 24 * 60 * 60 * 1000;

const DECEMBER = 11;


function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function nextChristmasOnOrAfter(day) {
  const thisYears = new Date(day.getFullYear(), DECEMBER, 25);
  return day > thisYears
    ? new Date(day.getFullYear() + 1, DECEMBER, 25)
    : thisYears;
}

export function daysUntilChristmas(now = new Date()) {
  const today = startOfDay(now);
  const christmas = nextChristmasOnOrAfter(today);
  return Math.round((christmas - today) / millisPerDay);
}


/*   old version before refactor  ---- 
  export function daysUntilChristmas() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const christmasDay = new Date(now.getFullYear(), 12 - 1, 25);
  if (today.getTime() > christmasDay.getTime()) {
    christmasDay.setFullYear(new Date().getFullYear() + 1);
  }
  const diffMillis = christmasDay.getTime() - today.getTime();
  return Math.floor(diffMillis / millisPerDay);
}
*/