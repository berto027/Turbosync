// =====================================================================
//  DAILY DASHBOARD  -  an iPad home-screen widget for the Scriptable app
//  Best in the extra-large widget; also works in large and medium.
//
//  ============================  SETTINGS  ============================
//  Change only the values on the right-hand side, then save.
// =====================================================================
const SETTINGS = {
  cityName: "Huntington Beach",   // Label shown under the weather
  latitude: 33.6595,              // Your city's latitude
  longitude: -117.9988,           // Your city's longitude
  useFahrenheit: true,            // true = °F,  false = °C
  maxEvents: 3,                   // Most calendar events to list (extra-large widget; 3 fits every iPad)
  maxReminders: 2,                // Most reminders to list (extra-large widget; 2 fits every iPad)
  accentColor: "#FFC24D",         // Main highlight color (gold). Try "#FF9A3C" orange, "#7FD1FF" blue
  showBibleVerse: true            // true = show the daily verse,  false = hide it
};
// =====================================================================
//  Nothing below this line needs to be changed.
// =====================================================================

const GOLD = new Color(SETTINGS.accentColor);
const ORANGE = new Color("#FF9A3C");
const CREAM = new Color("#FFF8EC");
const SOFT = new Color("#E8D9BE");
const RED = new Color("#FF7A6B");

const family = config.widgetFamily || "extraLarge";
const isXL = family === "extraLarge";
const isMed = family === "medium" || family === "small";

