/* Swaps the main logo for a holiday one, by the visitor's date.
   Preview any logo with ?logo=halloween, or any day with ?date=2027-03-17 */
(function () {
  // Set to true to switch logos by date. While false, only the previews below work.
  var AUTO = false;

  // Dates that move with Star Citizen's calendar. Add a line per event, e.g.
  // { logo: 'alien-week', from: '2027-06-04', to: '2027-06-14' },
  var EVENTS = [];

  var ALT = {
    'christmas': 'Fleet 919, Christmas edition',
    'new-year': 'Fleet 919, New Year edition',
    'st-patrick': "Fleet 919, St. Patrick's Day edition",
    'mothers-day': "Fleet 919, Mother's Day edition",
    'fathers-day': "Fleet 919, Father's Day edition",
    'halloween': 'Fleet 919, Halloween edition',
    'thanksgiving': 'Fleet 919, Thanksgiving edition',
    'alien-week': 'Fleet 919, Alien Week edition',
    'aegis': 'Fleet 919, Aegis edition',
    'anvil': 'Fleet 919, Anvil edition',
    'argo': 'Fleet 919, Argo edition',
    'crusader': 'Fleet 919, Crusader edition',
    'drake': 'Fleet 919, Drake edition',
    'misc': 'Fleet 919, MISC edition',
    'rsi': 'Fleet 919, RSI edition'
  };

  // Day of the month of the nth given weekday (0 = Sunday)
  function nth(year, month, weekday, n) {
    var first = new Date(year, month - 1, 1).getDay();
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }

  function pick(d) {
    var y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    var pad = function (v) { return (v < 10 ? '0' : '') + v; };
    var iso = y + '-' + pad(m) + '-' + pad(day);
    for (var i = 0; i < EVENTS.length; i++) {
      if (iso >= EVENTS[i].from && iso <= EVENTS[i].to) return EVENTS[i].logo;
    }
    // Within this many days before / after the holiday
    var near = function (date, before, after) { return day >= date - before && day <= date + after; };

    if ((m === 12 && day >= 29) || (m === 1 && day <= 4)) return 'new-year';
    if (m === 12) return 'christmas';
    if (m === 3 && near(17, 3, 0)) return 'st-patrick';
    if (m === 5 && near(nth(y, 5, 0, 2), 6, 0)) return 'mothers-day';
    if (m === 6 && near(nth(y, 6, 0, 3), 6, 0)) return 'fathers-day';
    if (m === 10 && day >= 15) return 'halloween';
    if (m === 11 && near(nth(y, 11, 4, 4), 3, 3)) return 'thanksgiving';
    return null;
  }

  var q = new URLSearchParams(location.search);
  var asked = /^(\d{4})-(\d\d)-(\d\d)$/.exec(q.get('date') || '');
  var name = q.get('logo');
  if (!Object.prototype.hasOwnProperty.call(ALT, name)) {
    if (asked) name = pick(new Date(+asked[1], asked[2] - 1, +asked[3]));
    else name = AUTO ? pick(new Date()) : null;
  }
  if (!name) return;

  var img = document.getElementById('logo');
  img.className += ' landing__logo--coin';
  img.alt = ALT[name];
  img.width = img.height = 400;
  img.src = 'assets/images/logos/' + name + '.webp';
})();