// ---------------------------------------------------------------- verses
const VERSES = [
  ["The LORD is my shepherd; I shall not want.", "Psalm 23:1"],
  ["This is the day which the LORD hath made.", "Psalm 118:24"],
  ["I can do all things through Christ which strengtheneth me.", "Philippians 4:13"],
  ["Trust in the LORD with all thine heart.", "Proverbs 3:5"],
  ["The LORD is my light and my salvation; whom shall I fear?", "Psalm 27:1"],
  ["Be strong and of a good courage; for the LORD thy God is with thee.", "Joshua 1:9"],
  ["Cast thy burden upon the LORD, and he shall sustain thee.", "Psalm 55:22"],
  ["The joy of the LORD is your strength.", "Nehemiah 8:10"],
  ["Come unto me, all ye that labour and are heavy laden.", "Matthew 11:28"],
  ["Peace I leave with you, my peace I give unto you.", "John 14:27"],
  ["God is our refuge and strength, a very present help in trouble.", "Psalm 46:1"],
  ["The LORD bless thee, and keep thee.", "Numbers 6:24"],
  ["Be still, and know that I am God.", "Psalm 46:10"],
  ["Fear thou not; for I am with thee: be not dismayed; for I am thy God.", "Isaiah 41:10"],
  ["Weeping may endure for a night, but joy cometh in the morning.", "Psalm 30:5"],
  ["Thy word is a lamp unto my feet, and a light unto my path.", "Psalm 119:105"],
  ["A merry heart doeth good like a medicine.", "Proverbs 17:22"],
  ["I will lift up mine eyes unto the hills, from whence cometh my help.", "Psalm 121:1"],
  ["My help cometh from the LORD, which made heaven and earth.", "Psalm 121:2"],
  ["They that wait upon the LORD shall renew their strength.", "Isaiah 40:31"],
  ["The LORD is my strength and my shield.", "Psalm 28:7"],
  ["O give thanks unto the LORD; for he is good.", "Psalm 107:1"],
  ["All things work together for good to them that love God.", "Romans 8:28"],
  ["God hath not given us the spirit of fear; but of power, and of love.", "2 Timothy 1:7"],
  ["The LORD shall preserve thy going out and thy coming in.", "Psalm 121:8"],
  ["They are new every morning: great is thy faithfulness.", "Lamentations 3:22-23"],
  ["Thou wilt keep him in perfect peace, whose mind is stayed on thee.", "Isaiah 26:3"],
  ["The eternal God is thy refuge, and underneath are the everlasting arms.", "Deuteronomy 33:27"],
  ["I will never leave thee, nor forsake thee.", "Hebrews 13:5"],
  ["Be of good cheer; I have overcome the world.", "John 16:33"],
  ["Surely goodness and mercy shall follow me all the days of my life.", "Psalm 23:6"],
  ["He maketh me to lie down in green pastures.", "Psalm 23:2"],
  ["O taste and see that the LORD is good.", "Psalm 34:8"],
  ["The LORD is nigh unto them that are of a broken heart.", "Psalm 34:18"],
  ["Delight thyself also in the LORD.", "Psalm 37:4"],
  ["Commit thy way unto the LORD; trust also in him.", "Psalm 37:5"],
  ["In every thing give thanks.", "1 Thessalonians 5:18"],
  ["Be careful for nothing; but in every thing by prayer.", "Philippians 4:6"],
  ["The peace of God, which passeth all understanding, shall keep your hearts.", "Philippians 4:7"],
  ["My God shall supply all your need.", "Philippians 4:19"],
  ["I know the thoughts that I think toward you, saith the LORD, thoughts of peace.", "Jeremiah 29:11"],
  ["The LORD thy God in the midst of thee is mighty.", "Zephaniah 3:17"],
  ["The LORD is good, a strong hold in the day of trouble.", "Nahum 1:7"],
  ["He giveth power to the faint.", "Isaiah 40:29"],
  ["Casting all your care upon him; for he careth for you.", "1 Peter 5:7"],
  ["The LORD is gracious, and full of compassion.", "Psalm 145:8"],
  ["Bless the LORD, O my soul, and forget not all his benefits.", "Psalm 103:2"],
  ["He healeth the broken in heart, and bindeth up their wounds.", "Psalm 147:3"],
  ["Let all your things be done with charity.", "1 Corinthians 16:14"],
  ["Be ye kind one to another, tenderhearted, forgiving one another.", "Ephesians 4:32"],
  ["Now abideth faith, hope, charity; but the greatest of these is charity.", "1 Corinthians 13:13"],
  ["The LORD will bless his people with peace.", "Psalm 29:11"],
  ["The LORD is my rock, and my fortress, and my deliverer.", "Psalm 18:2"],
  ["Rest in the LORD, and wait patiently for him.", "Psalm 37:7"],
  ["Why art thou cast down, O my soul?... hope thou in God.", "Psalm 42:11"],
  ["Create in me a clean heart, O God; and renew a right spirit within me.", "Psalm 51:10"],
  ["The LORD is good to all.", "Psalm 145:9"],
  ["The LORD is my portion, saith my soul; therefore will I hope in him.", "Lamentations 3:24"],
  ["Great is thy faithfulness.", "Lamentations 3:23"],
  ["The LORD is good unto them that wait for him.", "Lamentations 3:25"],
  ["The LORD God is a sun and shield.", "Psalm 84:11"],
  ["Every good gift and every perfect gift is from above.", "James 1:17"],
  ["The LORD is my strength and song, and is become my salvation.", "Psalm 118:14"],
  ["Under his wings shalt thou trust.", "Psalm 91:4"],
  ["Let not your heart be troubled: ye believe in God, believe also in me.", "John 14:1"],
  ["I have loved thee with an everlasting love.", "Jeremiah 31:3"],
  ["The LORD hath done great things for us; whereof we are glad.", "Psalm 126:3"],
  ["He hath made every thing beautiful in his time.", "Ecclesiastes 3:11"],
  ["The LORD make his face shine upon thee, and be gracious unto thee.", "Numbers 6:25"],
  ["Charity suffereth long, and is kind.", "1 Corinthians 13:4"],
  ["Behold, I will do a new thing; now it shall spring forth.", "Isaiah 43:19"],
  ["The God of all grace shall make you perfect, stablish, strengthen, settle you.", "1 Peter 5:10"]
];

function dayOfYear(d) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start - (d.getTimezoneOffset() - start.getTimezoneOffset()) * 60000) / 86400000);
}

function fmt(date, pattern) {
  const f = new DateFormatter();
  f.dateFormat = pattern;
  return f.string(date);
}

// ---------------------------------------------------------------- weather
function describeWeather(code, isDay) {
  if (code === 0) return [isDay ? "Clear" : "Clear Night", isDay ? "sun.max.fill" : "moon.stars.fill"];
  if (code === 1) return ["Mostly Clear", isDay ? "sun.max.fill" : "moon.stars.fill"];
  if (code === 2) return ["Partly Cloudy", isDay ? "cloud.sun.fill" : "cloud.moon.fill"];
  if (code === 3) return ["Cloudy", "cloud.fill"];
  if (code === 45 || code === 48) return ["Foggy", "cloud.fog.fill"];
  if (code >= 51 && code <= 57) return ["Drizzle", "cloud.drizzle.fill"];
  if (code >= 61 && code <= 67) return ["Rain", "cloud.rain.fill"];
  if (code >= 71 && code <= 77) return ["Snow", "cloud.snow.fill"];
  if (code >= 80 && code <= 82) return ["Showers", "cloud.heavyrain.fill"];
  if (code === 85 || code === 86) return ["Snow Showers", "cloud.snow.fill"];
  if (code >= 95) return ["Thunderstorm", "cloud.bolt.rain.fill"];
  return ["Weather", "cloud.fill"];
}

async function getWeather() {
  const unit = SETTINGS.useFahrenheit ? "fahrenheit" : "celsius";
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + SETTINGS.latitude +
    "&longitude=" + SETTINGS.longitude +
    "&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min" +
    "&temperature_unit=" + unit + "&timezone=auto&forecast_days=1";
  const req = new Request(url);
  req.timeoutInterval = 15;
  const j = await req.loadJSON();
  const [cond, symbol] = describeWeather(j.current.weather_code, j.current.is_day === 1);
  return {
    temp: Math.round(j.current.temperature_2m),
    high: Math.round(j.daily.temperature_2m_max[0]),
    low: Math.round(j.daily.temperature_2m_min[0]),
    cond, symbol
  };
}

// ---------------------------------------------------------------- calendar
async function getEvents() {
  const now = new Date();
  let evs = await CalendarEvent.today();
  const upcoming = evs.filter(e => e.isAllDay || e.endDate > now);
  if (upcoming.length > 0) evs = upcoming; // show what's left today; if all are done, show the whole day
  evs.sort((a, b) => (b.isAllDay - a.isAllDay) || (a.startDate - b.startDate));
  return evs.map(e => ({
    time: e.isAllDay ? "All day" : fmt(e.startDate, "h:mm a"),
    title: e.title || "(No title)"
  }));
}

// ---------------------------------------------------------------- reminders
async function getReminders() {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  let list;
  try {
    list = await Reminder.allIncomplete();
  } catch (e) {
    list = await Reminder.allDueToday();
  }
  list = list.filter(r => !r.isCompleted && r.dueDate && r.dueDate <= end);
  list.sort((a, b) => a.dueDate - b.dueDate);
  return list.map(r => ({ title: r.title || "(No title)", overdue: r.dueDate < start }));
}

// ---------------------------------------------------------------- drawing helpers
function addText(parent, str, size, color, bold, maxLines) {
  const t = parent.addText(str);
  t.font = bold ? Font.boldSystemFont(size) : Font.systemFont(size);
  t.textColor = color;
  t.lineLimit = maxLines || 1;
  t.minimumScaleFactor = 0.6;
  return t;
}

function addSymbol(parent, name, size, color) {
  try {
    const s = SFSymbol.named(name);
    if (!s) return;
    const img = parent.addImage(s.image);
    img.imageSize = new Size(size, size);
    img.tintColor = color;
  } catch (e) {}
}

function sectionTitle(parent, symbol, title, size) {
  const row = parent.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  addSymbol(row, symbol, size, GOLD);
  row.addSpacer(8);
  addText(row, title, size, GOLD, true);
}

function drawDate(col, now) {
  addText(col, fmt(now, "EEEE"), isMed ? 28 : 34, GOLD, true);
  addText(col, fmt(now, "MMMM d, yyyy"), isMed ? 18 : 23, CREAM, true);
}

function drawWeather(col, w, err) {
  col.addSpacer(isMed ? 6 : 8);
  if (!w) {
    addText(col, "Weather unavailable", 20, SOFT, true);
    return;
  }
  const row = col.addStack();
  row.layoutHorizontally();
  row.centerAlignContent();
  addSymbol(row, w.symbol, isMed ? 32 : 42, GOLD);
  row.addSpacer(10);
  addText(row, w.temp + "°", isMed ? 38 : 52, CREAM, true);
  col.addSpacer(2);
  addText(col, w.cond, isMed ? 19 : 24, ORANGE, true);
  addText(col, "High " + w.high + "°   Low " + w.low + "°", isMed ? 17 : 21, SOFT, true);
  addText(col, SETTINGS.cityName, isMed ? 13 : 16, SOFT, false);
}

function drawEvents(col, events, max) {
  sectionTitle(col, "calendar", "Today's Calendar", isMed ? 17 : 22);
  col.addSpacer(6);
  if (!events) {
    addText(col, "Calendar unavailable", 20, SOFT, false);
  } else if (events.length === 0) {
    addText(col, "Nothing on the calendar", isMed ? 18 : 22, SOFT, false);
  } else {
    events.slice(0, max).forEach(e => {
      const row = col.addStack();
      row.layoutHorizontally();
      row.centerAlignContent();
      // Fixed-width time column keeps the titles lined up
      const tc = row.addStack();
      tc.size = new Size(isMed ? 78 : 104, 0);
      addText(tc, e.time, isMed ? 16 : 20, ORANGE, true);
      addText(row, e.title, isMed ? 17 : 21, CREAM, true);
      col.addSpacer(isXL ? 3 : 3);
    });
  }
}

function drawReminders(col, rems, max) {
  sectionTitle(col, "checklist", "Reminders", isMed ? 17 : 22);
  col.addSpacer(6);
  if (!rems) {
    addText(col, "Reminders unavailable", 20, SOFT, false);
  } else if (rems.length === 0) {
    addText(col, "No reminders due", isMed ? 18 : 22, SOFT, false);
  } else {
    rems.slice(0, max).forEach(r => {
      const row = col.addStack();
      row.layoutHorizontally();
      row.centerAlignContent();
      addSymbol(row, r.overdue ? "exclamationmark.circle.fill" : "circle", isMed ? 14 : 18, r.overdue ? RED : GOLD);
      row.addSpacer(8);
      addText(row, r.title + (r.overdue ? "  (overdue)" : ""), isMed ? 17 : 21, r.overdue ? RED : CREAM, true);
      col.addSpacer(isXL ? 3 : 3);
    });
  }
}

function drawVerse(parent, verse, size, lines) {
  const box = parent.addStack();
  box.layoutVertically();
  box.backgroundColor = new Color("#2A2118");
  box.cornerRadius = 14;
  box.setPadding(6, 14, 6, 14);
  const t = addText(box, "\u201C" + verse[0] + "\u201D", size, CREAM, true, lines);
  box.addSpacer(3);
  addText(box, "— " + verse[1] + "  (KJV)", Math.max(15, size - 5), GOLD, true);
}

// ---------------------------------------------------------------- main
async function createWidget() {
  const w = new ListWidget();
  const bg = new LinearGradient();
  bg.colors = [new Color("#1B1510"), new Color("#0E0B08")];
  bg.locations = [0, 1];
  w.backgroundGradient = bg;
  w.setPadding(isMed ? 12 : 10, isMed ? 14 : 18, isMed ? 12 : 8, isMed ? 18 : 18);
  w.refreshAfterDate = new Date(Date.now() + 30 * 60 * 1000);

  const now = new Date();
  let weather = null, events = null, rems = null;
  try { weather = await getWeather(); } catch (e) { console.error("weather: " + e); }
  try { events = await getEvents(); } catch (e) { console.error("calendar: " + e); }
  try { rems = await getReminders(); } catch (e) { console.error("reminders: " + e); }
  const verse = VERSES[dayOfYear(now) % VERSES.length];

  try {
    if (isXL) {
      // Two columns on top (date + weather | calendar above reminders), verse across the bottom.
      // Defaults are sized to fit even the smallest iPad's extra-large widget.
      const top = w.addStack();
      top.layoutHorizontally();
      top.topAlignContent();

      const left = top.addStack();
      left.layoutVertically();
      left.size = new Size(240, 0);
      drawDate(left, now);
      drawWeather(left, weather);

      top.addSpacer(20);

      const right = top.addStack();
      right.layoutVertically();
      drawEvents(right, events, SETTINGS.maxEvents);
      right.addSpacer(6);
      drawReminders(right, rems, SETTINGS.maxReminders);

      w.addSpacer();
      if (SETTINGS.showBibleVerse) drawVerse(w, verse, 20, 2);
    } else if (isMed) {
      const row = w.addStack();
      row.layoutHorizontally();
      row.topAlignContent();
      const left = row.addStack();
      left.layoutVertically();
      drawDate(left, now);
      drawWeather(left, weather);
      row.addSpacer(18);
      const right = row.addStack();
      right.layoutVertically();
      drawEvents(right, events, 2);
      right.addSpacer(8);
      drawReminders(right, rems, 1);
      w.addSpacer();
      if (SETTINGS.showBibleVerse) drawVerse(w, verse, 15, 1);
    } else {
      // large
      drawDate(w, now);
      const row = w.addStack();
      row.layoutHorizontally();
      const l = row.addStack();
      l.layoutVertically();
      drawWeather(l, weather);
      w.addSpacer(12);
      drawEvents(w, events, 3);
      w.addSpacer(8);
      drawReminders(w, rems, 2);
      w.addSpacer();
      if (SETTINGS.showBibleVerse) drawVerse(w, verse, 19, 2);
    }
  } catch (e) {
    console.error("layout: " + e);
    addText(w, fmt(now, "EEEE, MMMM d"), 30, GOLD, true);
  }
  return w;
}

const widget = await createWidget();
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  try {
    await widget.presentExtraLarge();
  } catch (e) {
    await widget.presentLarge();
  }
}
Script.complete();
