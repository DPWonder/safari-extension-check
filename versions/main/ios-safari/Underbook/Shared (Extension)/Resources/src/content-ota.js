(function () {
  if (window.__underbookInjected) return;
  window.__underbookInjected = true;
  let FORCE = false;
  try { FORCE = !!window.__underbookForce; } catch { }
  const UB_DEBUG = false;
  const ulog = (...a) => { if (UB_DEBUG) { try { console.log(...a); } catch {} } };
  const UB_EVENTS_NO_ID = true;
  const UB_USAGE_NOTICE = false;
  const CARD_EN = {
    termsFree: "Free cancellation",
    termsNoFree: "Free cancellation not listed",
    termsCancelUnknown: "Cancellation terms not listed",
    termsRoom: "Room: $1",
    termsNoRoom: "Room not named",
    termsAdults: "$1 adults",
    termsAdult: "1 adult",
    cardLocale: "en",
    perNight: "$1/night",
    approx: "~$1",
    basisAllIn: "all-in",
    listAllIn: "with taxes and fees",
    basisListed: "listed rate",
    basisEst: "with estimated taxes",
    basisPre: "before taxes",
    rowPrice: "$1 $2",
    na: "n/a",
    quoteRoom: "'$1'",
    dateRange: "$1 to $2",
    sentence: "$1.",
    nNights_one: "$1 night",
    nNights_other: "$1 nights",
    nAdults_one: "$1 adult",
    nAdults_other: "$1 adults",
    receipt_one: "Checked $1 booking site.",
    receipt_other: "Checked $1 booking sites.",
    shareChecked_one: "Underbook checked $1 booking site.",
    shareChecked_other: "Underbook checked $1 booking sites.",
    introFirstRun: "Underbook is on. When you open a hotel page with your dates, it checks the other booking sites by itself.",
    btnSmall: "Make the card small",
    btnWhole: "Show the whole card",
    btnClose: "Close",
    checking: "Checking other sites\u2026",
    stillChecking: "Still checking other sites\u2026",
    stillCheckingNote: "Some stays take longer to check. This card updates when the answer arrives.",
    noAnswer: "Could not get prices right now.",
    tryAgain: "Try again",
    emptyNotFound: "We couldn't find this property on Google Hotels, where our prices come from.",
    emptyParty: "No booking site we compare shows a price for these dates, for $1 or per room for 2.",
    emptyZero: "Google Hotels, where our prices come from, shows no prices for this hotel on these dates right now.",
    emptyFar: "Google Hotels, where our prices come from, lists prices about 330 days ahead. For this stay they should start around $1.",
    emptyGeneric: "We checked the booking sites we compare but couldn't confirm prices for this hotel right now.",
    npWatchLead: "We'll check the booking sites we compare once a day and email you when one lists a price for this stay.",
    streakNotFound: "We couldn't find this one on Google Hotels, where our prices come from.",
    streakParty: "Still no price here for $1 or per room for 2.",
    streakGeneric: "Still no price here. We keep checking each hotel page.",
    watchRateAppears: "Email me when a site lists a price",
    npSearchLead: "Search for it on another site ($1, $2):",
    noneLinkLabel: "Search $1 for $2 (opens in a new tab)",
    noneStay: "$1, $2, $3",
    npSearchNote: "We have no price from these sites and earn nothing from these links.",
    stayLine: "$1 \u00b7 $2 ($3) \u00b7 $4",
    stayLineNoNights: "$1 \u00b7 $2 \u00b7 $3",
    stayLineNoAdults: "$1 \u00b7 $2 ($3)",
    watchIfPriceDrops: "Email me if the price drops",
    watchIfDrops: "Email me if it drops",
    watchSet: "Set my price-drop alert",
    emailLabel: "Your email for the price-drop alert",
    watchPrivacy: "Emails about this stay only, and at most one drop alert. No account. Unsubscribe in one click.",
    npWatchPrivacy: "Emails about this stay only. No account. Unsubscribe in one click.",
    emailsEnglish: "Emails are in English.",
    watchAlready: "Already watching this stay. Your earlier confirmation still applies.",
    watchSpamNew: "A confirmation is on its way from alerts@underbook.co. If it is not in your inbox in a few minutes, look in your spam or junk folder and mark it as not spam, so the price alert reaches you too.",
    watchSpamAlready: "Your earlier confirmation came from alerts@underbook.co. If you cannot find it, look in your spam or junk folder and mark it as not spam, so the price alert reaches you too.",
    settingUp: "Setting up your watch\u2026",
    watchFailed: "Couldn't set the watch. Try again.",
    errEmail: "Enter a valid email.",
    priceWatchOn: "Price watch on",
    watchOn: "Watch on",
    onetapWatching: "Price watch on. We'll email you if the going rate is 5%+ lower on two daily checks.",
    onetapPending: "Watch on. We'll email you when a price appears, then if it is 5%+ lower on two daily checks.",
    changeEmail: "not you? change email",
    watchingAt: "Watching at $1 (the going rate for these dates, $2). We'll email $3 if it is at least 5% lower on two daily checks in a row.",
    watchingPending: "Watching. We check once a day and will email $1 when a price appears for these dates, and after that if the going rate is at least 5% lower on two daily checks in a row.",
    bookedCheck: "I already booked this stay",
    bookedHelp: "We check once a day until your free cancellation ends. If a listed rate is at least 5% lower on two daily checks in a row, we'll email you so you can rebook. Check the room before you rebook.",
    bookedPaidLabel: "Price you paid per night, all-in ($1)",
    bookedCancelLabel: "Free cancellation until",
    optional: "(optional)",
    watchMyBooking: "Watch my booking",
    bookingWatchOn: "Booking watch on",
    errPaid: "Enter the price you paid per night.",
    errDate: "Enter a full date, or leave it empty.",
    bookedEnded: "Free cancellation has already ended, so there is nothing to rebook.",
    bookedAfterCi: "The free-cancellation date must be on or before check-in.",
    bookedDone: "Watching your booking. We'll email you if a lower rate shows up before $1.",
    bookedDoneCheckin: "Watching your booking. We'll email you if a lower rate shows up before check-in.",
    werrDates: "Enter the dates of your stay.",
    werrPaid: "Enter the price you paid per night, with taxes and fees.",
    werrCurrency: "We cannot check prices in that currency yet.",
    werrCancelDate: "Enter the free-cancellation date as a date.",
    werrStarted: "Your stay has already started, so there is nothing to rebook.",
    werrPast: "Check-in has passed. Pick a stay from today on.",
    headLower: "$1 lower on $2, $3",
    headLowerStay: "$1 lower on $2",
    headLowerNoAmt: "A lower rate is listed on $1, $2",
    headLowerStayNoAmt: "A lower rate is listed on $1",
    stRoomNotConfirmed: "room not confirmed",
    listStateMay: "may be for a different room",
    stDifferentRoom: "different room",
    stSameRoomName: "same room name",
    stSameRoomNameAs: "same room name as on $1",
    goingRate: "Going rate",
    openGrab: "Open on $1 to grab it",
    openCheckRoom: "Open on $1 to check the room",
    openOn: "Open on $1",
    preEst: "$1 lists $2 and reports no taxes; $3 adds the taxes the other sites report. Compare the total at checkout.",
    prePos: "Before taxes, $1 lists $2.",
    preStay: "$1 before taxes: about $2, $3 for $4. Sites split taxes & fees differently, so compare the total at checkout.",
    preNight: "$1 before taxes: about $2. Sites split taxes & fees differently, so compare the total at checkout.",
    preOwn: "$1's figure is the lowest rate it lists for these dates, about $2 for $3 before taxes. This page may show a higher rate first (with breakfast, for example).",
    allInUnavailable: "All-in totals unavailable for this stay.",
    allInUnavailableLine: "All-in totals unavailable for this stay. Compare checkout totals before booking.",
    roomNameMatches: "Room name matches: $1",
    namedRoomMatched: "Named room matched",
    roomLinePrice: "$1's price is for: $2.",
    roomLineGoing: "The going rate is for: $1.",
    diffRoomPossible: "Different room type possible, check before booking",
    listAnyRoom: "May be for a different room",
    listAnyRoomNonref: "May be for a different room, or nonrefundable",
    listRoomOther: "may differ from the room on this page",
    listNonref: "May be nonrefundable",
    listLowest: "Lowest price",
    listBaseLow: "Its lowest rate for these dates",
    evSame: "Same room name: $1 $2 and $3 $4.",
    onSite: "on $1",
    here: "here",
    evNotMatchedPage: "Not matched to a room on $1, so check the room before you book.",
    evNotCompared: "Not compared with the room on $1.",
    evSiteRoomNotCompared: "$1's room was not compared, so check it before you book.",
    evPageRoomNotCompared: "This page's room was not compared, so check it before you book.",
    evNoRoom: "$1 doesn't name the room. Check it before you book.",
    evNoGoing: "$1 lists $2; no site at the going rate names its room.",
    evGoing: "$1 lists $2; the going rate is for $3.",
    relDifferent: "Different room.",
    relSimilar: "Similar, but not proof.",
    relUnclear: "Not clear it is the same room.",
    lowestLine: "Lowest: $1 $2 on $3 ($4).",
    roomNotConfirmedQ: "room not confirmed: $1",
    noRoomNamed: "no room named",
    flexNote: "Free cancellation listed on $1: you can book, check the room on your confirmation, and cancel before the deadline if it is not the one you want.",
    flexSay: "Free cancellation listed on $1.",
    memberOwn: "$1 lists $2 $3 for members who sign in. The $4 above is its price without signing in.",
    memberOther: "Members-only prices are not counted: $1 lists $2 $3 for members who sign in, $4 without.",
    ownRow: "The hotel's own site",
    ownIs: "$1 is the hotel's own site.",
    ownNone: "Google lists no price from the hotel's own site for these dates. The hotel may still have one.",
    trustSignIn: "This site may ask you to sign in to see this price.",
    trustLegit: "Is $1 legit?",
    notePricedFor: "Rates are per room for $1. No site published a rate for $2 in one room, so book per room.",
    noteClamped: "Rates are for 6 adults per room, the most a search can price. Your party is $1, so book per room.",
    notePos: "These are the prices the sites list for a visitor in $1, shown in $2. A site may show you a different price.",
    noteCur: "This page prices in $1, which Underbook cannot check yet, so these prices are in $2.",
    feesListed: "Listed rate. Resort/property fees may not be included, verify at checkout.",
    allInDef: "All-in = taxes and fees as each site reports them; a resort or destination fee may be extra.",
    listAllInDef: "Taxes and fees are as each site reports them; a resort or destination fee may be extra.",
    feeResort: "resort fee",
    feeDestination: "destination fee",
    feeProperty: "property fee",
    feeIn: "$1's price includes the $2 $3 this page shows.",
    feeInStay: "$1's price includes the $3 of $2 for the stay, as this page shows.",
    feeOther: "$1's figure may leave this fee out; if so, the hotel charges it at the property.",
    feeOtherFlip: "$1's figure may leave this fee out; if so, the hotel charges it at the property and $1 may not be lower.",
    feeFine: "The fine print on this page lists a fee its room prices do not show: $1. The prices above may leave it out.",
    allFiguresIn: "All figures in $1.",
    affil: "These are each site's own links; Underbook earns nothing from them, and it never changes which prices it shows.",
    youBook: "You book on the site you choose.",
    checkRoomCancel: "Check the room & cancellation before booking.",
    shareRow: "$1: $2.",
    hostLowest: "$1 already lists the lowest price we found: $2 $3.",
    hostLowestSay: "$1 lists the lowest price Underbook found: $2 $3.",
    parityRoomed: "No site that names a room lists below $1.",
    parityNoRooms: "No site lists below $1, though none showed room details.",
    parityCheckedSite: "No site we checked lists it 5% or more below $1 right now.",
    parityForYouSite: "No site priced for you lists it 5% or more below $1 right now.",
    parityCheckedGoing: "No site we checked lists it 5% or more below the going rate right now.",
    parityForYouGoing: "No site priced for you lists it 5% or more below the going rate right now.",
    openAt: "Open $1: $2 $3",
    parityLow: "Lowest we found: $1, $2, vs $3 $4.",
    floorEst: "$1 is the price listed, with no taxes reported. About $2 with estimated taxes.",
    floorPre: "$1 is before taxes.",
    floorListed: "Listed with taxes: about $1.",
    floorAllIn: "About $1 all-in.",
    aboutPrice: "About $1 $2.",
    hostAboveNote: "$1 lists your dates $2% lower than $3's lowest listed rate.",
    hostAboveSay: "$1 lists these dates $2% lower than $3's lowest listed rate.",
    theirRoom: "Their price is for: $1.",
    theirNoRoom: "They do not say which room this price is for, so check the room before booking.",
    fcListed: "Free cancellation is listed.",
    watchLead: "Get an email if this stay gets cheaper",
    watchBack: "Back for this stay? We can check it every day for you.",
    watchRule: "We check the going rate once a day and email you if it is at least 5% lower on two daily checks in a row.",
    bookingTip: "Booking now? Pick a free-cancellation rate so you can rebook if it drops.",
    notReady: "Not ready to book?",
    seenNote: "Last checked $1: going rate $2 $3. Now $4, $5.",
    moveSame: "about the same",
    moveDown: "down $1",
    moveUp: "up $1",
    shareBtn: "Share this check",
    shareLinkLabel: "Link to this check",
    shareCopied: "Copied a link to this check, with what it found.",
    shareCopyHand: "Copy this link to share the check.",
    shareIntro: "Hotel price check on $1: $2, $3 ($4).",
    sharePerRoom: "Rates are per room for $1.",
    shareClamped: "Rates are for 6 adults per room.",
    shareFees: "Resort/property fees may not be included.",
    shareAgain: "The link runs the check again with today's prices.",
    tbResult: "Underbook: $1 Click to see the card.",
    tbSite: "Underbook works on $1. Open a hotel with your dates and it checks the other booking sites by itself. Click to check this page.",
    tbChecking: "Underbook is checking the other booking sites for this stay.",
    dropLabel: "Mark the toolbar if this stay's price drops",
    dropOn: "On. Underbook will check this stay once a day for up to 14 days, sending what this check sent, and mark its icon if the going rate falls 5% or more.",
    dropOff: "Off. Underbook will not check your stays again by itself.",
    dropPin: "Pin Underbook from the puzzle-piece (Extensions) menu to see the mark.",
    dropOpened: "Underbook marked its icon for this stay because its going rate fell 5% or more since you checked it.",
    dropStop: "Stop these marks",
    dropDone: "Done. Underbook will not look at the stays you checked again by itself, or mark its icon.",
    reviewAskText: "A rating on $1, good or bad, helps other travelers find Underbook.",
    rateAskWin: "You opened the lower price Underbook found. A rating on $1, good or bad, helps other travelers find it.",
    reviewAskLink: "Rate Underbook",
    storeCws: "the Chrome Web Store",
    storeEdge: "Edge Add-ons",
    storeAmo: "Firefox Add-ons",
    storeOpera: "Opera add-ons",
    notNow: "Not now",
    tipList: "Underbook is on. It checks one hotel at a time, on the hotel's own page. Open a hotel from this list and it will show you whether another booking site is cheaper for your dates.",
    tipSite: "Underbook works on $1. Open a hotel with your dates and it will show you whether another booking site is cheaper for that stay.",
    tipCap: "Underbook shows a tip like this at most once every $1 days on $2.",
    tipPin: "Pin Underbook from the puzzle-piece (Extensions) menu and its icon will say ON on sites where it works.",
    tipOk: "Got it",
    tipOff: "Don't show tips again",
    cfRegion: "Underbook: watch this booking",
    cfHead: "Watch this booking for a lower rate?",
    cfRule: "Underbook can check this stay once a day until your free cancellation ends. If a listed rate is at least 5% lower on two daily checks in a row, we email you once so you can rebook.",
    cfRemind7: "We also remind you a week before and the day before your free cancellation ends.",
    cfRemind1: "We also remind you the day before your free cancellation ends.",
    cfHelpTotal: "From the $1 total on this page, for $2. Change it if that total leaves out taxes or fees.",
    cfHelpNightly: "From this page. Change it if it leaves out taxes or fees.",
    cfHelpNone: "Enter what you paid per night, with taxes and fees.",
    cfCancelHelp: "From this page. Check the exact time on your confirmation.",
    adultsLabel: "Adults",
    cfEmailLabel: "Your email for this booking's alerts",
    cfGo: "Watch this booking",
    noThanks: "No thanks",
    cfFine: "Nothing from this page is sent until you press the button. Underbook does not read your booking number, name or payment details. Emails about this booking only. Unsubscribe in one click.",
    errAdults: "Enter the number of adults.",
    cfAlready: "Already watching this booking. Your earlier confirmation still applies.",
    cfDone7: "Watching your booking. We'll email you if a lower rate shows up before $1, and remind you a week before and the day before your free cancellation ends.",
    cfDone1: "Watching your booking. We'll email you if a lower rate shows up before $1, and remind you the day before your free cancellation ends.",
    confirmNone: "Underbook couldn't read this booking's hotel, dates and free-cancellation date on this page, so it has nothing to watch here.",
    noDates: "Pick your check-in and check-out dates on the hotel page. Underbook will then check the other booking sites automatically.",
    ndWhy: "The dates of the last stay you checked with Underbook.",
    ndLead: "Or check this hotel for your dates here:",
    ndIn: "Check-in",
    ndOut: "Check-out",
    ndGo: "Check prices",
    ndErrName: "Underbook could not read this hotel's name here. Pick your dates on the hotel page instead.",
    ndErrDates: "Pick a check-in and a check-out date.",
    ndErrPast: "Pick a check-in date from today on.",
    ndErrOrder: "Pick a check-out date after the check-in date.",
    ndErrLong: "Underbook checks stays of up to $1 nights.",
    ndAuto: "Dates from your last check of this hotel: $1, $2.",
    ndAutoLast: "Dates from your last check: $1, $2.",
    ndChange: "Change dates",
    noHotelSite: "We couldn't find a hotel on this page. Underbook works on $1 hotel pages: open a hotel with your dates and it checks the other booking sites by itself.",
    noHotelClick: "We couldn't find a hotel on this page. Open a hotel's booking page and click Underbook again.",
    noHotelChoose: "We couldn't find a hotel on this page. Open a hotel's booking page and choose Underbook again.",
    noHotelAndroid: "We couldn't find a hotel on this page. Open a hotel's booking page and choose Underbook again in Firefox's Extensions menu.",
    noStayClick: "Underbook needs a hotel and your check-in and check-out dates, and found no dates on this page. On a hotel's booking page, pick your dates, then click Underbook again.",
    noStayChoose: "Underbook needs a hotel and your check-in and check-out dates, and found no dates on this page. On a hotel's booking page, pick your dates, then choose Underbook again.",
    noStayAndroid: "Underbook needs a hotel and your check-in and check-out dates, and found no dates on this page. On a hotel's booking page, pick your dates, then choose Underbook again in Firefox's Extensions menu.",
    tbxHead: "Where are you staying next?",
    tbxWhat: "Search it here, then open a hotel from the results and Underbook checks its price.",
    tbxPlace: "City or hotel",
    tbxPlaceHint: "e.g. Lisbon, or a hotel's name",
    tbxBooking: "Search Booking.com",
    tbxExpedia: "Or Expedia",
    tbxNote: "Opens in a new tab, for two adults (change it there). Nothing is booked.",
    tbxErrPlace: "Type a city or a hotel.",
    usageNote: "Underbook sends anonymous usage statistics (never hotels, dates or pages) so we can fix what doesn't work.",
    usageOn: "Anonymous usage statistics are on.",
    usageOff: "Anonymous usage statistics are off.",
    usageTurnOff: "Turn off",
    usageTurnOn: "Turn on",
    menuMore: "Underbook menu",
    menuSiteOff: "Don't show on $1",
    menuSettings: "Settings",
    undo: "Undo",
    gatePaused: "Underbook is paused. It checks no hotel and shows no card until you turn it back on.",
    gatePausedUntil: "Underbook is paused until $1. Until then it checks no hotel and shows no card.",
    gateSiteOff: "Underbook is off on $1. It checks no hotel and shows no card there.",
    gateResume: "Turn Underbook back on",
    gateSiteOn: "Turn it on for $1",
    tbPaused: "Underbook is paused. Click to turn it back on.",
    tbPausedUntil: "Underbook is paused until $1. Click to turn it back on.",
    tbSiteOff: "Underbook is off on $1. Click to turn it back on there.",
  };
  const CARD_TOK = /\ue000([1-9])\ue001/g;
  let langOvr = null;
  function cardRaw(key, n) {
    let s = '';
    if (langOvr && typeof langOvr[key] === 'string' && langOvr[key]) {
      s = langOvr[key].replace(/\$([1-9])|\$\$/g, (m, d) => (d ? (Number(d) <= n ? `\ue000${d}\ue001` : '') : '$'));
    } else try {
      if (typeof chrome !== 'undefined' && chrome.i18n && typeof chrome.i18n.getMessage === 'function') {
        s = chrome.i18n.getMessage(key, Array.from({ length: n }, (_, i) => `\ue000${i + 1}\ue001`));
      }
    } catch { s = ''; }
    if (typeof s !== 'string' || !s) s = String(CARD_EN[key] == null ? '' : CARD_EN[key]).replace(/\$([1-9])/g, '\ue000$1\ue001');
    return s;
  }
  const cardSub = (subs, iso) => (m, d) => { const v = String(subs[d - 1] == null ? '' : subs[d - 1]); return iso && v ? iso(v) : v; };
  function T(key, ...subs) { return cardFix(cardRaw(key, subs.length).replace(CARD_TOK, cardSub(subs, cardRtl() && cardIso))); }
  function H(key, ...subs) {
    const s = cardRaw(key, subs.length), iso = cardRtl();
    const parts = [];
    let at = 0;
    s.replace(CARD_TOK, (m, d, off) => {
      parts.push(s.slice(at, off));
      const v = subs[d - 1];
      if (isMk(v)) {
        const f = v.frag.cloneNode(true), o = iso ? cardIsoOpen(f.textContent) : '';
        parts.push(o, ...f.childNodes, o ? '\u2069' : '');
      } else {
        const t = String(v == null ? '' : v), o = iso && t ? cardIsoOpen(t) : '';
        parts.push(o ? `${o}${t}\u2069` : t);
      }
      at = off + m.length;
      return m;
    });
    parts.push(s.slice(at));
    const frag = document.createDocumentFragment();
    let run = '';
    const flush = () => { if (run) frag.appendChild(document.createTextNode(cardFix(run))); run = ''; };
    for (const p of parts) {
      if (typeof p === 'string') run += p;
      else if (p.nodeType === 3) run += p.nodeValue;
      else { flush(); mkFixText(p); frag.appendChild(p); }
    }
    flush();
    return frag.firstChild ? new Markup(frag) : '';
  }
  function mkFixText(root) {
    if (cardLang() !== 'it') return;
    root.normalize();
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = cardFix(n.nodeValue);
  }
  function Markup(frag) { this.frag = frag; }
  Markup.prototype.toString = function () { throw new TypeError('Underbook: markup used as text'); };
  function isMk(v) { return v instanceof Markup; }
  const MK_TPL = new WeakMap();
  const MK_HOLE = '\u0000';
  const MK_VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const MK_ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
  const MK_ENDS_P = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'dialog', 'div', 'dl', 'fieldset', 'figcaption',
    'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre',
    'section', 'table', 'ul', 'li', 'dd', 'dt', 'listing', 'plaintext', 'xmp', 'search']);
  const MK_RAW = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'iframe', 'noembed', 'noframes', 'noscript', 'plaintext', 'template', 'math', 'table']);
  const MK_SVG_NS = 'http://www.w3.org/2000/svg';
  const MK_SVG = new Set(['g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline', 'polygon']);
  const MK_SVG_ATTR = Object.fromEntries(['attributeName', 'attributeType', 'baseFrequency', 'baseProfile', 'calcMode', 'clipPathUnits',
    'diffuseConstant', 'edgeMode', 'filterUnits', 'glyphRef', 'gradientTransform', 'gradientUnits', 'kernelMatrix', 'kernelUnitLength',
    'keyPoints', 'keySplines', 'keyTimes', 'lengthAdjust', 'limitingConeAngle', 'markerHeight', 'markerUnits', 'markerWidth',
    'maskContentUnits', 'maskUnits', 'numOctaves', 'pathLength', 'patternContentUnits', 'patternTransform', 'patternUnits', 'pointsAtX',
    'pointsAtY', 'pointsAtZ', 'preserveAlpha', 'preserveAspectRatio', 'primitiveUnits', 'refX', 'refY', 'repeatCount', 'repeatDur',
    'requiredExtensions', 'requiredFeatures', 'specularConstant', 'specularExponent', 'spreadMethod', 'startOffset', 'stdDeviation',
    'stitchTiles', 'surfaceScale', 'systemLanguage', 'tableValues', 'targetX', 'targetY', 'textLength', 'viewBox', 'viewTarget',
    'xChannelSelector', 'yChannelSelector', 'zoomAndPan'].map((n) => [n.toLowerCase(), n]));
  function mkRef(s) {
    return s.replace(/&([a-zA-Z#][a-zA-Z0-9]*;?)/g, (m, r) => {
      const k = r.slice(0, -1);
      if (r.endsWith(';') && Object.prototype.hasOwnProperty.call(MK_ENT, k)) return MK_ENT[k];
      throw new SyntaxError(`html: "&${r}" is not a reference html\`\` reads`);
    });
  }
  function mkParse(strings) {
    const src = strings.join(MK_HOLE);
    const root = { kids: [] }, open = [root];
    let i = 0, hole = 0;
    const top = () => open[open.length - 1];
    const fail = (why) => { throw new SyntaxError(`html: ${why}: ${JSON.stringify(src.slice(Math.max(0, i - 40), i + 40))}`); };
    while (i < src.length) {
      if (src[i] === MK_HOLE) { top().kids.push({ v: hole++ }); i++; continue; }
      if (src[i] === '<' && src[i + 1] === '/') {
        const m = /^<\/([a-zA-Z][a-zA-Z0-9-]*)>/.exec(src.slice(i));
        if (!m) fail('an end tag');
        const name = m[1].toLowerCase();
        if (open.length < 2 || top().tag !== name) fail(`</${name}> does not close the open element`);
        open.pop();
        i += m[0].length;
        continue;
      }
      if (src[i] === '<' && /[a-zA-Z]/.test(src[i + 1] || '')) {
        const m = /^<([a-zA-Z][a-zA-Z0-9-]*)/.exec(src.slice(i));
        const el = { tag: m[1].toLowerCase(), attrs: [], kids: [] };
        if (el.tag === 'svg' || open.some((o) => o.svg)) {
          el.svg = true;
          if ((el.tag !== 'svg' && !MK_SVG.has(el.tag)) || /[A-Z]/.test(m[1]) || (el.tag === 'svg' && open.some((o) => o.svg))) fail(`<${m[1]}> in an <svg>`);
        }
        if (MK_RAW.has(el.tag)) fail(`<${el.tag}>`);
        if (open.some((o) => o.tag === 'p') && MK_ENDS_P.has(el.tag)) fail(`<${el.tag}> inside <p>`);
        if (['a', 'button', 'option', 'label', 'form'].includes(el.tag) && open.some((o) => o.tag === el.tag)) fail(`<${el.tag}> inside <${el.tag}>`);
        if ((top().tag === 'select' && el.tag !== 'option') || open.some((o) => o.tag === 'option')) fail(`<${el.tag}> inside <${top().tag}>`);
        i += m[0].length;
        let selfClosed = false;
        for (;;) {
          while (/[\t\n\f\r ]/.test(src[i] || '')) i++;
          if (src[i] === '>') { i++; break; }
          if (src[i] === '/' && src[i + 1] === '>') { i += 2; selfClosed = true; break; }
          if (src[i] === MK_HOLE) { el.attrs.push({ v: hole++ }); i++; continue; }
          const n = /^[^\t\n\f\r "'>/=\u0000]+/.exec(src.slice(i));
          if (!n) fail('an attribute');
          const name = el.svg ? MK_SVG_ATTR[n[0].toLowerCase()] || n[0].toLowerCase() : n[0].toLowerCase();
          if (el.svg && n[0].includes(':')) fail(`${n[0]} on an <svg> element`);
          if (el.attrs.some((a) => a.name === name)) fail(`${name} twice`);
          i += n[0].length;
          let parts = [''];
          if (src[i] === '=') {
            const q = src[i + 1];
            const end = q === '"' || q === "'" ? src.indexOf(q, i + 2) : -1;
            if (end < 0) fail('an attribute value not in quotes');
            parts = src.slice(i + 2, end).split(MK_HOLE).flatMap((p, k) => (k ? [{ v: hole++ }, mkRef(p)] : [mkRef(p)]));
            i = end + 1;
          }
          el.attrs.push({ name, parts });
          if (!/[\t\n\f\r />\u0000]/.test(src[i] || '')) fail('attributes not apart');
        }
        top().kids.push(el);
        if (!MK_VOID.has(el.tag) && !(el.svg && selfClosed)) open.push(el);
        continue;
      }
      if (src[i] === '<' && !/[\t\n\f\r ]/.test(src[i + 1] || ' ')) fail('a "<" the parser would read as markup');
      let j = i + 1;
      while (j < src.length && src[j] !== MK_HOLE && src[j] !== '<') j++;
      top().kids.push({ t: mkRef(src.slice(i, j)) });
      i = j;
    }
    if (open.length > 1) fail(`<${top().tag}> left open`);
    return root.kids;
  }
  const mkStr = (v, attr) => `${v}`.replace(/\r\n?/g, '\n').replace(/\u0000/g, attr ? '\ufffd' : '');
  function mkPut(parent, v) {
    if (isMk(v)) parent.appendChild(v.frag.cloneNode(true));
    else if (Array.isArray(v)) v.forEach((x) => mkPut(parent, x));
    else { const s = mkStr(v, false); if (s) parent.appendChild(document.createTextNode(s)); }
  }
  function mkBuild(kids, vals, parent) {
    for (const k of kids) {
      if (k.t !== undefined) { if (k.t) parent.appendChild(document.createTextNode(k.t)); continue; }
      if (k.tag === undefined) { mkPut(parent, vals[k.v]); continue; }
      const el = k.svg ? document.createElementNS(MK_SVG_NS, k.tag) : document.createElement(k.tag);
      for (const a of k.attrs) {
        if (a.name !== undefined) {
          el.setAttribute(a.name, a.parts.map((p) => {
            if (typeof p === 'string') return p;
            const v = vals[p.v];
            if (isMk(v) || Array.isArray(v)) throw new TypeError('html: markup in an attribute');
            return mkStr(v, true);
          }).join(''));
          continue;
        }
        const o = vals[a.v];
        if (o === '' || o == null || o === false) continue;
        if (typeof o !== 'object' || isMk(o) || Array.isArray(o)) throw new TypeError('html: an attribute list takes an object');
        for (const [name, v] of Object.entries(o)) {
          if (v == null || v === false) continue;
          if (!/^[a-z][a-z0-9-]*$/.test(name) || el.hasAttribute(name)) throw new TypeError(`html: attribute ${name}`);
          el.setAttribute(name, v === true ? '' : mkStr(v, true));
        }
      }
      mkBuild(k.kids, vals, el);
      parent.appendChild(el);
    }
  }
  function html(strings, ...vals) {
    if (!Array.isArray(strings) || !Array.isArray(strings.raw) || !Object.isFrozen(strings)) throw new TypeError('html: a template literal only');
    let tpl = MK_TPL.get(strings);
    if (!tpl) { tpl = mkParse(strings); MK_TPL.set(strings, tpl); }
    const frag = document.createDocumentFragment();
    mkBuild(tpl, vals, frag);
    return frag.firstChild ? new Markup(frag) : '';
  }
  function cat(...parts) { return parts.some(isMk) ? html`${parts}` : parts.map((p) => `${p}`).join(''); }
  const joinMk = (list, sep) => list.flatMap((x, k) => (k ? [sep, x] : [x]));
  function mkNodes(m) {
    if (m !== '' && !isMk(m)) throw new TypeError('Underbook: only markup goes into the page');
    const f = m === '' ? document.createDocumentFragment() : m.frag.cloneNode(true);
    f.normalize();
    return f;
  }
  function setMarkup(el, m) { el.replaceChildren(mkNodes(m)); }
  function addMarkup(el, m, after = false) { if (after) el.after(mkNodes(m)); else el.append(mkNodes(m)); }
  function cardFix(s) {
    if (s.includes('..')) s = s.replace(/(^|[^.])\.\.(?!\.)/g, '$1.');
    if (cardLang() !== 'it') return s;
    return s.replace(/(^|[^\p{L}])(dal|al|del|nel|sul|il)\s+(1|8|11)(?!\d)/giu, (m, pre, art, d) => `${pre}${/^il$/i.test(art) ? art[0] : `${art}l`}'${d}`);
  }
  let cardLangSeen = null;
  function cardLang() {
    if (cardLangSeen) return cardLangSeen;
    let l = 'en';
    try { const m = cardRaw('cardLocale', 0); if (/^[a-z]{2,3}(-[A-Z]{2})?(-u-nu-latn)?$/.test(m)) { Intl.getCanonicalLocales(m); l = m; } } catch { l = 'en'; }
    return (cardLangSeen = l);
  }
  function P(base, n, ...rest) {
    let form = 'other';
    try { form = new Intl.PluralRules(cardLang()).select(n); } catch { form = 'other'; }
    const key = form !== 'other' && cardRaw(`${base}_${form}`, 0) ? `${base}_${form}` : `${base}_other`;
    return T(key, String(n), ...rest);
  }
  const night = (m) => T('perNight', m);
  const approx = (m) => T('approx', m);
  function cardRtl() { return /^(he|ar|fa|ur)(-|$)/.test(cardLang()); }
  function cardIso(v) {
    const o = cardIsoOpen(String(v).replace(/<[^>]*>|&[#a-zA-Z0-9]+;/g, ''));
    return o ? `${o}${v}\u2069` : v;
  }
  function cardIsoOpen(t) {
    if (/[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u200f]/.test(t)) return '\u2067';
    if (/[\p{L}\u200e]/u.test(t)) return '\u2066';
    return '';
  }
  function fwd() { return cardRtl() ? '\u2190' : '\u2192'; }
  function cardLangAttr(el) { try { el.setAttribute('lang', cardLang()); el.setAttribute('dir', cardRtl() ? 'rtl' : 'ltr'); } catch { } }
  const CJK_GAP = /([\u3002\uff01\uff1f])[ \u00a0]+(?=\S)/g;
  const cjkCard = () => /^(ja|zh)(-|$)/.test(cardLang());
  function tidyGaps(root) {
    try {
      if (!root || !cjkCard()) return;
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) if (CJK_GAP.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(CJK_GAP, '$1');
    } catch { }
  }
  const tidyText = (s) => (cjkCard() ? String(s).replace(CJK_GAP, '$1') : s);
  function getParam(names) {
    const u = new URL(location.href);
    for (const n of names) {
      const v = u.searchParams.get(n);
      if (v) return v;
    }
    return null;
  }
  function decodeEntities(s) {
    return String(s)
      .replace(/&#(\d{1,7});/g, (m, d) => { const n = Number(d); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; })
      .replace(/&#x([0-9a-f]{1,6});/gi, (m, h) => { const n = parseInt(h, 16); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m; })
      .replace(/&(amp|apos|quot|lt|gt|nbsp);/gi, (m, k) => ({ amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ' })[k.toLowerCase()]);
  }
  const NAME_CUT = /\s[\u2013\u2014-]\s|[|\u2502\uff5c]|[,\u060c]/;
  const TT_WORDS = [
    /prices?|rates?|deals?|offers?|discounts?|cheap(?:est)?|best price|lowest price|updated|last[- ]minute|reviews?|photos?|booking|book now/,
    /prix|tarifs?|avis|offres?|promotions?|pas chers?|meilleur prix|derni[e\u00e8]re minute|mise [\u00e0a] jour|r[\u00e9e]servez|r[\u00e9e]servation|[\u00e0a] partir de/,
    /precios?|tarifas|ofertas?|opiniones|valoraciones|rese[\u00f1n]as|comentarios|baratos?|[\u00fau]ltima hora|actualizad[oa]s?|reservar|reserve ya|reserva ya/,
    /pre[\u00e7c]os?|oportunidades|avalia[\u00e7c][\u00f5o]es|opini[\u00f5o]es|coment[\u00e1a]rios|atualizad[oa]s?|promo[\u00e7c][\u00f5o]es|boca a boca|fotos|reserve agora/,
    /preise|angebote?|bewertungen|buchen|buchung|g[\u00fcu]nstig(?:e|er|ste)?|aktualisiert(?:e|en)?|bilder/,
    /prezzi|offert[ae]|recensioni|prenota(?:zione|re)?|ultimo minuto|economic[io]|aggiornat[ie]|foto/,
    /prijzen|aanbieding(?:en)?|beoordelingen|recensies|boek(?:en)?|goedkop(?:e|ste)|foto['\u2019]s|bijgewerkt(?:e)?/,
    /ceny|cenniki?|oferty?|oferuje|opinie|recenzje|rezerwuj|rezerwacj[ai]|zdj[\u0119e]cia|tanie|aktualne/,
    /priser|erbjudanden?|sista minuten(?:-erbjudanden)?|omd[\u00f6o]men|recensioner|boka|bokning|billig(?:a|aste)?|uppdaterade/,
    /fiyat(?:lar[\u0131i]?|lar[\u0131i]n[\u0131i]|lar[\u0131i]yla)?|f[\u0131i]rsat(?:lar[\u0131i]?)?|yorumlar[\u0131i]?|rezervasyon|ucuz|g[\u00fcu]ncel|indirim(?:li)?|foto[\u011fg]raflar[\u0131i]?/,
    /harga|promo|ulasan|diskon|murah|terbaru|pesan sekarang/,
    /gi[\u00e1a] r[\u1ebbe]|gi[\u00e1a] t[\u1ed1o]t|[\u01b0u]u [\u0111d][\u00e3a]i|khuy[\u1ebfe]n m[\u00e3a]i|[\u0111d][\u00e1a]nh gi[\u00e1a]|h[\u00eci]nh [\u1ea3a]nh|[\u0111d][\u1eb7a]t ph[\u00f2o]ng|c[\u1eada]p nh[\u1eada]t/,
    /\u0446\u0435\u043d\u044b|\u0446\u0435\u043d\u0430|\u043e\u0442\u0437\u044b\u0432\u044b|\u043e\u0442\u0437\u044b\u0432\u043e\u0432|\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435|\u0437\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c|\u0441\u043a\u0438\u0434\u043a\u0438|\u0430\u043a\u0446\u0438\u0438|\u0446\u0456\u043d\u0438|\u0432\u0456\u0434\u0433\u0443\u043a\u0438|\u0431\u0440\u043e\u043d\u044e\u0432\u0430\u043d\u043d\u044f|\u0437\u043d\u0438\u0436\u043a\u0438/,
    /\u03c4\u03b9\u03bc\u03ad\u03c2|\u03ba\u03c1\u03b9\u03c4\u03b9\u03ba\u03ad\u03c2|\u03ba\u03c1\u03ac\u03c4\u03b7\u03c3\u03b7|\u03ba\u03c1\u03b1\u03c4\u03ae\u03c3\u03b5\u03b9\u03c2|\u03c0\u03c1\u03bf\u03c3\u03c6\u03bf\u03c1\u03ad\u03c2|\u03c6\u03c9\u03c4\u03bf\u03b3\u03c1\u03b1\u03c6\u03af\u03b5\u03c2|\u03b5\u03bd\u03b7\u03bc\u03b5\u03c1\u03c9\u03bc\u03ad\u03bd\u03b5\u03c2/,
    /agoda|booking\.com|expedia|hotels\.com|trip\.com|tripadvisor|kayak|trivago|priceline|ctrip|ostrovok|hostelworld/,
    /airbnb|vrbo|orbitz|travelocity|hotwire|ebookers|wotif|lastminute|momondo|skyscanner|hotelscombined/,
  ].map((r) => r.source).join('|');
  const TT_GLYPHS = [
    '\u05de\u05d7\u05d9\u05e8', '\u05d4\u05d6\u05d5\u05dc', '\u05d1\u05d9\u05e7\u05d5\u05e8\u05d5\u05ea', '\u05d7\u05d5\u05d5\u05ea \u05d3\u05e2\u05ea', '\u05d4\u05d6\u05de\u05d9\u05e0\u05d5', '\u05de\u05d1\u05e6\u05e2', '\u05d3\u05d9\u05dc\u05d9\u05dd', '\u05ea\u05de\u05d5\u05e0\u05d5\u05ea', '\u05de\u05e2\u05d5\u05d3\u05db\u05e0\u05d9\u05dd',
    '\u0623\u0633\u0639\u0627\u0631', '\u0633\u0639\u0631', '\u062d\u062c\u0632', '\u0627\u062d\u062c\u0632', '\u0639\u0631\u0648\u0636', '\u062a\u0642\u064a\u064a\u0645\u0627\u062a', '\u0645\u0631\u0627\u062c\u0639\u0627\u062a', '\u0631\u062e\u064a\u0635', '\u0623\u0631\u062e\u0635', '\u0645\u062d\u062f\u062b\u0629', '\u0627\u062c\u0648\u062f\u0627', '\u0623\u062c\u0648\u062f\u0627', '\u0623\u063a\u0648\u062f\u0627',
    '\uc774\uc6a9\ud6c4\uae30', '\ud6c4\uae30', '\ub9ac\ubdf0', '\uc694\uae08', '\ud2b9\uac00', '\ud560\uc778', '\ucd5c\uc800\uac00', '\uc608\uc57d', '\uac00\uaca9',
    '\u6599\u91d1', '\u53e3\u30b3\u30df', '\u4e88\u7d04', '\u683c\u5b89', '\u5b89\u3044', '\u304a\u5f97', '\u6700\u5b89', '\u30d7\u30e9\u30f3',
    '\u9884\u8ba2', '\u9810\u8a02', '\u4ef7\u683c', '\u50f9\u683c', '\u623f\u4ef7', '\u623f\u50f9', '\u7279\u4ef7', '\u7279\u50f9', '\u4f18\u60e0', '\u512a\u60e0', '\u70b9\u8bc4', '\u9ede\u8a55', '\u8bc4\u4ef7', '\u8a55\u50f9', '\u643a\u7a0b', '\u651c\u7a0b', '\u4f4f\u5bbf\u63a8\u85a6', '\u4f4f\u5bbf\u63a8\u8350',
    '\u0e23\u0e32\u0e04\u0e32', '\u0e23\u0e35\u0e27\u0e34\u0e27', '\u0e14\u0e35\u0e25', '\u0e08\u0e2d\u0e07', '\u0e42\u0e1b\u0e23\u0e42\u0e21\u0e0a\u0e31\u0e48\u0e19', '\u0e2a\u0e48\u0e27\u0e19\u0e25\u0e14', '\u0e2d\u0e31\u0e1b\u0e40\u0e14\u0e15',
  ];
  const TT_WORD_RE = `(?:^|[^\\p{L}\\p{N}])(?:${TT_WORDS})(?![\\p{L}\\p{N}])|${TT_GLYPHS.join('|')}`;
  const TELL = new RegExp(`${TT_WORD_RE}|(?:^|[^\\p{N}])20[2-3]\\d(?!\\p{N})`, 'iu');
  const TELL_WORD = new RegExp(TT_WORD_RE, 'iu');
  const TT_CUR = '(?:\\p{Sc}|EUR|USD|GBP|CHF|JPY|KRW|CNY|RMB|TWD|HKD|THB|VND|IDR|RUB|UAH|ILS|AED|SAR|QAR|TRY|PLN|SEK|NOK|DKK|BRL|MXN|ARS|CLP|COP|PEN|AUD|NZD|CAD|SGD|MYR|PHP|INR|ZAR|CZK|HUF|RON|R\\$|US\\$|Rp\\.?|z\u0142|kr|K\u010d|Ft|lei|\u0440\u0443\u0431\\.?|\u0433\u0440\u043d|TL|\u0111|\u0e1a\u0e32\u0e17|\u5186|\uc6d0|\u5143)';
  const TT_PRICE = `(?:${TT_CUR}\\s*\\d[\\d\\s.,'\\u00a0\\u202f]*|\\d[\\d\\s.,'\\u00a0\\u202f]*\\s*${TT_CUR})`;
  const TT_FROM = new RegExp(`(?:\\s+(?:[\u00e0a]\\s+partir\\s+de|a\\s+partire\\s+da|mulai\\s+dari|starting\\s+(?:at|from)|prices?\\s+from|\u05d4\u05d7\u05dc\\s+\u05de[\u05be-]?|(?:\u0627\u0628\u062a\u062f\u0627\u0621\u064b|\u0627\u0628\u062a\u062f\u0627\u0621|\u0628\u062f\u0621\u064b\u0627|\u0628\u062f\u0621\u0627|\u0627\u0639\u062a\u0628\u0627\u0631\u064b\u0627|\u0627\u0639\u062a\u0628\u0627\u0631\u0627)\\s+\u0645\u0646)(?:\\s*${TT_PRICE})?`
    + `|\\s+(?:from|d[\u00e8e]s|desde|ab|da|vanaf|od|fr[\u00e5a]n|mulai|t[\u1eebu]|ch\u1ec9\\s+t[\u1eebu]|\u043e\u0442|\u0432\u0456\u0434|\u03b1\u03c0\u03cc|\u0e40\u0e23\u0e34\u0e48\u0e21\u0e15\u0e49\u0e19(?:\u0e17\u0e35\u0e48)?)\\s*${TT_PRICE}`
    + `|\\s*${TT_PRICE}\\s*(?:\uff5e|~|\ubd80\ud130|\u8d77|['\u2019]?(?:den|dan|ten|tan)\\s+(?:ba\u015flayan|itibaren)(?:\\s+fiyatlarla)?))\\s*[.!]?\\s*$`, 'iu');
  const TT_FR_TOWN = new RegExp(`\\s+[\u00e0a]\\s+\\p{Lu}[\\p{L}'\u2019.-]*(?:\\s+[\\p{L}'\u2019.-]+){0,3}\\s+[\u00e0a]\\s+partir\\s+de(?:\\s*${TT_PRICE})?\\s*$`, 'u');
  const TT_SEP = /\s*[:\uff1a]\s+|\s+:\s*|\uff1a|\.\s+(?=\S)/gu;
  const TT_GLUED = [
    /\s+w\s+mie[\u015bs]cie\s+.{2,60}?\s+oferuje(?:\s.*)?$/iu,
    /\s+\u0432\s+\u0433\.\s*\p{Lu}[\p{L}\u2019'-]*(?:\s+[\p{L}\u2019'-]+){0,2}\s*$/u,
    /\s*(?:\u9884\u8ba2|\u9810\u8a02|\u9884\u5b9a|\u9810\u5b9a)(?:\s*(?:\u4ef7\u683c|\u50f9\u683c|\u623f\u4ef7|\u623f\u50f9))?(?:\s*[-\u2013\u2014]?\s*(?:20[2-3]\d\s*\u5e74?)?\s*(?:\u7279\u4ef7|\u7279\u50f9|\u4f18\u60e0|\u512a\u60e0))?\s*$/u,
  ];
  const TT_PAIR = new RegExp(`\\s+(?:${TT_WORDS})\\s*(?:&|and|et|y|e|und|en|i|och|ve|dan|v\u00e0|\u0438|\u0456|\u03ba\u03b1\u03b9)\\s*(?:${TT_WORDS})(?:\\s+20[2-3]\\d)?\\s*$`, 'iu');
  const TT_BRACKET = /\s*[(\uff08]([^()\uff08\uff09]{1,40})[)\uff09]\s*$/u;
  const TT_LEAD = /^\s*\u3010([^\u3011]{1,30})\u3011\s*/u;
  const ttLetters = (s) => (String(s).match(/\p{L}/gu) || []).length;
  const ttKeep = (s, cut) => {
    if (cut === s) return s;
    const t = cut.replace(/[\s,:;.\u00b7|\u2013\u2014-]+$/u, '').trim();
    return ttLetters(t) >= 3 ? t : s;
  };
  function cutTitleTail(raw) {
    let s = String(raw || '').trim();
    for (let pass = 0; pass < 4; pass++) {
      const was = s;
      const lead = s.match(TT_LEAD);
      if (lead && TELL.test(lead[1])) s = ttKeep(s, s.slice(lead[0].length));
      s = ttKeep(s, s.replace(TT_FR_TOWN, ''));
      s = ttKeep(s, s.replace(TT_FROM, ''));
      for (const m of s.matchAll(TT_SEP)) {
        const head = s.slice(0, m.index);
        if (m[0].trim() === '.' && !/[\p{L}]{3}$/u.test(head)) continue;
        if (TELL.test(s.slice(m.index + m[0].length))) { s = ttKeep(s, head); break; }
      }
      for (const re of TT_GLUED) s = ttKeep(s, s.replace(re, ''));
      s = ttKeep(s, s.replace(TT_PAIR, ''));
      const br = s.match(TT_BRACKET);
      if (br && TELL_WORD.test(br[1])) s = ttKeep(s, s.slice(0, br.index));
      const tail = s.match(/^(.*[\p{Script=Latin})\uff09])([^\p{Script=Latin}]+)$/u);
      if (tail && /\p{L}/u.test(tail[2]) && TELL_WORD.test(tail[2])) s = ttKeep(s, tail[1]);
      if (s === was) break;
    }
    return s;
  }
  function nameHead(raw) {
    return decodeEntities(String(raw)).replace(/(\d),(?=\d)/g, '$1\u0001').split(NAME_CUT)[0].replace(/\u0001/g, ',').trim();
  }
  function cleanHotelName(raw) {
    if (!raw) return null;
    const head = nameHead(raw);
    return (vetoedName(head) ? head : cutTitleTail(head)).slice(0, 80) || null;
  }
  const BRAND_TOWN = /^(the )?(ritz[- ]carlton|mandarin oriental|st\.? regis|four seasons|peninsula|fairmont|rosewood|raffles|langham|kempinski|shangri-la|waldorf astoria|conrad|park hyatt|intercontinental|sofitel|jw marriott|w|edition|bulgari|aman|hoxton|standard)$/i;
  const CHAIN_BRANDS = '(the )?(radisson( blu| red| collection| individuals)?|park inn( by radisson)?|park plaza|holiday inn( express)?|crowne plaza|hotel indigo|voco|kimpton|staybridge suites|candlewood suites|novotel|mercure|ibis( styles| budget)?|pullman|swiss[o\u00f4]tel|m[o\u00f6]venpick|hilton( garden inn)?|doubletree( by hilton)?|hampton( inn| by hilton)?|embassy suites( by hilton)?|homewood suites( by hilton)?|hyatt( regency| place| house| centric)?|grand hyatt|sheraton|westin|le m[e\u00e9]ridien|renaissance|courtyard( by marriott)?|marriott|residence inn( by marriott)?|fairfield( inn)?( (&|and) suites)?( by marriott)?|springhill suites( by marriott)?|moxy|aloft|four points( by sheraton)?|ac hotel( by marriott)?|best western( plus| premier)?|premier inn|hub( by premier inn)?|travelodge|ramada( by wyndham)?|days inn( by wyndham)?|la quinta( inn)?( (&|and) suites)?( by wyndham)?|comfort (inn|suites)|quality inn|sleep inn|clarion|cambria|motel one|citizenm|nh( collection)?|meli[a\u00e1]|scandic|leonardo|steigenberger)';
  const CHAIN_HEAD = new RegExp(`^${CHAIN_BRANDS}(\\s|$)`, 'i');
  const CHAIN_BARE = new RegExp(`^${CHAIN_BRANDS}( hotels?( (&|and) (suites|resort|spa))?| resort( (&|and) spa)?| (&|and) suites| suites| inn)?$`, 'i');
  const plainName = (n) => String(n || '').replace(/[\u00ae\u2122\u00a9]/g, '').replace(/\s+/g, ' ').trim();
  function withBrandTown(name, sources) {
    if (!name || !(BRAND_TOWN.test(plainName(name)) || CHAIN_BARE.test(plainName(name)))) return name;
    const nl = name.toLowerCase();
    for (const raw of sources) {
      const s = decodeEntities(String(raw || '')).replace(/\s+/g, ' ').trim();
      if (!s.toLowerCase().startsWith(nl)) continue;
      const m = s.slice(name.length).match(/^\s*,\s*([^,|(]+?)\s*(?:$|,|\||\(|\s[\u2013\u2014-]\s)/);
      const town = m ? townOk(m[1]) : null;
      if (town && town.length <= 40 && !/\d/.test(town)) return `${name}, ${town}`;
    }
    return name;
  }
  const AREA_NOT = /\b(search|results?|rooms?|rates?|deals?|offers?|official|book(ing)?|reviews?|prices?|photos?|availability|reservations?|site|website|updated)\b|\.(com|net|org|co)\b|\d{3,}/i;
  function withChainArea(name, sources) {
    if (!name || !CHAIN_HEAD.test(plainName(name))) return name;
    const nl = name.toLowerCase();
    for (const raw of sources) {
      const s = decodeEntities(String(raw || '')).replace(/\s+/g, ' ').trim();
      if (!s.toLowerCase().startsWith(nl)) continue;
      const m = s.slice(name.length).match(/^\s[\u2013\u2014-]\s([^,|(\u2013\u2014]+?)\s*(?:$|,|\||\(|\s[\u2013\u2014-]\s)/);
      const area = m ? townOk(m[1]) : null;
      if (area && area.length <= 40 && !AREA_NOT.test(area) && !SITE_BRAND_LEAD.test(area)) return `${name} - ${area}`;
    }
    return name;
  }
  function normalizeDate(s) {
    if (!s) return null;
    s = String(s).trim();
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (m) {
      const [mo, d] = +m[1] > 12 && +m[2] <= 12 ? [m[2], m[1]] : [m[1], m[2]];
      return `${m[3]}-${mo.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
    m = s.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    return null;
  }
  function slashStay(a, b) {
    const re = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
    const x = re.exec(String(a || '').trim()), y = re.exec(String(b || '').trim());
    if (!x || !y) return null;
    const ymd = (yr, mo, d) => {
      const t = Date.UTC(+yr, +mo - 1, +d), z = new Date(t);
      return +mo >= 1 && +mo <= 12 && z.getUTCDate() === +d && z.getUTCMonth() === +mo - 1 ? z.toISOString().slice(0, 10) : null;
    };
    const stay = (ci, co) => {
      if (!ci || !co) return null;
      const n = (Date.parse(co) - Date.parse(ci)) / 86400000;
      return n >= 1 && n <= 45 ? { ci, co } : null;
    };
    const md = stay(ymd(x[3], x[1], x[2]), ymd(y[3], y[1], y[2])), dm = stay(ymd(x[3], x[2], x[1]), ymd(y[3], y[2], y[1]));
    if (!md || !dm) return md || dm;
    const today = new Date().toISOString().slice(0, 10);
    return md.ci < today && dm.ci >= today ? dm : md;
  }
  function jsonLdBlocks() {
    const out = [];
    document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
      try {
        const j = JSON.parse(s.textContent);
        (Array.isArray(j) ? j : [j]).forEach((x) => {
          if (x && typeof x === 'object') {
            out.push(x);
            if (Array.isArray(x['@graph'])) x['@graph'].forEach((g) => out.push(g));
          }
        });
      } catch { }
    });
    return out;
  }
  const OTHER_SCRIPT = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Thai}]/u;
  function bookingLatinName() {
    try {
      if (!/(^|\.)booking\.com$/i.test(location.hostname)) return null;
      const el = document.getElementById('hp_hotel_name_reviews');
      const t = decodeEntities(String((el && el.textContent) || '')).replace(/\s+/g, ' ').trim();
      if (!t || t.length > 200) return null;
      const m = t.match(/^(.+?)\s*[\uff08(]([^\uff08\uff09()]+)[\uff09)]$/);
      for (const p of m ? [m[2], m[1]] : [t]) {
        const s = p.trim();
        if (/[A-Za-z]{2}/.test(s) && !OTHER_SCRIPT.test(s)) return s;
      }
    } catch { }
    return null;
  }
  function bookingRecordName() {
    try {
      if (!/(^|\.)booking\.com$/i.test(location.hostname)) return null;
      const pm = location.pathname.match(/^\/hotel\/([a-z]{2})\/([^/.]+)(?:\.[a-z]{2}(?:-[a-z]{2,4})?)?\.html$/i);
      if (!pm) return null;
      const cc = pm[1].toLowerCase();
      const slug = decodeURIComponent(pm[2]).toLowerCase();
      for (const el of document.querySelectorAll('script[data-capla-store-data="apollo"]')) {
        const txt = el.textContent || '';
        if (!txt || txt.length > 6000000 || txt.indexOf('hotelPageByPageName') < 0) continue;
        const j = JSON.parse(txt);
        const root = j && j.ROOT_QUERY;
        if (!root || typeof root !== 'object') continue;
        for (const k of Object.keys(root)) {
          if (!k.startsWith('hotelPageByPageName(') || !k.endsWith(')')) continue;
          let d = null;
          try { const a = JSON.parse(k.slice('hotelPageByPageName('.length, -1)); d = a && a.input && a.input.pageNameDetails; } catch { d = null; }
          if (!d || String(d.pagename || '').toLowerCase() !== slug || String(d.countryCode || '').toLowerCase() !== cc) continue;
          const v = root[k];
          for (const pk of Object.keys(v || {})) {
            const ref = pk.startsWith('propertyDetails(') && v[pk] && v[pk].__ref;
            const p = typeof ref === 'string' && /^Property:/.test(ref) ? j[ref] : null;
            if (!p || p.__typename !== 'Property' || typeof p.name !== 'string') continue;
            const s = decodeEntities(p.name).replace(/\s+/g, ' ').trim();
            if (s.length >= 3 && s.length <= 120 && /[A-Za-z]{2}/.test(s) && !OTHER_SCRIPT.test(s)) return s;
          }
        }
      }
    } catch { }
    return null;
  }
  function bookingAltName() {
    const raw = bookingRecordName();
    const cut = raw ? cleanHotelName(raw) : null;
    if (!cut) return null;
    const n = withChainArea(withBrandTown(cut, [raw]), [raw]);
    return n && /[A-Za-z]{2}/.test(n) && !OTHER_SCRIPT.test(n) && !vetoedName(n) ? n : null;
  }
  function jsonLdHotelName() {
    for (const j of jsonLdBlocks()) {
      const t = j['@type'];
      const types = (Array.isArray(t) ? t : [t]).map((x) => String(x).toLowerCase());
      if (types.some((x) => /hotel|lodging|resort|motel|inn|bedandbreakfast|hostel/.test(x)) && j.name) {
        return j.name;
      }
      if (j.reservationFor && j.reservationFor.name) return j.reservationFor.name;
    }
    return null;
  }
  const TOWN_NOT = /\b(updated|prices?|deals?|reviews?|book|booking|hotels?|resorts?|official|collection|portfolio|ihg|marriott|hilton|hyatt|wyndham|accor)\b|\d{3,}|https?:|@/i;
  function townOk(t) {
    const s = decodeEntities(String(t || '')).replace(/\s+/g, ' ').trim();
    return s && s.length <= 60 && /[A-Za-z\u00c0-\u00ff\u0370-\u1fff\u3040-\u9fff]{3,}/.test(s) && !TOWN_NOT.test(s) ? s : null;
  }
  function getHotelTown(name) {
    if (!name) return null;
    for (const j of jsonLdBlocks()) {
      const t = j['@type'];
      const types = (Array.isArray(t) ? t : [t]).map((x) => String(x).toLowerCase());
      if (!types.some((x) => /hotel|lodging|resort|motel|inn|bedandbreakfast|hostel|campground|vacationrental/.test(x))) continue;
      const a = Array.isArray(j.address) ? j.address[0] : j.address;
      const street = a && typeof a === 'object' ? decodeEntities(String(a.streetAddress || '')).replace(/\s+/g, ' ').trim().toLowerCase() : '';
      const locRaw = a && typeof a === 'object' ? decodeEntities(String(a.addressLocality || '')).replace(/\s+/g, ' ').trim().toLowerCase() : '';
      const isStreet = !!(locRaw && street && street.startsWith(`${locRaw},`));
      const town = a && typeof a === 'object' && !isStreet ? townOk(a.addressLocality) : null;
      if (town) return town;
    }
    const og = document.querySelector('meta[property="og:title"]');
    for (const raw of [og && og.content, document.title]) {
      const s = decodeEntities(String(raw || '')).replace(/\s+/g, ' ').trim();
      const nl = String(name).replace(/\s+/g, ' ').trim().toLowerCase();
      if (s.toLowerCase().startsWith(`${nl} (`)) {
        const close = s.indexOf(')', nl.length + 2);
        const town = close > 0 ? townOk(s.slice(nl.length + 2, close)) : null;
        if (town) return town;
      }
      if (!s.toLowerCase().startsWith(nl) || !/^\s*,/.test(s.slice(nl.length))) continue;
      const town = townOk(s.slice(nl.length).replace(/^\s*,/, '').split(/\s[(|\u2013\u2014-]\s?|[(|,:]/)[0]);
      if (town) return town;
    }
    return null;
  }
  function isHiltonRoomsStep() {
    try {
      return /(^|\.)hilton\.com$/i.test(location.hostname) && /\/book\/reservation\/rooms\/?$/i.test(location.pathname)
        && /[?&]ctyhocn=[A-Z0-9]{5,8}\b/i.test(location.search);
    } catch { return false; }
  }
  function chainPage() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/(^|\.)hyatt\.com$/i.test(h)) {
        if (/^\/shop\/rooms\/[a-z0-9]{4,6}\/?$/i.test(p)) return 'hyatt-rooms';
        if (/^\/[a-z]{2}-[a-z]{2}\/hotel\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9]{4,6}\/?$/i.test(p)) return 'hyatt-hotel';
      }
      if (/(^|\.)choicehotels\.com$/i.test(h) && /^\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z]{2}\d{3}\/?$/i.test(p)) return 'choice-hotel';
      if (/(^|\.)wyndhamhotels\.com$/i.test(h) && /^\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\/rooms-rates\/?$/i.test(p)) return 'wyndham-rooms';
      if (/(^|\.)accor\.com$/i.test(h) && (/^\/hotel\/[a-z0-9]{4}\/index\.[a-z-]{2,5}\.shtml$/i.test(p) || /^\/booking\/[a-z-]{2,5}\/accor\/hotel\/[a-z0-9]{4}\/?$/i.test(p))) return 'accor-hotel';
      if (/(^|\.)radissonhotels\.com$/i.test(h) && /^\/([a-z]{2}-[a-z]{2}\/)?hotels\/[a-z0-9-]+\/?$/i.test(p)) return 'radisson-hotel';
      if (/(^|\.)bestwestern\.com$/i.test(h) && (/^\/[a-z]{2}_[a-z]{2}\/book\/hotel-rooms\.\d{5}\.html$/i.test(p)
        || /^\/[a-z]{2}_[a-z]{2}\/book\/[a-z0-9-]+\/hotel-rooms\/[a-z0-9-]+\/propertycode\.\d{5}\.html$/i.test(p))) return 'bestwestern-rooms';
      if (/(^|\.)ihg\.com$/i.test(h)) {
        if (/^\/[a-z0-9-]+\/hotels\/[a-z]{2}\/[a-z]{2}\/[a-z0-9-]+\/[a-z0-9]{5}\/hoteldetail\/?$/i.test(p)) return 'ihg-hotel';
        if (/^\/[a-z0-9-]+\/hotels\/[a-z]{2}\/[a-z]{2}\/find-hotels\/select-roomrate\/?$/i.test(p) && /[?&]qSlH=[a-z0-9]{5}(&|$)/i.test(location.search)) return 'ihg-rooms';
      }
      if (/(^|\.)marriott\.com$/i.test(h) && /^(\/[a-z]{2}(-[a-z]{2})?)?\/reservation\/ratelistmenu\.mi\/?$/i.test(p)) return 'marriott-rates';
    } catch { }
    return null;
  }
  function marriottLayer(key) {
    try {
      if (chainPage() !== 'marriott-rates') return null;
      const t = document.getElementById('miDataLayer')?.textContent || '';
      const m = t.match(new RegExp(`"${key}":"((?:[^"\\\\]|\\\\.){1,150})"`));
      return m ? jsonStr(m[1]).trim() || null : null;
    } catch { return null; }
  }
  function chainHotelName(kind) {
    try {
      const text = (el) => (el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : '');
      const title = String(document.title || '').replace(/\s+/g, ' ').trim();
      let n = '';
      if (kind === 'hyatt-rooms' || kind === 'choice-hotel') n = text(ownH1());
      else if (kind === 'wyndham-rooms') n = text(document.querySelector('.prop-name')) || (title.match(/^(.{3,80}?)\s+rooms\s*(&|and)\s*rates$/i) || [])[1] || '';
      else if (kind === 'bestwestern-rooms') n = (title.match(/^(.{3,80}?)\s*\|\s*rooms\s*(&|and)\s*rates$/i) || [])[1] || '';
      else if (kind === 'ihg-rooms') n = text(document.querySelector('[data-testid="hotelDetailsInfoHotelName"]'));
      else if (kind === 'marriott-rates') n = text(document.querySelector('.property-details .hotel-name')) || marriottLayer('prop_name') || '';
      return n.length >= 3 && n.length <= 100 ? n : null;
    } catch { return null; }
  }
  function enginePage() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/^(www\.)?(direct-book|book-directonline)\.com$/i.test(h) && /^\/properties\/[a-z0-9-]+\/?$/i.test(p)) return 'siteminder';
      if (/^(bookings|reservations)\.travelclick\.com$/i.test(h) && /^\/\d{3,8}\/?$/.test(p)) return 'travelclick';
      if (/^secure\.thinkreservations\.com$/i.test(h) && /^\/[a-z0-9_-]+\/reservations(\/availability)?\/?$/i.test(p)) return 'thinkres';
      if (/(^|\.)simplebooking\.it$/i.test(h) && /^\/ibe2?\/(hotel\/\d+|hotelbooking\/search|search)\/?$/i.test(p)) return 'simplebooking';
      if (/^be\.synxis\.com$/i.test(h) && /^\/?$/.test(p) && /[?&]hotel=\d+(&|$)/i.test(location.search) && !/[?&]level=chain(&|$)/i.test(location.search)) return 'synxis';
      if (/^hotels\.cloudbeds\.com$/i.test(h) && /^\/([a-z]{2}(-[a-z]{2})?\/)?reservation\/[a-z0-9]{4,10}\/?$/i.test(p)) return 'cloudbeds';
    } catch { }
    return null;
  }
  function engineHotelName(kind) {
    try {
      const title = decodeEntities(String(document.title || '')).replace(/\s+/g, ' ').trim();
      const og = decodeEntities(String((document.querySelector('meta[property="og:title"]') || {}).content || '')).replace(/\s+/g, ' ').trim();
      let n = '';
      if (kind === 'siteminder') n = (title.match(/^(.+)\s-\s[^-]{3,40}$/) || [])[1] || '';
      else if (kind === 'travelclick') n = title;
      else if (kind === 'thinkres') n = title.replace(/^reservations\s*[\u2014\u2013|-]\s*/i, '');
      else if (kind === 'synxis') n = (title.match(/^(.+?)\s[\u2013\u2014-]\s(reservations|room availability)\b/i) || [])[1] || '';
      else if (kind === 'simplebooking') n = (og || title).split(/\s\|\s/)[0].replace(/^[A-Za-z\u00c0-\u00ff]+:\s+/, '').replace(/\s*\([a-z]{2}\)$/i, '');
      n = n.trim();
      return n.length >= 3 && n.length <= 100 ? n : null;
    } catch { return null; }
  }
  const STREET_WORD = /\b(street|road|avenue|ave|lane|drive|boulevard|blvd|highway|hwy|via|viale|piazza|corso|calle|avenida|rua|rue|strasse|stra(ss|\u00df)e|weg|platz)\b/i;
  function engineTownOk(t, name) {
    const s = townOk(t);
    if (!s || /[\d{}<>@:]/.test(s) || s.length > 50 || s.split(' ').length > 5 || STREET_WORD.test(s)) return null;
    return name && s.toLowerCase() === String(name).trim().toLowerCase() ? null : s;
  }
  const jsonStr = (raw) => { try { const v = JSON.parse(`"${raw}"`); return typeof v === 'string' ? v : null; } catch { return null; } };
  const sameHotel = (a, b) => {
    const x = decodeEntities(String(a || '')).replace(/\s+/g, ' ').trim().toLowerCase(), y = String(b || '').replace(/\s+/g, ' ').trim().toLowerCase();
    return !!x && !!y && (x === y || x.includes(y) || y.includes(x));
  };
  function engineTown(kind, name) {
    try {
      const scriptWith = (needle) => { for (const s of document.scripts) { const t = s.textContent || ''; if (t.includes(needle)) return t; } return ''; };
      if (kind === 'synxis') {
        const m = scriptWith('__INITIAL_STATE__').match(/"hotelName":"((?:[^"\\]|\\.){1,150})","hotelAddress":\{[^{}]*?"City":"((?:[^"\\]|\\.){1,80})"/);
        if (!m || !sameHotel(jsonStr(m[1]), name)) return null;
        const town = engineTownOk(jsonStr(m[2]), name);
        const line = document.querySelector('.hero-image_address');
        if (town && line && !line.textContent.split(',').some((p) => p.replace(/^\s*address:\s*/i, '').trim().toLowerCase() === town.toLowerCase())) return null;
        return town;
      }
      if (kind === 'travelclick') {
        const el = document.querySelector('span[ng-if="hotelAddressDetail.cityName"]');
        const shown = el ? engineTownOk(el.textContent.replace(/[\s,]+$/, ''), name) : null;
        if (shown) return shown;
        const rec = scriptWith('HotelDescriptiveInfo');
        const n = rec.match(/"hotelName":"((?:[^"\\]|\\.){1,150})"/);
        const c = rec.match(/"address":\{[^{}]*?"cityName":"((?:[^"\\]|\\.){1,80})"/);
        return n && c && sameHotel(jsonStr(n[1]), name) ? engineTownOk(jsonStr(c[1]), name) : null;
      }
      if (kind === 'thinkres') {
        const slug = (location.pathname.match(/^\/([a-z0-9_-]+)\//i) || [])[1];
        if (!slug) return null;
        const re = new RegExp(`\\\\?"shortName\\\\?":\\\\?"${slug}\\\\?"[^{}]{0,600}?\\\\?"city\\\\?":\\\\?"([^"\\\\]{2,60})\\\\?"`, 'i');
        let town = null;
        for (const s of document.scripts) { const m = (s.textContent || '').match(re); if (m) { town = engineTownOk(m[1], name); break; } }
        if (!town) return null;
        const want = town.toLowerCase();
        const walk = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT);
        for (let t = walk.nextNode(), i = 0; t && i < 20000; t = walk.nextNode(), i++) {
          const p = t.parentNode && t.parentNode.nodeName;
          if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT' || p === 'TEMPLATE') continue;
          if (String(t.nodeValue || '').toLowerCase().includes(want)) return town;
        }
        return null;
      }
      if (kind === 'simplebooking') {
        const box = document.querySelector('.HotelInfos');
        if (!box || box.children.length < 2) return null;
        const head = box.firstElementChild;
        const shownName = ((head && head.firstElementChild) || head || {}).textContent || '';
        if (!sameHotel(shownName.replace(/[\u2605\u2606*]+/g, ''), name)) return null;
        const parts = String(box.lastElementChild.textContent || '').split(/\s-\s/).pop().split(',').map((p) => p.trim());
        if (parts.length < 3 || !/\d/.test(parts[0]) || !/^[a-z0-9][a-z0-9 -]{1,9}$/i.test(parts[0])) return null;
        return engineTownOk(parts[1], name);
      }
    } catch { }
    return null;
  }
  function isKnownHotelDetailUrl() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/(^|\.)(expedia|hotwire|orbitz|travelocity|wotif|ebookers|cheaptickets)\./i.test(h) && /\.h\d+\.[A-Za-z][A-Za-z-]{2,40}\/?$/.test(p)) return true;
      if (/(^|\.)priceline\.com$/i.test(h) && /^\/relax\/at\/\d+(\/|$)/i.test(p)) return true;
      if (/(^|\.)(hotels|hoteis|hoteles)\.com$/i.test(h) && /\/ho\d+/i.test(p)) return true;
      if (/(^|\.)marriott\.com$/i.test(h) && /\/hotels\/[a-z]{5,6}-/i.test(p)) return true;
      if (/(^|\.)kayak\./i.test(h) && /\/hotels\/.+-h\d+/i.test(p)) return true;
    } catch { }
    return false;
  }
  const TRAVEL_SEG = new RegExp('^(?:flights?|flight-search|vuelos?|voos?|vols?|voli|volo|flug|fl(?:\u00fc|ue|u)ge|billigfl(?:\u00fc|ue|u)ge|'
    + 'vluchten|vlucht|flyg|loty|passagens|passagens-aereas|billetes-de-avion|billets-d-avion|biglietti-aerei|vliegtickets|'
    + 'packages?|paquetes|pacotes|pacchetti|pauschalreisen?|pauschal-reisen|st(?:\u00e4|ae|a)dtereisen|s(?:\u00e9|e)jours|'
    + 'cars?|car-hire|carhire|car-rentals?|rental-cars|coches|alquiler-(?:de-)?(?:coches|autos|carros)|renta-de-autos|'
    + 'alugu(?:el|er)-(?:de-)?carros|location-(?:de-)?voitures?|mietwagen|autovermietung|noleggio-auto|autonoleggio|autoverhuur|autohuur|'
    + 'trains?|trenes|trens|treni|treinen|z(?:\u00fc|ue)ge|horarios-trenes|'
    + 'cruises?|cruceros|cruzeiros|croisi(?:\u00e8|e)res|crociere|kreuzfahrten?|cruisereizen)(?=$|[-_.+])', 'i');
  const KAYAK_PACKAGES = /^(vacaciones|urlaub|sejours|vacanze|vakanties|pacotes|packagetours)(?=$|[-_.])/i;
  const HOTEL_SEG = /^(hotels?|hoteles|hot[e\u00e9]is|hotel-detail|ho\d+|stays?)$/i;
  function isTravelPath(host, pathname) {
    try {
      const h = String(host || '').toLowerCase();
      let p = String(pathname || '');
      try { p = decodeURIComponent(p); } catch { }
      if (/(^|\.)skyscanner\.[a-z.]{2,10}$/.test(h)) return !/(^|\/)(hotel[a-z]{0,4}|hoteis|hot\u00e9is)(\/|$)/i.test(p);
      const segs = p.toLowerCase().split('/').filter(Boolean);
      if (segs.some((s) => HOTEL_SEG.test(s)) || isKnownHotelDetailUrl()) return false;
      let i = 0;
      while (i < 2 && i < segs.length && /^[a-z]{2}([-_][a-z]{2,4})?$/.test(segs[i])) i++;
      if (i < segs.length && /^(transportes?|transport|trasporti)$/.test(segs[i])) i++;
      if (i >= segs.length) return false;
      if (TRAVEL_SEG.test(segs[i])) return true;
      return /(^|\.)(kayak|momondo)\.[a-z.]{2,10}$/.test(h) && KAYAK_PACKAGES.test(segs[i]);
    } catch { return false; }
  }
  function isVetoedSurface() {
    try {
      if (/(^|\.)underbook\.co$/i.test(location.hostname)) return true;
      if (/(^|\.)airbnb\.[a-z.]{2,10}$/i.test(location.hostname)) return true;
      if (/^\/(flights?|packages?|cars?|car-hire|car-rentals?|explore|trips|vacations?|flight-hotel)(\/|$|-)/i.test(location.pathname)) return true;
      if (/^\/travel-packages(\/|$)/i.test(location.pathname)) return true;
      if (isTravelPath(location.hostname, location.pathname)) return true;
      return /(^|\.)google\.[a-z.]{2,10}$/i.test(location.hostname) && /^\/(maps|travel)(\/|$)/i.test(location.pathname);
    } catch { return false; }
  }
  function isBookingNonDetail() {
    try {
      return /(^|\.)booking\.com$/i.test(location.hostname) && !/\/hotel\//i.test(location.pathname);
    } catch { return false; }
  }
  function isAgodaNonDetail() {
    try {
      return /(^|\.)agoda\.com$/i.test(location.hostname)
        && /^\/([a-z]{2}-[a-z]{2}\/?)?(search(\/.*)?)?$/i.test(location.pathname);
    } catch { return false; }
  }
  function isAgodaHotelPage() {
    try {
      return /(^|\.)agoda\.com$/i.test(location.hostname)
        && /^\/([a-z]{2,3}-[a-z]{2,4}\/)?[a-z0-9-]+\/hotel\/[a-z0-9-]+\.html$/i.test(location.pathname);
    } catch { return false; }
  }
  function isPurchaseStepUrl() {
    try {
      if (isHiltonRoomsStep()) return false;
      if (chainPage() === 'bestwestern-rooms') return false;
      return /(^|\/)(book|checkout|payment|payments|pay|purchase|cart|basket|confirm|confirmation)(\.html?)?(\/|$)/i.test(location.pathname);
    } catch { return false; }
  }
  const NON_HOTEL_NAME = /^(google maps|google travel|google|maps|booking\.com|expedia|hotels\.com|tripadvisor|kayak|agoda|priceline|trivago|checkout|cart|basket|search results?|sorry|car hire|car rental|flights?)$/i;
  const SITE_BRAND_LEAD = /^(booking\.com|expedia|hotels\.com|agoda|trip\.com|priceline|kayak|trivago|tripadvisor|hotwire|orbitz|travelocity|vrbo|airbnb|super\.com|vio\.com|hostelworld|momondo|skyscanner|hotelscombined)(\.[a-z]{2,4}){0,2}(\s|$|[:|,\-\u2013])/i;
  const SITE_EXACT = /^(vio|hopper|getaroom|hostels worldwide|simple ?booking|siteminder|little hotelier|cloudbeds|synxis|travelclick|ihotelier|thinkreservations|webrezpro|beds24|mews|clicktrip)$/i;
  const SITE_DOMAIN = /^(?:www\.)?[a-z0-9][a-z0-9-]{2,}(?:\.[a-z0-9-]{2,})*\.(?:com|net|org|co|io|travel|deals|info|biz|app|[a-z]{2})$/i;
  const OFFICIAL_SITE = /\bofficial\s*(web\s*)?site\b/i;
  const SITE_NATIVE_LEAD = /^\u30a2\u30b4\u30c0/;
  const STEP_NAME = /^(rooms?|rooms? (and|&) rates|hotel rooms|select (a |your )?room|choose (a |your )?room|available rooms|room selection|availability|check availability|reservations?|online booking|secure online booking|book (now|online|direct))$/i;
  const CHAIN_BRAND = /^(hyatt|world of hyatt|marriott|marriott bonvoy|hilton|hilton honors|ihg|ihg one rewards|wyndham|wyndham hotels|wyndham rewards|wyndham rewards insider|choice hotels|choice privileges|best western|best western hotels (&|and) resorts|radisson|radisson hotels|radisson hotel group|radisson rewards|accor|all|all accor|accor live limitless)$/i;
  const CHAIN_COMPANY = /^(.{2,40}?)\s+(?:hotels\s*(?:&amp;|&|and|\+)\s*resorts?(?:\s+(?:group|collection|worldwide|international))?|hotels?\s+group)$/i;
  function chainCompanyName(h) {
    const s = String(h || '').replace(/[\u00ae\u2122\u00a9]/g, '').replace(/\s+/g, ' ').trim();
    const m = s.match(CHAIN_COMPANY);
    if (!m) return false;
    const head = m[1].trim();
    return head.split(' ').length <= 4 && !/[,|:;\/()\[\]\u00b7\u2022\u2013\u2014]|\s-\s/.test(head) && !/\b(by|member|at|of)\b/i.test(head) && !LODGING_WORD.test(head);
  }
  const CHECKOUT_NAME = /^(complete (your )?booking|confirm (your )?booking|your booking|booking details|secure booking|review your booking|payment( details)?|finalizar (la )?reserva|confirmar (la )?reserva|tu reserva|sua reserva|datos de la reserva|pago|pagamento|finaliser (la|votre) r\u00e9servation|confirmer (la|votre) r\u00e9servation|votre r\u00e9servation|paiement|buchung abschlie\u00dfen|buchung best\u00e4tigen|ihre buchung|zahlung|kasse|completa la prenotazione|conferma (la )?prenotazione|la tua prenotazione|boeking afronden|je boeking|betaling|\u05d1\u05e6\u05e2 \u05d4\u05d6\u05de\u05e0\u05d4|\u05d4\u05e9\u05dc\u05de\u05ea \u05d4\u05d4\u05d6\u05de\u05e0\u05d4|\u05e4\u05e8\u05d8\u05d9 \u05d4\u05d4\u05d6\u05de\u05e0\u05d4|\u05ea\u05e9\u05dc\u05d5\u05dd|\u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u0435 \u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u044f|\u0432\u0430\u0448\u0435 \u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435|\u043e\u043f\u043b\u0430\u0442\u0430|\u4e88\u7d04\u5185\u5bb9\u306e\u78ba\u8a8d|\u4e88\u7d04\u306e\u5b8c\u4e86|\u304a\u652f\u6255\u3044|\u5b8c\u6210\u9884\u8ba2|\u786e\u8ba4\u9884\u8ba2|\u4ed8\u6b3e|\u0623\u0643\u0645\u0644 \u0627\u0644\u062d\u062c\u0632|\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u062c\u0632|\u0627\u0644\u062f\u0641\u0639)[.!]?$/i;
  const LODGING_WORD = /\b(h[o\u00f4]tel|hotell|aparthotel|inn|resort|suites?|lodge|hostel|motel|b&b|villa|apartments?|casa|hostal|ryokan|pension|guest ?house|palace|manor|chateau|ch\u00e2teau|hacienda|posada|pousada|riad|albergo|auberge|gasthof|gasthaus|agriturismo|parador)\b|\u30db\u30c6\u30eb|\u65c5\u9928|\u65c5\u9986|\u9152\u5e97|\u98ef\u5e97|\u996d\u5e97|\u6c11\u5bbf|\ud638\ud154|\u043e\u0442\u0435\u043b\u044c|\u0433\u043e\u0441\u0442\u0438\u043d\u0438\u0446|\u05de\u05dc\u05d5\u05df|\u0641\u0646\u062f\u0642|\u0e42\u0e23\u0e07\u0e41\u0e23\u0e21|kh[\u00e1a]ch s[\u1ea1a]n|\u03be\u03b5\u03bd\u03bf\u03b4\u03bf\u03c7\u03b5[\u03afi]\u03bf/i;
  const TRAVEL_FLIGHT = /\b(vuelos|voos|vols|voli|vluchten|flights|airfares?|vliegtickets|flugtickets|flugangebote|flygresor|flygbiljetter|tanie loty|plane tickets|passagens a[e\u00e9]reas|passagem a[e\u00e9]rea|billetes de avi[o\u00f3]n|boletos de avi[o\u00f3]n|pasajes a[e\u00e9]reos|bilhetes de avi[a\u00e3]o|billets d['\u2019]avion|biglietti aerei)\b|\bfl(\u00fc|ue)ge\b|billigfl(\u00fc|ue)ge?\b|\b(vuelo|voo|vol|volo|flug|vlucht|flight)\s+(baratos?|directos?|diretos?|directs?|direkt|diretto|low[- ]cost|pas chers?|g[\u00fcu]nstige?|goedkope?|desde|von|van|from|para|to|nach|naar)\b|\b(vuelos?|voos?|vols?|voli|volo|flug|vluchten|vlucht|flights?)\s+(de|da|dal|du)\s+\S.{0,60}\s(a|\u00e0|al|para|at\u00e9|hasta|vers)\s+\S|\u822a\u7a7a\u5238|\u673a\u7968|\u6a5f\u7968|\ud56d\uacf5\uad8c|\u0430\u0432\u0438\u0430\u0431\u0438\u043b\u0435\u0442|\u05d8\u05d9\u05e1\u05d5\u05ea|\u062a\u0630\u0627\u0643\u0631 \u0637\u064a\u0631\u0627\u0646|u\u00e7ak bileti/i;
  const TRAVEL_PACKAGE = /\b(vuelos?|voos?|vols?|voli|volo|fl(\u00fc|ue)ge|flug|vluchten|vlucht|flights?)(\s*[+&]\s*|\s+(y|e|et|und|en|and|plus|m[a\u00e1]s)\s+)(h[o\u00f4]tel(es|s)?|hot[e\u00e9]is|alojamiento)\b|\bpaquetes? (vacacionales|de viajes?|de vacaciones|tur[i\u00ed]sticos)\b|\bpacotes? (de viagens?|de f[\u00e9e]rias|tur[i\u00ed]sticos)\b|\bpacchetti (vacanze|viaggio)\b|\bpauschalreisen?\b|\bvakantiepakket(ten)?\b/i;
  const TRAVEL_OTHER = /\b(alquiler de (coches|autos|carros|veh[i\u00ed]culos)|coches de alquiler|renta de autos|alugu(el|er) de (carros|autom[\u00f3o]veis|viaturas)|carros de aluguel|location de voitures?|voitures? de location|mietwagen|autovermietung|noleggio auto|autonoleggio|auto a noleggio|autoverhuur|huurauto'?s?|car hire|car rentals?|rental cars?|billetes de tren|trenes|passagens de trem|bilhetes de comboio|billets de train|bahntickets|zugtickets|z(\u00fc|ue)ge|biglietti (del )?treno|treni|treintickets|train tickets|cruceros|cruzeiros|croisi(\u00e8|e)res|crociere|kreuzfahrten?|cruisereizen|cheap cruises|cruise deals)\b/i;
  const TRAVEL_ROUTE = /^.{2,60}\s+(to|nach|naar)\s+.{2,60}$|^(de|desde|da|dal|von|van|from|du)\s+.{2,60}\s+(a|\u00e0|al|nach|naar|para|to|at\u00e9|hasta|vers|au)\s+.{2,60}$/i;
  const TRAVEL_IATA = /^[A-Z]{3}\s+(a|\u00e0|para|nach|naar|to|til|till|do|ad|[-\u2013\u2192])\s+[A-Z]{3}$/;
  const TRAVEL_TAIL = /\s(on|en|em|no|na|sur|auf|bei|su|op|p\u00e5|w|con|com|avec|mit|with)\s+(kayak|skyscanner|momondo|edreams|opodo|go ?voyages|lastminute(\.com)?|cheapflights|kiwi\.com|google flights|rumbo|logitravel|trainline|rentalcars(\.com)?|vueling|iberia|ryanair|easyjet)$/i;
  const TRAVEL_BRANDS = ['jet ?smart', 'sky airline', 'latam( airlines)?', 'avianca', 'aerol[i\u00ed]neas argentinas', 'aerom[e\u00e9]xico', 'volaris',
    'viva ?aerobus', 'copa airlines', 'flybondi', 'arajet', 'vueling', 'ryanair', 'easy ?jet', 'air europa', 'wizz ?air', 'transavia',
    'jetblue', 'iberia express', 'despegar(\\.com)?', 'decolar(\\.com)?', 'viajes falabella', 'almundo', 'turismo ?city', 'best ?day',
    'price ?travel', 'atr[a\u00e1]palo', 'destinia', 'logitravel', 'e ?dreams', 'opodo', 'go ?voyages', 'lastminute', 'travelgenio', 'muchoviaje'];
  const TRAVEL_BRAND = new RegExp(`^(?:${TRAVEL_BRANDS.join('|')})(?:\\s+(?:chile|argentina|per[u\u00fa]|colombia|m[e\u00e9]xico|brasil|brazil|espa[n\u00f1]a|spain|uruguay|paraguay|ecuador|bolivia|oficial|official))?$`, 'i');
  const TRAVEL_AGENCY = /^(viajes|viagens)\s+\S|\S\s+(viajes|viagens)$/i;
  const TRAVEL_AIRLINE = /\b(airlines|air lines|aerol[i\u00ed]neas|l[i\u00ed]neas a[e\u00e9]reas|linhas a[e\u00e9]reas)\b/i;
  function travelPageName(n) {
    const s = String(n || '').replace(/\s+/g, ' ').trim();
    if (!s) return false;
    if (TRAVEL_PACKAGE.test(s) || TRAVEL_IATA.test(s)) return true;
    if (LODGING_WORD.test(s)) return false;
    return TRAVEL_FLIGHT.test(s) || TRAVEL_OTHER.test(s) || TRAVEL_ROUTE.test(s) || TRAVEL_TAIL.test(s)
      || TRAVEL_BRAND.test(s) || TRAVEL_AGENCY.test(s) || TRAVEL_AIRLINE.test(s);
  }
  const NW = '(?![\\p{L}\\p{N}])';
  const STEP_WORDS = '(?:step|[\u00e9e]tape|etapa|paso|schritt|passo|stap|krok|etap|steg|langkah|b[\u01b0u][\u1edbo]c|ad[\u0131i]m|\u05e9\u05dc\u05d1|\u0448\u0430\u0433|\u044d\u0442\u0430\u043f|\u30b9\u30c6\u30c3\u30d7|\u624b\u9806|\ub2e8\uacc4|\u6b65\u9aa4|\u6b65\u9a5f)';
  const STEP_LEAD = new RegExp(`^${STEP_WORDS}\\s*\\d`, 'iu');
  const STEP_OF = new RegExp(`(?:^|[^\\p{L}])(?:${STEP_WORDS}|stage|phase|fase)\\s*\\d{1,2}\\s*(?:of|sur|de|von|di|van|z|av|dari|tr[\u00eae]n|/|\u0438\u0437|\u05de\u05ea\u05d5\u05da)\\s*\\d`, 'iu');
  const STEP_NUM_LEAD = /^(?:\d{1,2}\s*\.\s*ad[\u0131i]m|\d{1,2}\s*\ub2e8\uacc4|\u7b2c\s*[0-9\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341]{1,2}\s*\u6b65)/iu;
  const ROOM_ALONE = /^(?:(?:(?:hotel|your|our|my)\s+)?(?:rooms?|suites?)|su\u00edtes?|suiten|chambres?|zimmer|habitaci[o\u00f3]n(?:es)?|camer[ae]|quartos?|kamers?|kamar|pok[\u00f3o]j(?:e)?|odalar|ph[\u00f2o]ng|\u043d\u043e\u043c\u0435\u0440\u0430?|\u05d4?\u05d7\u05d3\u05e8(?:\u05d9\u05dd)?|\u05d7\u05d3\u05e8(?:\u05d9)? \u05de\u05dc\u05d5\u05df|chambres? d['\u2019]h[\u00f4o]tel|hotelzimmer|habitaci[o\u00f3]n(?:es)? de hotel|camer[ae] d['\u2019](?:albergo|hotel)|quartos? de hotel|hotelkamers?|pok[\u00f3o]j hotelowy|hotellrum|otel odas[\u0131i]|ph[\u00f2o]ng kh[\u00e1a]ch s[\u1ea1a]n|\u0433\u043e\u0441\u0442\u0438\u043d\u0438\u0447\u043d\u044b\u0439 \u043d\u043e\u043c\u0435\u0440|\u043d\u043e\u043c\u0435\u0440 \u0432 \u043e\u0442\u0435\u043b\u0435|\u043d\u043e\u043c\u0435\u0440\u0430? \u043e\u0442\u0435\u043b\u044f|\u05d7\u05d3\u05e8 \u05d1\u05de\u05dc\u05d5\u05df|\u5ba2\u5ba4|\u90e8\u5c4b|\u304a\u90e8\u5c4b|\u30db\u30c6\u30eb\u306e\u90e8\u5c4b|\uac1d\uc2e4|\ud638\ud154\s*\uac1d\uc2e4|\u623f\u95f4|\u5ba2\u623f|\u623f\u9593|\u9152\u5e97(?:\u5ba2\u623f|\u623f\u95f4)|\u98ef\u5e97\u5ba2\u623f)$/iu;
  const CTA_ALONE = /^(?:book(?:\s+now)?|reserve(?:\s+now)?|select|choose|compare|r[\u00e9e]server|r[\u00e9e]servez|comparer|reservar|comparar|(?:jetzt\s+)?buchen|reservieren|vergleichen|prenota(?:re)?|confronta|boek(?:\s+nu)?|reserveer|vergelijk|zarezerwuj|rezerwuj|por[\u00f3o]wnaj|boka(?:\s+nu)?|j[\u00e4a]mf[\u00f6o]r|rezervasyon|kar[\u015fs][\u0131i]la[\u015fs]t[\u0131i]r|pesan|bandingkan|\u0111\u1eb7t ph\u00f2ng|so s\u00e1nh|\u4e88\u7d04|\u4e88\u7d04\u3059\u308b|\u3054\u4e88\u7d04|\uc608\uc57d|\uc608\uc57d\ud558\uae30|\ube44\uad50|\u9884\u8ba2|\u9810\u8a02|\u9884\u5b9a|\u9810\u5b9a|\u6bd4\u8f83|\u6bd4\u8f03|\u05d4\u05d6\u05de\u05df|\u05d4\u05d6\u05de\u05d9\u05e0\u05d5|\u05d4\u05e9\u05d5\u05d5|\u05dc\u05d4\u05d6\u05de\u05e0\u05d4|\u0437\u0430\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c|\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u0442\u044c|\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435|\u0441\u0440\u0430\u0432\u043d\u0438\u0442\u044c)[.!]?$/iu;
  const CTA_LEADS = [
    /book\s+(?:your|a|an|now|online|direct(?:ly)?|with\s+us|today|here|this|my|the\s+(?:best|lowest))/u,
    /reserve\s+(?:your|a|an|now|online|today|here|this|my)/u,
    /(?:select|choose|pick)\s+(?:a|an|your|the|my)\s+(?:room|rate|stay|dates?|offer|package|bed|suite)s?/u,
    /compare/u, /(?:find|get|see|view|check)\s+(?:(?:the|our)\s+)?(?:best|lowest|cheapest|latest)\s+(?:price|rate|deal|offer)s?/u,
    /(?:check|view|see)\s+(?:(?:room\s+)?availability|(?:room\s+)?rates|prices)/u, /(?:best|lowest)\s+(?:price|rate)s?\s+guarantee(?:d)?/u,
    /make\s+a\s+(?:reservation|booking)/u, /(?:plan|start|complete|continue|customi[sz]e)\s+your\s+(?:stay|booking|reservation|trip)/u,
    /(?:r[\u00e9e]servez|r[\u00e9e]server|s[\u00e9e]lectionnez|s[\u00e9e]lectionner|choisissez|choisir|comparez|comparer|v[\u00e9e]rifiez|v[\u00e9e]rifier)/u,
    /(?:votre|vos)\s+(?:s[\u00e9e]jour|chambre|r[\u00e9e]servation|dates)/u, /meilleurs?\s+prix\s+garantis?/u,
    /(?:reserva|reserve|haz|realiza)\s+(?:tu|su|una?|ahora|ya|online|en\s+l[i\u00ed]nea|hoy|aqu[i\u00ed])/u, /reservar/u,
    /(?:selecciona|seleccione|seleccionar|elige|elija|elegir|escoge|escoja|escoger|compara|comparar)/u,
    /(?:tu|su)\s+(?:estancia|estad[i\u00ed]a|habitaci[o\u00f3]n|reserva)/u, /mejor\s+precio\s+garantizado/u, /(?:consulta|ver)\s+(?:la\s+)?disponibilidad/u,
    /(?:reserve|reserva)\s+(?:j[a\u00e1]|agora|sua|seu|a\s+sua|o\s+seu|online|um|uma|hoje|aqui)/u,
    /(?:selecione|selecionar|escolha|escolher)/u, /(?:sua|a\s+sua)\s+(?:estadia|estada|reserva|hospedagem)/u,
    /melhor\s+pre[\u00e7c]o\s+garantido/u, /(?:verificar|ver)\s+(?:a\s+)?disponibilidade/u,
    /jetzt\s+(?:buchen|reservieren|zimmer|preise)/u, /(?:buchen|reservieren|w[\u00e4a]hlen|vergleichen|finden|pr[\u00fcu]fen)\s+sie/u,
    /(?:zimmer|ein\s+zimmer|ihr\s+zimmer|preise|angebote|tarife)\s+(?:aus)?(?:w[\u00e4a]hlen|vergleichen|buchen)/u,
    /ihr(?:en)?\s+aufenthalt/u, /bestpreis(?:garantie)?/u, /verf[\u00fcu]gbarkeit\s+pr[\u00fcu]fen/u,
    /(?:prenota|prenotate|prenoti)\s+(?:ora|subito|online|adesso|qui|il|la|lo|un|una|tuo|tua|vostr[ao]|camera)/u, /prenotare/u,
    /(?:seleziona|selezionare|selezioni|scegli|scegliere|scelga|confronta|confrontare)/u, /verifica\s+(?:la\s+)?disponibilit[\u00e0a]/u,
    /(?:il\s+tuo|la\s+tua|il\s+vostro|la\s+vostra)\s+(?:soggiorno|camera|prenotazione)/u, /miglior\s+prezzo\s+garantito/u,
    /(?:boek|reserveer|kies|selecteer)\s+(?:nu|je|jouw|uw|een|de|het|direct|online|kamer|kamers)/u, /vergelijk/u,
    /(?:uw|je|jouw)\s+verblijf/u, /beschikbaarheid\s+(?:bekijken|controleren)/u,
    /(?:zarezerwuj|rezerwuj|wybierz|por[\u00f3o]wnaj|sprawd[\u017az])/u, /(?:tw[\u00f3o]j|wasz)\s+pobyt/u, /najlepsza\s+cena/u,
    /(?:boka|v[\u00e4a]lj)\s+(?:nu|din|ditt|dina|ett|en|rum|direkt|online|h[\u00e4a]r)/u, /j[\u00e4a]mf[\u00f6o]r/u, /(?:din|er)\s+vistelse/u,
    /(?:(?:hemen|[\u015fs]imdi)\s+)?rezervasyon\s+yap\p{L}*/u, /(?:hemen|[\u015fs]imdi)\s+(?:rezervasyon|rezerve|ay[\u0131i]rt)\p{L}*/u,
    /oda(?:n[\u0131i]z[\u0131i])?\s+se[\u00e7c]\p{L}*/u, /(?:fiyatlar[\u0131i]\s+)?kar[\u015fs][\u0131i]la[\u015fs]t[\u0131i]r\p{L}*/u, /(?:konaklaman[\u0131i]z|rezervasyonunuz)\p{L}*/u,
    /(?:pesan|booking|reservasi)\s+(?:sekarang|kamar|di\s+sini)/u, /pilih\s+(?:kamar|tanggal)/u, /bandingkan/u, /cek\s+ketersediaan/u,
    /(?:\u0111\u1eb7t|dat)\s+(?:ph\u00f2ng\s+)?(?:ngay|tr\u1ef1c\s+tuy\u1ebfn)/u, /ch\u1ecdn\s+(?:ph\u00f2ng|ng\u00e0y)/u, /so\s+s\u00e1nh/u, /ki\u1ec3m\s+tra\s+ph\u00f2ng\s+tr\u1ed1ng/u,
    /(?:\u05d4\u05d6\u05de\u05d9\u05e0\u05d5|\u05d4\u05d6\u05de\u05df|\u05dc\u05d4\u05d6\u05de\u05e0\u05d4)/u, /(?:\u05d1\u05d7\u05e8|\u05d1\u05d7\u05e8\u05d5|\u05d1\u05d7\u05d9\u05e8\u05ea)\s+(?:\u05d0\u05ea\s+)?\u05d4?(?:\u05d7\u05d3\u05e8|\u05d7\u05d3\u05e8\u05d9\u05dd|\u05ea\u05d0\u05e8\u05d9\u05db\u05d9\u05dd)/u, /\u05d4\u05e9\u05d5\u05d5/u,
    /(?:\u05d1\u05d3\u05e7\u05d5|\u05d1\u05d3\u05d5\u05e7|\u05d1\u05d3\u05d9\u05e7\u05ea)\s+(?:\u05d6\u05de\u05d9\u05e0\u05d5\u05ea|\u05de\u05d7\u05d9\u05e8\u05d9\u05dd)/u, /(?:\u05d4\u05e9\u05d4\u05d9\u05d9\u05d4|\u05d4\u05e9\u05d4\u05d5\u05ea|\u05d4\u05d4\u05d6\u05de\u05e0\u05d4)\s+\u05e9\u05dc\u05db\u05dd/u, /(?:\u05d4)?\u05de\u05d7\u05d9\u05e8\s+(?:\u05d4)?\u05e0\u05de\u05d5\u05da\s+\u05d1\u05d9\u05d5\u05ea\u05e8/u,
    /(?:\u0437\u0430\u0431\u0440\u043e\u043d\u0438\u0440(?:\u043e\u0432\u0430\u0442\u044c|\u0443\u0439\u0442\u0435)|\u0431\u0440\u043e\u043d\u0438\u0440(?:\u043e\u0432\u0430\u0442\u044c|\u0443\u0439\u0442\u0435)|\u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435|\u0432\u044b\u0431\u0440\u0430\u0442\u044c|\u0441\u0440\u0430\u0432\u043d\u0438\u0442\u0435|\u0441\u0440\u0430\u0432\u043d\u0438\u0442\u044c)/u, /(?:\u0432\u0430\u0448\u0435|\u0432\u0430\u0448)\s+(?:\u043f\u0440\u0435\u0431\u044b\u0432\u0430\u043d\u0438\u0435|\u043d\u043e\u043c\u0435\u0440)/u, /\u043b\u0443\u0447\u0448\u0430\u044f\s+\u0446\u0435\u043d\u0430/u,
    /(?:\u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c|\u043f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435)\s+(?:\u043d\u0430\u043b\u0438\u0447\u0438\u0435|\u0446\u0435\u043d\u044b|\u0434\u043e\u0441\u0442\u0443\u043f\u043d\u043e\u0441\u0442\u044c)/u, /\u0432\u044b\u0431\u043e\u0440\s+(?:\u043d\u043e\u043c\u0435\u0440\u0430|\u0434\u0430\u0442)/u, /(?:\u0432\u0430\u0448\u0430|\u0432\u0430\u0448\u0435)\s+(?:\u043f\u043e\u0435\u0437\u0434\u043a\u0430|\u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435)/u,
  ];
  const CTA_LEAD = new RegExp(`^(?:${CTA_LEADS.map((r) => r.source).join('|')})${NW}`, 'iu');
  const CTA_CJK = /^(?:\u4eca\u3059\u3050\u3054?\u4e88\u7d04|\u3054?\u4e88\u7d04(?:\u3059\u308b|\u3078\u9032\u3080|\u306f\u3053\u3061\u3089)|(?:\u304a?\u90e8\u5c4b|\u5ba2\u5ba4|\u30d7\u30e9\u30f3)(?:\u30bf\u30a4\u30d7)?\u3092?(?:\u9078\u629e|\u9078\u3076|\u9078\u3093\u3067)|\u6599\u91d1\u3092?\u6bd4\u8f03|\u7a7a\u5ba4\u3092?(?:\u78ba\u8a8d|\u691c\u7d22)|\uc9c0\uae08\s*\uc608\uc57d|\uc608\uc57d\ud558\uae30|\uac1d\uc2e4\s*\uc120\ud0dd|(?:\uac00\uaca9|\uc694\uae08)\s*\ube44\uad50|\ub0a0\uc9dc\s*\uc120\ud0dd|(?:\u7acb\u5373|\u9a6c\u4e0a|\u99ac\u4e0a|\u73b0\u5728|\u73fe\u5728)(?:\u9884\u8ba2|\u9810\u8a02|\u9884\u5b9a|\u9810\u5b9a)|(?:\u9009\u62e9|\u9078\u64c7)(?:\u623f\u95f4|\u623f\u9593|\u5ba2\u623f|\u623f\u578b|\u65e5\u671f)|(?:\u6bd4\u8f83|\u6bd4\u8f03)(?:\u4ef7\u683c|\u50f9\u683c))/u;
  const GLUE = /([\p{Ll}\d])(?=\p{Lu}\p{Ll})/gu;
  const stepLike = (t) => STEP_LEAD.test(t) || STEP_NUM_LEAD.test(t) || STEP_OF.test(t);
  const ctaLike = (t) => CTA_LEAD.test(t) || CTA_CJK.test(t);
  function pageCopyName(raw) {
    const s = decodeEntities(String(raw || '')).replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/\s+/g, ' ').trim()
      .replace(/^[\s"'\u201c\u201d\u2018\u2019\u00ab\u00bb\u2039\u203a\u2022\u00b7*>|:\u2013\u2014-]+/, '').trim();
    if (!s) return null;
    if (stepLike(s)) return 'step';
    if (ROOM_ALONE.test(s.replace(/[\s.!:]+$/, ''))) return 'room';
    const t = s.replace(/^\d{1,2}[.)]\s+/, '');
    if (CTA_ALONE.test(t) || ctaLike(t)) return 'cta';
    const parts = s.replace(GLUE, '$1\u0000').split('\u0000');
    for (const p of parts.slice(1)) {
      const q = p.trim();
      if (stepLike(q) || (/\s/.test(q) && ctaLike(q))) return 'glued';
    }
    return null;
  }
  function vetoedName(name) {
    const n = String(name || '');
    return /bot or not|are you a robot|access denied|just a moment|verify you|are you human|captcha|forbidden|page not found|^404\b|error|\bwe(['\u2019]re| are) sorry\b|^sorry\b|something went wrong|^oops\b|can['\u2019]t be reached/i.test(n)
      || /\bhotels? in\b|\bpropert(y|ies)\b|search results?|which property is best|book your|find (a |your )?hotel|cheap hotels|\bdeals\b|\d+\s*(hotels|properties|stays|results)|^(booking\.com|expedia|hotels\.com|agoda|kayak|priceline|trip\.com|tripadvisor|hotwire|orbitz)\s*[:|]/i.test(n)
      || NON_HOTEL_NAME.test(n.trim()) || CHECKOUT_NAME.test(n.trim()) || SITE_BRAND_LEAD.test(n.trim()) || SITE_EXACT.test(n.trim()) || SITE_DOMAIN.test(n.trim()) || SITE_NATIVE_LEAD.test(n.trim()) || OFFICIAL_SITE.test(n)
      || STEP_NAME.test(n.trim()) || CHAIN_BRAND.test(n.replace(/[\u00ae\u2122\u00a9]/g, '').trim()) || chainCompanyName(n)
      || /[!?\u00a1\u00bf\uff1f\uff01]/.test(n)
      || (/^.{2,60}\s+to\s+.{2,60}$/i.test(n.trim()) && !LODGING_WORD.test(n))
      || /\b(vacation|holiday) packages?\b|\bon (kayak|expedia|booking\.com|priceline|hotels\.com)$/i.test(n)
      || travelPageName(n);
  }
  let nameVia = 'page', nameLoc = null, nameCopy = false, nameAlt = null;
  const STICKY_KEY = 'ub_name';
  const STICKY_MS = 6 * 3600 * 1000;
  function tabStay() {
    const d = detectDates();
    if (d.hold || d.noStay) return null;
    let { ci, co } = d;
    const raw = pageAdultsRaw();
    let a = adultsOf(raw) || 2;
    try {
      if (!ci) ci = sessionStorage.getItem('ub_checkin');
      if (!co) co = sessionStorage.getItem('ub_checkout');
      if (!raw) { const s = sessionStorage.getItem('ub_adults'); if (s) a = parseInt(s, 10) || a; }
    } catch { }
    return ci && co ? { ci, co, a } : null;
  }
  function stickyRead() {
    try {
      const e = JSON.parse(sessionStorage.getItem(STICKY_KEY) || 'null');
      if (!e || typeof e !== 'object' || typeof e.n !== 'string' || typeof e.t !== 'number') return null;
      const now = Date.now();
      if (e.t > now + 60000 || now - e.t > STICKY_MS || e.h !== location.hostname) return null;
      if (!e.n.trim() || pageCopyName(e.n) || vetoedName(e.n)) return null;
      const s = tabStay();
      return s && s.ci === e.ci && s.co === e.co && s.a === e.a ? e : null;
    } catch { return null; }
  }
  function stickyWrite(query) {
    try {
      sessionStorage.setItem(STICKY_KEY, JSON.stringify({ n: query.hotelName, l: query.loc || null, ci: query.checkIn, co: query.checkOut, a: query.adults, h: location.hostname, t: Date.now() }));
    } catch { }
  }
  function pageStandIn(refused) {
    const no = String(refused || '').trim().toLowerCase();
    const fine = (c) => !!c && c.length >= 3 && c.length <= 80 && c.trim().toLowerCase() !== no && !pageCopyName(c) && !vetoedName(c);
    const lodging = (c) => (LODGING_WORD.test(c) || CHAIN_HEAD.test(plainName(c))) && plainName(c).replace(LODGING_WORD, '').replace(/[\s\p{P}\p{S}]+/gu, '').length >= 3;
    const ldRaw = jsonLdHotelName();
    const ld = cleanHotelName(ldRaw);
    if (fine(ld)) return withChainArea(withBrandTown(ld, [ldRaw, document.title]), [ldRaw]);
    const og = document.querySelector('meta[property="og:title"]');
    for (const raw of [og && og.content, document.title]) {
      for (const p of decodeEntities(String(raw || '')).split(/\s[\u2013\u2014|\u00b7-]\s|\|/)) {
        const c = cleanHotelName(p);
        if (fine(c) && lodging(c)) return c;
      }
    }
    const site = cleanHotelName((document.querySelector('meta[property="og:site_name"]') || {}).content);
    return fine(site) && lodging(site) ? site : null;
  }
  function standIn(name) {
    nameVia = 'page'; nameLoc = null; nameCopy = false;
    if (!name || !pageCopyName(name)) return name;
    const ldRaw = jsonLdHotelName();
    const ld = cleanHotelName(ldRaw);
    if (ld && ld.trim().toLowerCase() !== name.trim().toLowerCase() && !pageCopyName(ld) && !vetoedName(ld)) { nameVia = 'fallback'; return withChainArea(withBrandTown(ld, [ldRaw, document.title]), [ldRaw]); }
    const e = stickyRead();
    if (e) { nameVia = 'reused'; nameLoc = e.l || null; return e.n; }
    const alt = pageStandIn(name);
    if (alt) { nameVia = 'fallback'; return alt; }
    nameCopy = true;
    return null;
  }
  const SEARCH_ENGINES = [
    [/^search\.brave\.com$/i, /^\//], [/(^|\.)google\.[a-z.]{2,10}$/i, /^\/search\/?$/i], [/(^|\.)bing\.com$/i, /^\/(search|maps|travel)(\/|$)/i],
    [/(^|\.)duckduckgo\.com$/i, /^\/(html\/?|lite\/?)?$/i], [/(^|\.)search\.yahoo\.[a-z.]{2,10}$/i, /^\/(search|yhs\/search)/i],
    [/(^|\.)yandex\.[a-z.]{2,10}$/i, /^\/search(\/|$)/i], [/(^|\.)ecosia\.org$/i, /^\/search/i], [/(^|\.)qwant\.com$/i, /^\/(search)?$/i],
    [/(^|\.)startpage\.com$/i, /^\/(do|sp)\/search/i], [/(^|\.)baidu\.com$/i, /^\/s$/i], [/^search\.naver\.com$/i, /^\//],
  ];
  function isSearchEnginePage() {
    try {
      const h = String(location.hostname || ''), p = String(location.pathname || '/');
      return SEARCH_ENGINES.some(([hr, pr]) => hr.test(h) && pr.test(p));
    } catch { return false; }
  }
  const LISTING_INTL = new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:${[
    'h[o\u00f4]tels\\s+(?:pas\\s+chers?|bon\\s+march[\u00e9e]s?|[\u00e0a]|en|au|aux|dans|pr[e\u00e8]s\\s+d)',
    'hoteles\\s+(?:baratos|econ[o\u00f3]micos|en|cerca\\s+de)',
    'hot[e\u00e9]is\\s+(?:baratos|econ[o\u00f4]micos|em|no|na|nos|perto\\s+d)',
    'alberghi\\s+(?:economici|a|in|vicino)', 'hotel\\s+economici',
    'g[\u00fcu]nstige\\s+hotels', 'hotels\\s+(?:bei|nahe)',
    'goedkope\\s+hotels', 'tanie\\s+hotele', 'hotele\\s+w', 'billiga\\s+hotell', 'ucuz\\s+oteller', 'hotel\\s+murah',
    'kh[\u00e1a]ch\\s+s[\u1ea1a]n\\s+gi[\u00e1a]\\s+r[\u1ebbe]',
    '\\d{2,}[\\d.,\\s]*\\s*(?:h\u00f4tels|hoteles|hot[e\u00e9]is|alberghi|hotele|oteller|h[\u00e9e]bergements|alojamientos|unterk[\u00fcu]nfte|[\u00e9e]tablissements)',
  ].join('|')})${NW}`, 'iu');
  const OTHER_TOOL = /^(?:directo (?:tech(?: inc\.?)?|select)|pricebuddy|triprice|planejador de roteiro(?: ia)?|wizz)$/iu;
  const PAGE_LABELS = [/^title of\s/i, /\bpage[ _-]?title\b/i, /^[a-z0-9]+(?:[-.][a-z0-9]+)*_[a-z0-9_.-]+$/, /\$\{[^}]*\}/, OTHER_TOOL,
    /^(?:map view|list view|contact|contact us|search|offres|cobran\u00e7a|excellent location)$/iu,
    /^(?:listado de )?(?:hospedagens|alojamientos)$|^vacation rentals(?: in .{2,40})?$|^short-term leases? in .{2,40}$|\sshort-term lease$|^(?:.{2,40} )?all lodging and accommodation$|^(?:rooms & dorms|events & activities) in .{2,40}$/iu,
    /^[\p{L}'\u2019. -]{2,30} chains?$/iu,
    new RegExp(`(?:^|[^\\p{L}\\p{N}])(?:e-?sim|(?:concert|music) tickets|tour dates|rent a car)${NW}|\u03b5\u03bd\u03bf\u03b9\u03ba\u03af\u03b1\u03c3\u03b7 \u03b1\u03c5\u03c4\u03bf\u03ba\u03b9\u03bd\u03ae\u03c4\u03c9\u03bd`, 'iu'),
    /^(?:free (?:walking )?tours?|(?:tours?|visitas?|visites?) (?:gratuit(?:[oaie]|[oae]s)?|gr[\u00e1a]tis|guiad[ao]s?|guid[\u00e9e]es?|guidat[ae])|kostenlose (?:stadt)?(?:tour|f\u00fchrung)(?:en)?|(?:as |las |los |les |le |i |the )?(?:melhores|mejores|meilleure?s|migliori|best) (?:excurs[\u00f5o]es|excursiones|excursions|escursioni|tours?)|(?:die )?besten (?:ausfl\u00fcge|touren)|(?:concerto|concierto|concert) (?:de |di |d['\u2019] ?)?(?:[\u00f3o]p[\u00e9e]ra|lirico)|opernkonzert|opera concert)(?![\p{L}\p{N}])/iu,
    /^(?:suchergebnisse?|r\u00e9sultats? de (?:la )?recherche|resultados? de (?:la )?b\u00fasqueda|resultados? da (?:pesquisa|busca)|risultati (?:di|della) ricerca|zoekresultaten|wyniki wyszukiwania|s\u00f6kresultat|s\u00f8geresultater|s\u00f8keresultater|hakutulokset|v\u00fdsledky (?:vyhled\u00e1v\u00e1n\u00ed|hled\u00e1n\u00ed)|keres\u00e9si eredm\u00e9nyek|rezultatele c\u0103ut\u0103rii|arama sonu\u00e7lar\u0131|\u03b1\u03c0\u03bf\u03c4\u03b5\u03bb\u03ad\u03c3\u03bc\u03b1\u03c4\u03b1 \u03b1\u03bd\u03b1\u03b6\u03ae\u03c4\u03b7\u03c3\u03b7\u03c2|\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u044b \u043f\u043e\u0438\u0441\u043a\u0430|\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0438 \u043f\u043e\u0448\u0443\u043a\u0443|\u05ea\u05d5\u05e6\u05d0\u05d5\u05ea \u05d7\u05d9\u05e4\u05d5\u05e9|\u0646\u062a\u0627\u0626\u062c \u0627\u0644\u0628\u062d\u062b|\u691c\u7d22\u7d50\u679c|\uac80\uc0c9 ?\uacb0\uacfc|\u641c\u7d22\u7ed3\u679c|\u641c[\u5c0b\u7d22]\u7d50\u679c|\u0e1c\u0e25\u0e01\u0e32\u0e23\u0e04\u0e49\u0e19\u0e2b\u0e32|k\u1ebft qu\u1ea3 t\u00ecm ki\u1ebfm|hasil pencarian)(?![\p{L}\p{N}])/iu,
    /^(?:kontakt|kontakta oss|kontakt oss|contactez[- ]nous|nous contacter|contacto|cont\u00e1ctenos|contato|contacte-nos|fale conosco|contatti|contattaci|yhteystiedot|kapcsolat|[i\u0130]leti\u015fim|bize ula\u015f\u0131n|\u03b5\u03c0\u03b9\u03ba\u03bf\u03b9\u03bd\u03c9\u03bd\u03af\u03b1|\u043a\u043e\u043d\u0442\u0430\u043a\u0442\u044b|\u043a\u043e\u043d\u0442\u0430\u043a\u0442\u0438|\u05e6\u05d5\u05e8 \u05e7\u05e9\u05e8|\u05e6\u05e8\u05d5 \u05e7\u05e9\u05e8|\u0627\u062a\u0635\u0644 \u0628\u0646\u0627|\u304a\u554f\u3044?\u5408\u308f?\u305b|\ubb38\uc758\ud558\uae30|\u8054\u7cfb\u6211\u4eec|\u806f\u7d61\u6211\u5011|\u0e15\u0e34\u0e14\u0e15\u0e48\u0e2d\u0e40\u0e23\u0e32|li\u00ean h\u1ec7|hubungi kami)$/iu,
    /(?:^|[^\p{L}\p{N}])h\u00f4tels[- ]clubs$|^.{2,40} otelleri$|^\d{1,4}(?: \d{1,4})+$/iu];
  const COMPARE_TITLE = /^(?:hotel price comparison|hotel[- ]?preisvergleich|hotelvergleich|comparateur (?:de prix )?(?:d['\u2019]h\u00f4tels?|h\u00f4tels?)|comparador (?:de precios )?de hoteles|comparador (?:de pre\u00e7os )?de hot\u00e9is|confronto prezzi hotel|comparatore (?:di )?(?:prezzi )?hotel|hotelprijzen vergelijken|por\u00f3wnywarka (?:cen )?hoteli|otel fiyat kar\u015f\u0131la\u015ft\u0131rma|\u0441\u0440\u0430\u0432\u043d\u0435\u043d\u0438\u0435 \u0446\u0435\u043d \u043d\u0430 \u043e\u0442\u0435\u043b\u0438|\u30db\u30c6\u30eb(?:\u6599\u91d1)?\u6bd4\u8f03|\ud638\ud154 ?(?:\uac00\uaca9 ?)?\ube44\uad50|\u9152\u5e97(?:\u4ef7\u683c)?\u6bd4\u8f83|\u98ef\u5e97\u6bd4\u50f9)$/iu;
  function noHotelName(name) {
    const s = String(name || '').replace(/\s+/g, ' ').trim();
    return !!s && (COMPARE_TITLE.test(s) || (!LODGING_WORD.test(s) && PAGE_LABELS.some((re) => re.test(s))));
  }
  const squash = (s) => decodeEntities(String(s || '')).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  function siteOwnName(name) {
    const n = squash(name);
    if (n.length < 3 || LODGING_WORD.test(name) || CHAIN_HEAD.test(plainName(name))) return false;
    if (bookingSite() || pageSiteKey() || chainPage() || enginePage() || isKnownHotelDetailUrl() || isHiltonRoomsStep() || jsonLdHotelName()) return false;
    const meta = (sel) => (document.querySelector(sel) || {}).content;
    const says = [document.title, meta('meta[property="og:title"]'), meta('meta[property="og:site_name"]'), meta('meta[property="og:description"]'), meta('meta[name="description"]')];
    if (says.some((s) => s && LODGING_WORD.test(decodeEntities(String(s))))) return false;
    for (const s of [meta('meta[property="og:site_name"]'), meta('meta[name="application-name"]'), meta('meta[name="apple-mobile-web-app-title"]')]) {
      if (s && squash(s) === n) return true;
    }
    return String(location.hostname || '').toLowerCase().split('.').some((l) => l.length >= 3 && l.replace(/-/g, '') === n);
  }
  const pageTitles = () => `${(document.querySelector('meta[property="og:title"]') || {}).content || ''} \u2014 ${document.title || ''} \u2014 ${h1Text() || ''}`;
  function notHotelPage(name, allowWeak) {
    try {
      if (isSearchEnginePage()) return 'search';
      if (LISTING_INTL.test(String(name || '')) || (!allowWeak && !chainPage() && LISTING_INTL.test(pageTitles()))) return 'list';
      if (noHotelName(name)) return 'label';
      if (siteOwnName(name)) return 'site';
    } catch { }
    return null;
  }
  function ownH1() {
    try {
      const own = document.querySelector('[data-stid="content-hotel-title"] h1');
      if (own && String(own.textContent || '').trim()) return own;
      const all = Array.from(document.querySelectorAll('h1')).filter((h) => !OTHER_TOOL.test(String(h.textContent || '').replace(/\s+/g, ' ').trim())).slice(0, 20);
      if (all.length < 2) return all[0] || null;
      const og = document.querySelector('meta[property="og:title"]');
      const head = squash(`${document.title || ''} ${(og && og.content) || ''}`);
      return all.find((h) => { const s = squash(cleanHotelName(h.textContent)); return s.length >= 3 && head.includes(s); }) || all[0];
    } catch { return document.querySelector('h1'); }
  }
  function h1Text() { const h = ownH1(); return h ? h.textContent : undefined; }
  let notHotel = false;
  const LODGING_ALL = new RegExp(LODGING_WORD.source, 'gi');
  function heldWithPageText(rawOg, ld) {
    try {
      let o = nameHead(rawOg || '').replace(/\s+/g, ' ');
      const lead = o.match(TT_LEAD);
      if (lead && TELL.test(lead[1])) o = o.slice(lead[0].length);
      const n = String(ld || '').replace(/\s+/g, ' ').trim();
      if (!n || o.length <= n.length) return false;
      if (ttLetters(n.replace(LODGING_ALL, '')) < 3 || CHAIN_BARE.test(plainName(n)) || BRAND_TOWN.test(plainName(n)) || vetoedName(n) || pageCopyName(n)) return false;
      const at = o.toLowerCase().indexOf(n.toLowerCase());
      if (at < 0) return false;
      const W = /[\p{L}\p{N}]/u;
      const pre = o.slice(0, at), post = o.slice(at + n.length);
      if ((pre && W.test(pre.slice(-1)) && W.test(n[0])) || (post && W.test(post[0]) && W.test(n.slice(-1)))) return false;
      if (pre.trim() && !/^\s*\p{Script=Hangul}{1,12}\uc758\s+$/u.test(pre)) return false;
      if (!post.trim()) return !!pre.trim();
      return /^\s*[:\uff1a.\u3002,\uff0c\u3001;(\uff08\[\u3010]/u.test(post) || TELL.test(post);
    } catch { return false; }
  }
  function getHotelName(allowWeak) {
    const chain = chainPage();
    const og = document.querySelector('meta[property="og:title"]');
    const ogName = cleanHotelName(og && og.content);
    const ldRaw = jsonLdHotelName();
    const ldName = cleanHotelName(ldRaw);
    let name = ogName || ldName;
    const parts = (raw) => decodeEntities(String(raw || '')).split(/\s[\u2013|\u00b7-]\s|,/).map((s) => s.trim().toLowerCase()).filter(Boolean);
    if (ogName && ldName && ldName !== ogName) {
      if (parts(ldRaw).includes(ogName.toLowerCase())) name = ogName;
      else if (parts(og.content).includes(ldName.toLowerCase())) name = ldName;
      else if (ldName.length > ogName.length || ldName.toLowerCase().includes(ogName.toLowerCase())) name = ldName;
      else if (ogName.toLowerCase().startsWith(`${ldName.toLowerCase()} (`) && /\)$/.test(ogName)) name = ldName;
      else if (ogName.toLowerCase().startsWith(`${ldName.toLowerCase()}:`)) name = ldName;
      else if (ogName.toLowerCase().startsWith(ldName.toLowerCase()) && /^\s*[\u3001\uff0c\uff1a\uff08]/.test(ogName.slice(ldName.length))) name = ldName;
      else if (heldWithPageText(og.content, ldName)) name = ldName;
    }
    const chainName = chainHotelName(chain);
    if (chainName) name = chainName;
    const engineName = !chainName ? engineHotelName(enginePage()) : null;
    if (engineName) name = cleanHotelName(engineName);
    if (!chainName && !engineName && expediaFamilyDetail()) {
      const h1Name = cleanHotelName(h1Text());
      if (h1Name) name = h1Name;
    }
    const siteNamed = (n) => !!n && (NON_HOTEL_NAME.test(n.trim()) || SITE_BRAND_LEAD.test(n.trim()) || SITE_EXACT.test(n.trim()) || SITE_DOMAIN.test(n.trim()) || SITE_NATIVE_LEAD.test(n.trim()) || OFFICIAL_SITE.test(n));
    if (name && siteNamed(name) && isKnownHotelDetailUrl()) name = null;
    if (name && og && /\bon kayak\b/i.test(og.content || '') && isKnownHotelDetailUrl()) name = null;
    if (!name && isHiltonRoomsStep()) {
      const m = String(document.title || '').match(/^\s*available rooms\s*[-\u2013|]\s*(.{3,80})$/i);
      if (m) name = decodeEntities(m[1]).trim();
    }
    if (!name && (allowWeak || isKnownHotelDetailUrl())) {
      name = cleanHotelName(h1Text()) || cleanHotelName(document.title);
    }
    const latinRaw = name && !chainName && !engineName && OTHER_SCRIPT.test(name) ? bookingLatinName() : null;
    if (latinRaw) name = latinRaw.split(',')[0].trim().slice(0, 80) || name;
    if (name && !chainName) name = withBrandTown(name, [latinRaw, ldRaw, og && og.content, h1Text(), document.title]);
    if (name && !chainName) name = withChainArea(name, [latinRaw, ldRaw, h1Text()]);
    if (name && vetoedName(name)) name = null;
    if (name && !allowWeak) {
      if (/^\/(flights?|packages?|cars?|trains?|cruises?)(\/|$)/i.test(location.pathname) || /\/travel\/(flights|explore)\b/i.test(location.pathname)) {
        name = null;
      }
      const pageSig = `${document.title || ''} \u2014 ${document.querySelector('h1')?.textContent || ''}`;
      if (!chain && /\bhotels? in\b|\bsearch results?\b|\d+\s*(hotels|properties|stays|results)\b|properties found|which property is best/i.test(pageSig)) {
        name = null;
      }
      if (name && !isKnownHotelDetailUrl()) {
        const rawTitle = `${(og && og.content) || ''} \u2014 ${document.title || ''}`;
        if (/\b\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\s*[\u2013\u2014-]\s*\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/.test(rawTitle)) {
          name = null;
        }
      }
      if (name && /kayak\./i.test(location.hostname) && /\/hotels\/[^/]*-c\d+/.test(location.pathname) && !/-h\d+/.test(location.pathname)) {
        name = null;
      }
    }
    const out = standIn(name);
    notHotel = false;
    if (out && notHotelPage(out, allowWeak)) { notHotel = true; nameVia = 'page'; nameLoc = null; nameAlt = null; return null; }
    nameAlt = out && nameVia === 'page' && !latinRaw && !chainName && !engineName && OTHER_SCRIPT.test(out) ? bookingAltName() : null;
    return out;
  }
  function expediaFamilyDetail() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/(^|\.)(expedia|hotwire|orbitz|travelocity|wotif|ebookers|cheaptickets)\./i.test(h) && /\.h\d+\.[A-Za-z][A-Za-z-]{2,40}\/?$/.test(p)) return true;
      return /(^|\.)(hotels|hoteis|hoteles)\.com$/i.test(h) && /\/ho\d+/i.test(p);
    } catch { return false; }
  }
  const EXP_FIELD_WAIT_MS = 2500;
  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const WDAY = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
  function expediaLabelStay(label) {
    const m = String(label || '').replace(/\s+/g, ' ').match(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*,? (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2}) ?[-\u2013] ?(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*,? (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2})\b/i);
    if (!m) return null;
    const ymd = (d) => d.toISOString().slice(0, 10);
    const now = new Date();
    const yesterday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - 86400000;
    for (const y of [now.getFullYear(), now.getFullYear() + 1]) {
      const a = new Date(Date.UTC(y, MON[m[2].toLowerCase().slice(0, 3)], +m[3]));
      if (a.getTime() < yesterday || a.getUTCDate() !== +m[3] || a.getUTCDay() !== WDAY[m[1].toLowerCase().slice(0, 3)]) continue;
      for (const y2 of [y, y + 1]) {
        const b = new Date(Date.UTC(y2, MON[m[5].toLowerCase().slice(0, 3)], +m[6]));
        const nights = (b - a) / 86400000;
        if (b.getUTCDate() === +m[6] && b.getUTCDay() === WDAY[m[4].toLowerCase().slice(0, 3)] && nights >= 1 && nights <= 45) return { ci: ymd(a), co: ymd(b) };
      }
    }
    return null;
  }
  function expediaPairStay() {
    const a = document.querySelector('[data-stid^="uitk-date-selector-input1"]');
    const b = document.querySelector('[data-stid^="uitk-date-selector-input2"]');
    if (!a || !b || a.getAttribute('name') === 'EGDSDateRange-date-selector-trigger') return null;
    const md = (el) => {
      const t = String(el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ');
      let m = t.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2})\b/i);
      if (m) return { mo: MON[m[1].toLowerCase()], d: +m[2] };
      m = t.match(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/i);
      return m ? { mo: MON[m[2].toLowerCase()], d: +m[1] } : null;
    };
    const s = md(a), e = md(b);
    if (!s || !e) return null;
    const pad = (n) => String(n).padStart(2, '0');
    const aci = normalizeDate(getParam(['chkin', 'startDate'])), aco = normalizeDate(getParam(['chkout', 'endDate']));
    if (aci && aco && aci.slice(5) === `${pad(s.mo + 1)}-${pad(s.d)}` && aco.slice(5) === `${pad(e.mo + 1)}-${pad(e.d)}`) return { ci: aci, co: aco };
    const ymd = (x) => x.toISOString().slice(0, 10);
    const now = new Date();
    const yesterday = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - 86400000;
    for (const y of [now.getFullYear(), now.getFullYear() + 1]) {
      const ci = new Date(Date.UTC(y, s.mo, s.d));
      if (ci.getUTCDate() !== s.d || ci.getTime() < yesterday) continue;
      for (const y2 of [y, y + 1]) {
        const co = new Date(Date.UTC(y2, e.mo, e.d));
        const nights = (co - ci) / 86400000;
        if (co.getUTCDate() === e.d && nights >= 1 && nights <= 45) return { ci: ymd(ci), co: ymd(co) };
      }
      return null;
    }
    return null;
  }
  function expediaPageStay() {
    try {
      const iso = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '').trim()) ? String(v).trim() : null);
      const s = document.querySelector('input[data-stid="EGDSDateRangePicker-StartDate"], input[name^="EGDSDateRangePicker-StartDate"]');
      const e = document.querySelector('input[data-stid="EGDSDateRangePicker-EndDate"], input[name^="EGDSDateRangePicker-EndDate"]');
      const ci = iso(s && s.value), co = iso(e && e.value);
      if (ci && co && co > ci && normalizeDate(ci) === ci && normalizeDate(co) === co) return { state: 'ok', ci, co };
      const trig = document.querySelector('button[name="EGDSDateRange-date-selector-trigger"], [data-stid^="uitk-date-selector-input1"]');
      const fromLabel = trig ? expediaLabelStay(trig.getAttribute('aria-label') || trig.textContent) : null;
      if (fromLabel) return { state: 'ok', ...fromLabel };
      const pair = s || e ? null : expediaPairStay();
      if (pair) return { state: 'ok', ...pair };
      if (s || e || trig) return { state: 'unreadable' };
      let since = Infinity;
      try {
        const n = typeof performance.getEntriesByType === 'function' ? performance.getEntriesByType('navigation')[0] : null;
        const dcl = n && n.domContentLoadedEventEnd > 0 ? n.domContentLoadedEventEnd : 0;
        since = performance.now() - dcl;
      } catch { }
      return { state: since < EXP_FIELD_WAIT_MS ? 'wait' : 'none' };
    } catch { return { state: 'none' }; }
  }
  function expediaStayKey() {
    if (!expediaFamilyDetail()) return '';
    const p = expediaPageStay();
    return p.state === 'ok' ? `${p.ci}|${p.co}` : '';
  }
  const EXP_SETTLE_MS = 5000;
  let expBase = null;
  function msSinceDcl() {
    try {
      const n = typeof performance.getEntriesByType === 'function' ? performance.getEntriesByType('navigation')[0] : null;
      if (!n) return Infinity;
      const dcl = n.domContentLoadedEventEnd > 0 ? n.domContentLoadedEventEnd : 0;
      return performance.now() - dcl;
    } catch { return Infinity; }
  }
  function expediaPickedStay() {
    const ps = expediaPageStay();
    if (ps.state !== 'ok') return null;
    const key = `${ps.ci}|${ps.co}`, path = location.pathname;
    if (!expBase || expBase.path !== path) { expBase = { path, key, picked: false }; return null; }
    if (!expBase.picked) {
      if (key === expBase.key) return null;
      if (msSinceDcl() < EXP_SETTLE_MS) { expBase.key = key; return null; }
      expBase.picked = true;
    }
    return { ci: ps.ci, co: ps.co };
  }
  function detectDates() {
    const rawCi = getParam(['checkin', 'chkin', 'startDate', 'checkIn', 'check_in', 'd1', 'arrival', 'arrivalDate', 'in', 'fromDate', 'checkinDate', 'checkInDate', 'dateIn', 'datein', 'arrive']);
    const rawCo = getParam(['checkout', 'chkout', 'endDate', 'checkOut', 'check_out', 'd2', 'departure', 'departureDate', 'out', 'toDate', 'checkoutDate', 'checkOutDate', 'dateOut', 'dateout', 'depart']);
    const slash = slashStay(rawCi, rawCo);
    let ci = slash ? slash.ci : normalizeDate(rawCi);
    let co = slash ? slash.co : normalizeDate(rawCo);
    if ((!ci || !co) && expediaFamilyDetail()) {
      const pick = expediaPickedStay();
      return pick ? { ci: pick.ci, co: pick.co } : { ci: null, co: null, noStay: true };
    }
    if (ci && co && expediaFamilyDetail()) {
      const ps = expediaPageStay();
      if (ps.state === 'ok') return { ci: ps.ci, co: ps.co };
      if (ps.state === 'wait' || ps.state === 'unreadable') return { ci: null, co: null, hold: true };
    }
    if ((!ci || !co) && chainPage() === 'marriott-rates') {
      ci = ci || normalizeDate(marriottLayer('search_date_check_in'));
      co = co || normalizeDate(marriottLayer('search_date_check_out'));
    }
    if (!ci || !co) {
      const isos = (location.pathname.match(/\d{4}-\d{2}-\d{2}/g) || []);
      if (isos.length >= 2) { ci = ci || normalizeDate(isos[0]); co = co || normalizeDate(isos[1]); }
    }
    if (!ci || !co) {
      const ihg = (d, my) => {
        const dd = parseInt(d || '', 10), m = String(my || '').match(/^(\d{1,2})(\d{4})$/);
        if (!m || !(dd >= 1 && dd <= 31)) return null;
        const mon = parseInt(m[1], 10) + 1;
        if (!(mon >= 1 && mon <= 12)) return null;
        return normalizeDate(`${m[2]}-${String(mon).padStart(2, '0')}-${String(dd).padStart(2, '0')}`);
      };
      const a = ihg(getParam(['qCiD']), getParam(['qCiMy'])), b = ihg(getParam(['qCoD']), getParam(['qCoMy']));
      if (a && b && b > a) { ci = ci || a; co = co || b; }
    }
    if (!ci || !co) {
      const m = location.pathname.match(/\/from\/(\d{4})(\d{2})(\d{2})\/to\/(\d{4})(\d{2})(\d{2})(\/|$)/i);
      if (m) { ci = ci || normalizeDate(`${m[1]}-${m[2]}-${m[3]}`); co = co || normalizeDate(`${m[4]}-${m[5]}-${m[6]}`); }
    }
    if (!ci || !co) {
      for (const j of jsonLdBlocks()) {
        const cin = j.checkinDate || (j.reservationFor && j.reservationFor.checkinDate);
        const cout = j.checkoutDate || (j.reservationFor && j.reservationFor.checkoutDate);
        if (cin && cout) { ci = ci || normalizeDate(String(cin)); co = co || normalizeDate(String(cout)); break; }
      }
    }
    if ((!ci || !co) && /(^|\.)booking\.com$/i.test(location.hostname)) {
      const f = document.querySelector('form#top-book');
      const d = normalizeDate(f && f.querySelector('input[name="checkin"]') && f.querySelector('input[name="checkin"]').value);
      const n = parseInt((f && f.querySelector('input[name="interval"]') && f.querySelector('input[name="interval"]').value) || '', 10);
      if (d && d >= new Date().toISOString().slice(0, 10) && Number.isInteger(n) && n >= 1 && n <= 45) {
        ci = ci || d;
        co = co || new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
      }
    }
    if (!ci || !co) {
      const today = new Date().toISOString().slice(0, 10);
      const vals = [...new Set([...document.querySelectorAll('input[type="date"]')]
        .filter((i) => !(i.closest && i.closest('#underbook-banner, #underbook-tip')))
        .map((i) => normalizeDate(i.value)).filter(Boolean).filter((d) => d >= today))].sort();
      for (let i = 0; i < vals.length - 1 && (!ci || !co); i++) {
        const gapDays = (Date.parse(vals[i + 1]) - Date.parse(vals[i])) / 86400000;
        if (gapDays >= 1 && gapDays <= 45) { ci = ci || vals[i]; co = co || vals[i + 1]; }
      }
    }
    if (ci && !co) {
      const losRaw = getParam(['los', 'LOS', 'nights']);
      const n = losRaw ? parseInt(losRaw, 10) : NaN;
      if (Number.isInteger(n) && n >= 1 && n <= 45) {
        co = new Date(Date.parse(ci + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
      }
    }
    if (ci && co && co <= ci) return { ci: null, co: null, zero: true };
    return { ci, co };
  }
  function pageAdultsRaw() {
    let adultsRaw = getParam(['group_adults', 'adults', 'rm1', 'guests', 'numAdults', 'adult', 'numberOfAdults', 'numAdultsPerRoom', 'room1NumAdults', 'qAdlt', 'items[0][adults]']);
    if (!adultsRaw) adultsRaw = marriottLayer('res_num_adults');
    if (adultsRaw && /^a(,a)*(,\d{1,2})*$/i.test(String(adultsRaw).trim())) adultsRaw = String(String(adultsRaw).match(/a/gi).length);
    if (!adultsRaw) {
      const pm = location.pathname.match(/\/adults\/(\d{1,2})(?=[/;]|$)|\/(\d{1,2})adults(?=[/;]|$)/i);
      if (pm) adultsRaw = pm[1] || pm[2];
    }
    return adultsRaw || null;
  }
  function adultsOf(adultsRaw) {
    if (!adultsRaw) return null;
    const m = String(adultsRaw).match(/a?(\d+)/);
    const n = m ? parseInt(m[1], 10) : NaN;
    return n >= 1 && n <= 30 ? n : null;
  }
  const QUERY_NAME = new WeakMap();
  function extractQuery(stay = null) {
    const hotelName = getHotelName(FORCE);
    const via = nameVia, viaLoc = nameLoc, alt = via === 'page' ? nameAlt : null;
    const dates = stay ? { ci: stay.ci, co: stay.co } : detectDates();
    let { ci: checkIn, co: checkOut } = dates;
    if (dates.hold || dates.noStay) { lastExtract = { hotelName, checkIn: null, checkOut: null }; return null; }
    const adultsRaw = pageAdultsRaw();
    let adults = adultsOf(adultsRaw) || 2;
    try {
      if (stay) {
        if (Number.isInteger(stay.adults) && stay.adults >= 1 && stay.adults <= 30) adults = stay.adults;
      } else {
        if (checkIn) sessionStorage.setItem('ub_checkin', checkIn);
        else checkIn = sessionStorage.getItem('ub_checkin');
        if (checkOut) sessionStorage.setItem('ub_checkout', checkOut);
        else checkOut = sessionStorage.getItem('ub_checkout');
        if (adultsRaw) sessionStorage.setItem('ub_adults', String(adults));
        else {
          const s = sessionStorage.getItem('ub_adults');
          if (s) adults = parseInt(s, 10) || adults;
        }
      }
    } catch { }
    if (!hotelName || !checkIn || !checkOut) {
      lastExtract = { hotelName, checkIn, checkOut };
      return null;
    }
    const { gl, currency: localeCurrency } = enginePage() ? (navLocale(navigator.languages, navigator.language) || { gl: 'us', currency: 'USD' }) : detectLocale();
    const currency = pageCurrency() || localeCurrency;
    const loc = (via === 'reused' && viaLoc) || engineTown(enginePage(), hotelName) || engineTownOk(marriottLayer('prop_address_city'), hotelName) || getHotelTown(hotelName);
    const pageRaw = pageCurrency(true);
    const curOff = !!pageRaw && !CUR_OK.test(pageRaw) && currency !== pageRaw;
    const q = { hotelName, checkIn, checkOut, adults, gl, currency, ...(loc ? { loc } : {}), ...(alt ? { alt } : {}), ...(curOff ? { curOff: true } : {}) };
    QUERY_NAME.set(q, { via, card: !!stay });
    return q;
  }
  function resolvedKey() {
    const q = extractQuery();
    if (!q) return null;
    return `${(cleanHotelName(q.hotelName) || '').toLowerCase()}|${q.checkIn}|${q.checkOut}`;
  }
  const TLD_LOCALE = [
    ['.co.uk', 'gb', 'GBP'], ['.com.br', 'br', 'BRL'], ['.com.au', 'au', 'AUD'],
    ['.co.jp', 'jp', 'JPY'], ['.com.mx', 'mx', 'MXN'], ['.com.tr', 'tr', 'TRY'],
    ['.co.th', 'th', 'THB'], ['.de', 'de', 'EUR'], ['.fr', 'fr', 'EUR'],
    ['.it', 'it', 'EUR'], ['.es', 'es', 'EUR'], ['.in', 'in', 'INR'],
    ['.ca', 'ca', 'CAD'], ['.nl', 'nl', 'EUR'], ['.pl', 'pl', 'PLN'],
    ['.ae', 'ae', 'AED'], ['.sg', 'sg', 'SGD'],
    ['.co.il', 'il', 'ILS'], ['.cz', 'cz', 'CZK'], ['.hu', 'hu', 'HUF'], ['.ro', 'ro', 'RON'], ['.dk', 'dk', 'DKK'],
    ['.no', 'no', 'NOK'], ['.se', 'se', 'SEK'], ['.ch', 'ch', 'CHF'], ['.com.my', 'my', 'MYR'], ['.co.kr', 'kr', 'KRW'],
    ['.co.id', 'id', 'IDR'], ['.vn', 'vn', 'VND'], ['.com.tw', 'tw', 'TWD'], ['.com.hk', 'hk', 'HKD'], ['.sa', 'sa', 'SAR'],
    ['.ma', 'ma', 'MAD'], ['.qa', 'qa', 'QAR'], ['.co.nz', 'nz', 'NZD'], ['.co.za', 'za', 'ZAR'], ['.com.ph', 'ph', 'PHP'], ['.com.co', 'co', 'COP'], ['.cl', 'cl', 'CLP'],
  ];
  const GL_CURRENCY = { us: 'USD', gb: 'GBP', de: 'EUR', fr: 'EUR', it: 'EUR', es: 'EUR', pt: 'EUR', in: 'INR', br: 'BRL', ua: 'UAH', ca: 'CAD', au: 'AUD', jp: 'JPY', mx: 'MXN', nl: 'EUR', pl: 'PLN', tr: 'TRY', ae: 'AED', sg: 'SGD', th: 'THB',
    il: 'ILS', cz: 'CZK', hu: 'HUF', ro: 'RON', dk: 'DKK', no: 'NOK', se: 'SEK', ch: 'CHF', my: 'MYR', kr: 'KRW', id: 'IDR', vn: 'VND', tw: 'TWD', hk: 'HKD', sa: 'SAR',
    ma: 'MAD', qa: 'QAR', nz: 'NZD', za: 'ZAR', ph: 'PHP', co: 'COP', cl: 'CLP' };
  const CUR_OK = /^(USD|GBP|EUR|INR|BRL|UAH|CAD|AUD|JPY|MXN|PLN|TRY|AED|SGD|THB|ILS|CZK|HUF|RON|DKK|NOK|SEK|CHF|MYR|KRW|IDR|VND|TWD|HKD|SAR|MAD|QAR|NZD|ZAR|PHP|COP|CLP)$/;
  function pageCurrency(raw = false) {
    try {
      const h = location.hostname;
      let c = '';
      if (/(^|\.)booking\.com$/i.test(h)) {
        const b = document.querySelector('[data-testid="header-currency-picker-trigger"]');
        c = ((b && b.getAttribute('aria-label')) || '').trim().match(/\b([A-Z]{3})$/)?.[1] || (b && b.textContent || '').trim() || getParam(['selected_currency']) || '';
      } else if (/(^|\.)trip\.com$/i.test(h)) {
        const urlCur = getParam(['curr']) || '';
        c = (document.querySelector('.mc-lhd-menu-selector-currency')?.textContent || '').trim() || (/^(CZK|HUF|RON|NOK)$/i.test(String(urlCur).trim()) ? '' : urlCur) || '';
      } else if (/(^|\.)agoda\.com$/i.test(h)) {
        c = document.querySelector('[data-element-name="currency-container-selected-currency"]')?.getAttribute('data-value') || '';
      } else if (/(^|\.)accor\.com$/i.test(h)) {
        c = ((document.querySelector('.geoloc-placeholder__currency')?.textContent || '').trim().match(/^[A-Z]{3}\b/) || [''])[0];
      } else if (chainPage() === 'marriott-rates') {
        c = marriottLayer('res_revenue_currency_type') || '';
      } else {
        const e = enginePage();
        if (e === 'cloudbeds') c = (document.querySelector('[data-testid="currency-selector"]')?.textContent || '').trim() || getParam(['currency']) || '';
        else if (e === 'siteminder') c = getParam(['currency']) || '';
        else if (e === 'synxis') c = getParam(['currency', 'productcurrency']) || '';
        else if (e === 'simplebooking') c = getParam(['cur']) || '';
      }
      c = String(c).trim().toUpperCase();
      if (raw) return /^[A-Z]{3}$/.test(c) ? c : null;
      return CUR_OK.test(c) ? c : null;
    } catch { return null; }
  }
  function detectLocale(host) {
    try {
      const h = String(host || location.hostname).toLowerCase();
      for (const [tld, gl, cur] of TLD_LOCALE) if (h.endsWith(tld)) return { gl, currency: cur };
    } catch { }
    try {
      const nav = navLocale(navigator.languages, navigator.language);
      if (nav) return nav;
    } catch { }
    return { gl: 'us', currency: 'USD' };
  }
  const LANG_MARKET = { de: 'de', fr: 'fr', it: 'it', es: 'es', nl: 'nl', pl: 'pl', pt: 'pt', ja: 'jp', tr: 'tr', th: 'th', uk: 'ua', hi: 'in',
    he: 'il', cs: 'cz', hu: 'hu', ro: 'ro', da: 'dk', nb: 'no', no: 'no', nn: 'no', sv: 'se', ms: 'my', ko: 'kr', id: 'id', vi: 'vn', fil: 'ph' };
  const EURO_REGION = /^(at|be|ch|li|lu|ie|fi|gr|sk|si|ee|lv|lt|mt|cy|hr)$/;
  function navLocale(languages, language) {
    const list = (languages && languages.length ? [...languages] : [language]).map((x) => String(x || '').trim()).filter(Boolean);
    for (const tag of list) {
      const m = tag.match(/^([A-Za-z]{2,3})(?:[-_][A-Za-z]{4})?(?:[-_]([A-Za-z]{2}|\d{3}))?(?:[-_]|$)/);
      if (!m) continue;
      const lang = m[1].toLowerCase(), region = (m[2] || '').toLowerCase();
      if (region && GL_CURRENCY[region]) return { gl: region, currency: GL_CURRENCY[region] };
      const mk = LANG_MARKET[lang];
      if (mk && (!region || (EURO_REGION.test(region) && GL_CURRENCY[mk] === 'EUR'))) return { gl: mk, currency: GL_CURRENCY[mk] };
    }
    return null;
  }
  const SHARED_MARK = /^(?:\$|\u00a5|\uffe5)$/;
  function numLocale(l) {
    return /^ar(-|$)/.test(cardLang()) && !/-u-/.test(l) ? `${l}-u-nu-latn` : l;
  }
  function moneyIn(n, cur, tag) {
    const c = /^[A-Za-z]{3}$/.test(String(cur || '')) ? String(cur).toUpperCase() : 'USD';
    const v = Math.round(Number(n));
    for (const lang of [numLocale(navigator.language || 'en-US'), 'en-US']) {
      try {
        const parts = new Intl.NumberFormat(lang, { style: 'currency', currency: c, maximumFractionDigits: 0 }).formatToParts(v);
        const text = parts.map((p) => p.value).join('');
        const mark = (parts.find((p) => p.type === 'currency') || {}).value || '';
        return tag && SHARED_MARK.test(mark) ? `${text} ${c}` : text;
      } catch { }
    }
    return `${v} ${c}`;
  }
  function money(n) { return moneyIn(n, CUR, false); }
  function moneyTagged(n) { return moneyIn(n, CUR, true); }
  const COUNTRY_THE = /^(US|GB|NL|AE|PH|BS|GM|DO|CF|KM|MV|MH|SB)$/;
  function countryPhrase(cc) {
    const c = String(cc || '').toUpperCase();
    const en = cardLang() === 'en';
    let n = c;
    try { n = new Intl.DisplayNames([en ? 'en' : cardLang()], { type: 'region' }).of(c) || c; } catch { n = c; }
    return en && COUNTRY_THE.test(c) ? `the ${n}` : n;
  }
  function moneyWatch(n, cur) { return moneyIn(n, cur || 'USD', true); }
  function txt(s) { return String(s == null ? '' : s); }
  let smallPref = false;
  function cardLine(el) {
    const h = el.querySelector('.ub-body .ub-headline, .ub-body .ub-win');
    return h ? (h.getAttribute('data-ub-line') || h.textContent).replace(/^\s*\u2713\s*/, '').replace(/\s+/g, ' ').trim() : '';
  }
  function smallLines(el, brand, line) {
    const h = el.querySelector('.ub-body > .ub-headline[data-ub-line]'), stay = el.querySelector('.ub-body > .ub-stay');
    el.classList.toggle('ub-small-list', !!h);
    if (!h) return;
    const part = (cls, text) => { const x = document.createElement('span'); x.className = cls; x.textContent = text; return x; };
    brand.replaceChildren(part('ub-line-all', line), part('ub-line-list', h.textContent.replace(/[ \t\r\n]+/g, ' ').trim()), part('ub-line-stay', stay ? stay.textContent : ''));
  }
  function setSmall(el, on) {
    el.classList.toggle('ub-small', on);
    if (!on) el.classList.remove('ub-fold');
    if (on) menuClose(el, false);
    const b = el.querySelector('.ub-min');
    const brand = el.querySelector('.ub-brand');
    if (b) { const lbl = T(on ? 'btnWhole' : 'btnSmall'); b.textContent = on ? '+' : '\u2212'; b.setAttribute('aria-label', lbl); b.setAttribute('title', lbl); b.setAttribute('aria-expanded', on ? 'false' : 'true'); }
    if (brand) {
      const line = on ? (cardLine(el) || 'Underbook') : 'Underbook';
      brand.textContent = line;
      if (on && line !== 'Underbook') brand.setAttribute('title', line); else brand.removeAttribute('title');
      if (on) smallLines(el, brand, line); else el.classList.remove('ub-small-list');
    }
  }
  function ensureBanner() {
    let el = document.getElementById('underbook-banner');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'underbook-banner';
    cardLangAttr(el);
    setMarkup(el, html`
      <div class="ub-head">
        <span class="ub-logo">U</span>
        <span class="ub-brand">Underbook</span>
        <button class="ub-more" type="button" aria-label="${T('menuMore')}" title="${T('menuMore')}" aria-expanded="false"><svg class="ub-dots" width="16" height="4" viewBox="0 0 16 4" aria-hidden="true" focusable="false"><circle cx="2" cy="2" r="1.75"></circle><circle cx="8" cy="2" r="1.75"></circle><circle cx="14" cy="2" r="1.75"></circle></svg></button>
        <button class="ub-min" type="button" aria-label="${T('btnSmall')}" title="${T('btnSmall')}" aria-expanded="true">\u2212</button>
        <button class="ub-close" type="button" aria-label="${T('btnClose')}">\u00d7</button>
      </div>
      <div class="ub-body">${checkingBody()}</div>`);
    const intro = introFor !== null && (introFor === 'pending' || introFor === lastComparedKey);
    if (intro) addMarkup(el.querySelector('.ub-head'), html`<p class="ub-intro">${H('introFirstRun')}</p>`, true);
    document.documentElement.appendChild(el);
    el.querySelector('.ub-close').addEventListener('click', () => {
      if (el.hasAttribute('data-ub-gate')) { el.remove(); return; }
      cardCloseCounts(el);
      el.remove();
    });
    menuWire(el);
    el.querySelector('.ub-min').addEventListener('click', () => { placeUser = true; placeAuto = false; smallPref = !el.classList.contains('ub-small'); setSmall(el, smallPref); placeCard(el); });
    el.querySelector('.ub-brand').addEventListener('click', () => { if (el.classList.contains('ub-small')) { placeUser = true; placeAuto = false; smallPref = false; setSmall(el, false); placeCard(el); } });
    for (const t of ['pointerdown', 'keydown', 'focusin']) el.addEventListener(t, () => { if (placeEl === el) placeUser = true; }, true);
    try {
      new MutationObserver(() => { if (el.classList.contains('ub-small')) setSmall(el, true); placeCard(el); }).observe(el.querySelector('.ub-body'), { childList: true });
    } catch { }
    usageLine(el);
    if (smallPref) setSmall(el, true);
    placeStart(el);
    placeCard(el);
    return el;
  }
  const USAGE_NOTICE_CARDS = 3;
  function usageLine(el) {
    if (!UB_USAGE_NOTICE || gateOff()) return;
    try {
      storageGet('usage_off', (off) => {
        storageGet('usage_seen', (seenRaw) => {
          const seen = Math.max(0, parseInt(seenRaw, 10) || 0);
          const isOff = off === '1';
          const note = !isOff && seen < USAGE_NOTICE_CARDS;
          if (!note && !FORCE) return;
          if (note) storageSet('usage_seen', String(seen + 1));
          drawUsage(el, note ? 'note' : isOff ? 'off' : 'on');
        });
      });
    } catch { }
  }
  function drawUsage(el, state) {
    try {
      if (el.hasAttribute('data-ub-gate') || gateOff()) return;
      let p = el.querySelector('.ub-usage');
      if (!p) { p = document.createElement('p'); p.className = 'ub-usage'; el.appendChild(p); }
      p.setAttribute('data-state', state);
      p.textContent = '';
      const text = document.createElement('span');
      text.className = 'ub-usage-text';
      text.textContent = T(state === 'note' ? 'usageNote' : state === 'off' ? 'usageOff' : 'usageOn');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ub-usage-btn';
      b.textContent = T(state === 'off' ? 'usageTurnOn' : 'usageTurnOff');
      b.addEventListener('click', () => {
        const nowOff = state !== 'off';
        storageSet('usage_off', nowOff ? '1' : '');
        storageSet('usage_seen', String(USAGE_NOTICE_CARDS));
        drawUsage(el, nowOff ? 'off' : 'on');
      });
      p.appendChild(text);
      p.appendChild(document.createTextNode(' '));
      p.appendChild(b);
      if (placeEl === el) placeCard(el);
    } catch { }
  }
  const PLACE_GAP = 8;
  const PLACE_MIN = 200;
  let placeEl = null;
  let placeUser = false;
  let placeAuto = false;
  let placeFloor = null;
  let placeOn = null, placeTimer = null, placeSettle = null;
  function placeRtl() {
    try {
      const b = document.body, de = document.documentElement;
      const at = String((b && b.getAttribute('dir')) || (de && de.getAttribute('dir')) || '').toLowerCase();
      if (at === 'rtl') return true;
      if (at === 'ltr') return false;
      return getComputedStyle(b || de).direction === 'rtl';
    } catch { return false; }
  }
  const placeOurs = (e) => !!(e && e.closest && e.closest('#underbook-banner, #underbook-tip'));
  function placeHits(x, y) {
    try { return typeof document.elementsFromPoint === 'function' ? (document.elementsFromPoint(x, y) || []) : []; } catch { return []; }
  }
  function placeColor(s) {
    const str = String(s || '');
    const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const parts = (m) => m.split(/[\s,/]+/).filter(Boolean);
    const alpha = (v) => (v == null ? 1 : /%$/.test(v) ? parseFloat(v) / 100 : parseFloat(v));
    let m = str.match(/^rgba?\(([^)]+)\)/i);
    if (m) { const p = parts(m[1]); return p.length < 3 ? null : { y: lum(parseFloat(p[0]) / 255, parseFloat(p[1]) / 255, parseFloat(p[2]) / 255), a: alpha(p[3]) }; }
    m = str.match(/^color\(srgb\s+([^)]+)\)/i);
    if (m) { const p = parts(m[1]); return p.length < 3 ? null : { y: lum(parseFloat(p[0]), parseFloat(p[1]), parseFloat(p[2])), a: alpha(p[3]) }; }
    m = str.match(/^ok(?:lch|lab)\(([^)]+)\)/i);
    if (m) { const p = parts(m[1]); let L = parseFloat(p[0]); if (/%$/.test(p[0])) L /= 100; return { y: Math.pow(Math.min(1, Math.max(0, L)), 3), a: alpha(p[3]) }; }
    return null;
  }
  function placeFilled(btn) {
    for (const e of [btn, btn.firstElementChild]) {
      if (!e) continue;
      const cs = getComputedStyle(e);
      if (/gradient\(/i.test(cs.backgroundImage || '')) return true;
      const c = placeColor(cs.backgroundColor);
      if (!c || !(c.a >= 0.6) || !(c.y <= 0.75)) continue;
      let behind = 1;
      for (let p = btn.parentElement, d = 0; p && d < 12; p = p.parentElement, d++) {
        const b = placeColor(getComputedStyle(p).backgroundColor);
        if (b && b.a >= 0.9) { behind = b.y; break; }
      }
      if ((Math.max(c.y, behind) + 0.05) / (Math.min(c.y, behind) + 0.05) >= 1.3) return true;
    }
    return false;
  }
  const PLACE_SEL = 'button, a[href], input[type="submit"], input[type="button"], [role="button"]';
  function placeButtons(x0, x1, vh) {
    const out = [];
    let list = [];
    try { list = document.querySelectorAll(PLACE_SEL); } catch { return out; }
    for (const b of list) {
      if (placeOurs(b)) continue;
      const r = b.getBoundingClientRect();
      if (r.width < 40 || r.height < 20 || r.width > 700 || r.height > 140) continue;
      if (r.bottom <= 0 || r.top >= vh || Math.min(r.right, x1) - Math.max(r.left, x0) < 12) continue;
      const words = String((b.innerText != null ? b.innerText : b.textContent) || b.value || '').replace(/\s+/g, ' ').trim();
      if (words.length < 2) continue;
      const cs = getComputedStyle(b);
      if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.3 || !placeFilled(b)) continue;
      const hits = placeHits((Math.max(r.left, 0) + r.right) / 2, Math.min(vh - 1, (Math.max(r.top, 0) + Math.min(r.bottom, vh)) / 2));
      const top = hits.find((h) => !placeOurs(h));
      if (hits.length && top && !b.contains(top)) continue;
      out.push({ top: r.top, bottom: r.bottom, left: r.left, right: r.right });
    }
    return out;
  }
  function placePainted(e) {
    if (/^(IMG|IFRAME|VIDEO|CANVAS|SVG|svg|INPUT|BUTTON)$/.test(e.tagName)) return true;
    const cs = getComputedStyle(e);
    const c = placeColor(cs.backgroundColor);
    if ((c && c.a > 0.05) || (cs.backgroundImage && cs.backgroundImage !== 'none') || (cs.boxShadow && cs.boxShadow !== 'none')) return true;
    for (const n of e.childNodes) if (n.nodeType === 3 && /\S/.test(n.textContent)) return true;
    return false;
  }
  function placeBarTop(x0, x1, vh) {
    let top = vh;
    const seenP = new Set(), seenN = new Set();
    for (const fx of [0.05, 0.3, 0.55, 0.8, 0.95]) for (const dy of [2, 24, 56]) {
      const hits = placeHits(x0 + (x1 - x0) * fx, vh - dy);
      const h = hits.find((x) => !placeOurs(x));
      if (!h) continue;
      let paint = false;
      for (let e = h, d = 0; e && e.nodeType === 1 && e !== document.documentElement && e !== document.body && d < 30; e = e.parentElement, d++) {
        paint = paint || placePainted(e);
        if (seenP.has(e) || (!paint && seenN.has(e))) break;
        (paint ? seenP : seenN).add(e);
        const cs = getComputedStyle(e);
        if (!(cs.position === 'fixed' || (cs.position === 'sticky' && isFinite(parseFloat(cs.bottom)))) || parseFloat(cs.opacity) < 0.05) continue;
        const r = e.getBoundingClientRect();
        if (!paint || r.width < 24 || r.height < 12 || r.bottom < vh - 64 || r.top < vh * 0.35 || r.right <= x0 || r.left >= x1) continue;
        top = Math.min(top, r.top);
      }
    }
    return top;
  }
  function placeGeom(el) {
    if (!el.offsetWidth || !el.offsetHeight) return null;
    const de = document.documentElement, quirks = document.compatMode === 'BackCompat' && document.body;
    const vw = (quirks ? document.body.clientWidth : de.clientWidth) || window.innerWidth;
    const vh = (quirks ? document.body.clientHeight : de.clientHeight) || window.innerHeight;
    const cs = getComputedStyle(el);
    const left = parseFloat(cs.left), bottom = parseFloat(cs.bottom);
    if (!vw || !vh || !isFinite(left) || !isFinite(bottom)) return null;
    const w = el.offsetWidth, h = el.offsetHeight;
    const lift = parseFloat(el.style.getPropertyValue('--ub-lift')) || 0;
    const small = el.classList.contains('ub-small');
    const head = el.querySelector('.ub-head'), body = el.querySelector('.ub-body'), intro = el.querySelector('.ub-intro');
    const menu = el.querySelector('.ub-menu');
    const minB = el.classList.contains('ub-fold') ? el.querySelector('.ub-min') : null;
    const hSmall = (minB && minB.offsetHeight ? minB.offsetHeight + 4 : head && head.offsetHeight ? head.offsetHeight : 46) + 2;
    let hWhole = h, hUseful = h;
    if (!small && body) {
      const above = hSmall + (intro ? intro.offsetHeight : 0) + (menu ? menu.offsetHeight : 0);
      hWhole = Math.max(h, above + body.scrollHeight);
      const cta = body.querySelector('.ub-pick') ? body.querySelector('.ub-meta') : body.querySelector('.ub-cta');
      const ctaEnd = cta ? cta.getBoundingClientRect().bottom - body.getBoundingClientRect().top + body.scrollTop : 0;
      hUseful = Math.min(hWhole, Math.max(PLACE_MIN, cta ? above + ctaEnd + 12 : 0));
    }
    const onLeft = el.classList.contains('ub-left');
    return { vw, vh, w, h, small, hSmall, hWhole, hUseful, lift, base: bottom - lift, bottomEdge: vh - bottom,
      x0: left, x1: left + w, gut: Math.max(0, onLeft ? left : vw - left - w), rtl: placeRtl() };
  }
  function placeFit(top0, floor, spans, h) {
    let b = floor;
    const s = spans.filter((x) => x[1] > top0 && x[0] < floor).sort((p, q) => q[1] - p[1]);
    for (const [t, bot] of s) {
      if (bot < b && b - bot >= h) return { bottom: b, room: b - bot };
      b = Math.min(b, t);
      if (b - top0 < h) return null;
    }
    return b - top0 >= h ? { bottom: b, room: b - top0 } : null;
  }
  function placePlan(o) {
    const end = o.end;
    if (o.user && !o.small) return { side: 'end', small: false, bottom: end.floor, cap: null };
    if (!o.small) {
      const f = placeFit(o.top0, end.floor, end.spans, o.hUseful);
      if (f) return { side: 'end', small: false, bottom: f.bottom, cap: f.room < o.hWhole ? f.room : null };
    }
    const hFold = typeof o.hFold === 'function' ? o.hFold() : o.hFold;
    const foldFit = (h) => { const x = h ? placeFit(o.top0, end.floor, end.spans, h) : null; return x && x.bottom >= end.floor / 2 ? x : null; };
    let f = foldFit(hFold), bare = false, two = false;
    if (!f && hFold && typeof o.hTwo === 'function') two = !!(f = foldFit(o.hTwo()));
    if (!f && hFold && typeof o.hFold === 'function') bare = !!(f = foldFit(o.hFold(true)));
    let lean = false;
    if (!f && hFold && typeof o.hFold === 'function') bare = lean = !!(f = foldFit(o.hFold(2)));
    if (f) return { side: 'end', small: true, fold: true, ...(two ? { two: true } : {}), ...(bare ? { bare: true } : {}), ...(lean ? { lean: true } : {}), bottom: f.bottom, cap: null };
    const hLine = typeof o.hLine === 'function' ? o.hLine() : o.hSmall;
    f = placeFit(o.top0, end.floor, end.spans, hLine);
    if (f) return { side: 'end', small: true, bottom: f.bottom, cap: null };
    const start = typeof o.start === 'function' ? o.start() : o.start;
    if (start) { f = placeFit(o.top0, start.floor, start.spans, hLine); if (f) return { side: 'start', small: true, bottom: f.bottom, cap: null }; }
    return { side: 'end', small: true, bottom: end.floor, cap: null };
  }
  function placeFoldH(el, bare) {
    if (smallPref || !el.querySelector('.ub-body > a.ub-cta')) return 0;
    if (bare === 3 ? !el.querySelector('.ub-body > .ub-pick3, .ub-body > .ub-pick ~ .ub-trip') : bare === 2 ? !el.querySelector('.ub-body > a.ub-pick2') : bare && !el.querySelector('.ub-body > .ub-hs-row, .ub-body > .ub-pick3, .ub-body > .ub-base-note, .ub-body > .ub-pick ~ .ub-trip')) return 0;
    el.classList.toggle('ub-fold-two', bare === 3);
    el.classList.toggle('ub-fold-bare', !!bare && bare !== 3);
    el.classList.toggle('ub-fold-lean', bare === 2);
    if (!el.classList.contains('ub-small')) { placeAuto = true; setSmall(el, true); }
    el.classList.add('ub-fold');
    el.style.removeProperty('--ub-cap');
    if (!bare) pickWords(el);
    return el.offsetHeight || 0;
  }
  function pickWords(el) {
    const s = el.querySelector('.ub-body > a.ub-pick .ub-verb') ? el.querySelector('.ub-body > a.ub-pick .ub-pick-site') : null;
    if (!s) return;
    const row = s.parentElement;
    row.classList.add('ub-pick-mute');
    const short = s.offsetHeight;
    row.classList.remove('ub-pick-mute');
    if (short && s.offsetHeight > short) row.classList.add('ub-pick-mute');
  }
  function placeLineH(el, h) {
    if (!el.querySelector('.ub-body > .ub-headline[data-ub-line]')) return h;
    if (!el.classList.contains('ub-small')) { placeAuto = true; setSmall(el, true); }
    el.classList.remove('ub-fold');
    return Math.max(h, el.offsetHeight || 0);
  }
  const placeFolded = new WeakSet();
  function placeFoldCount(el) {
    const a = el.querySelector('.ub-body > [data-ub-card]');
    if (!a || !placeAuto || placeFolded.has(a)) return;
    placeFolded.add(a);
    tele(`card_fold:${a.getAttribute('data-ub-card')}`);
  }
  function placeCard(el, fold) {
    try {
      if (!el || el !== placeEl || !el.isConnected) return;
      if (fold && !el.classList.contains('ub-small')) { placeAuto = true; setSmall(el, true); }
      if (!el.classList.contains('ub-small')) pickWords(el);
      let g = placeGeom(el);
      if (!g) return;
      if (!placeTimer) placeTimer = setInterval(placeCheck, 1000);
      const col = (left) => {
        const x0 = left ? g.gut : g.vw - g.gut - g.w, x1 = x0 + g.w;
        const floor = Math.max(g.base + g.hSmall, Math.min(g.vh - g.base, placeBarTop(x0, x1, g.vh) - PLACE_GAP));
        return { floor, spans: placeButtons(x0, x1, g.vh).map((r) => [r.top - PLACE_GAP, r.bottom + PLACE_GAP]) };
      };
      const end = col(g.rtl);
      let start = null;
      const p = placePlan({ top0: Math.max(8, g.base), hWhole: g.hWhole, hUseful: g.hUseful, hSmall: g.hSmall, small: g.small,
        user: placeUser, end, hFold: (bare) => placeFoldH(el, bare), hTwo: () => placeFoldH(el, 3), hLine: () => placeLineH(el, g.hSmall), start: () => (start = col(!g.rtl)) });
      el.classList.toggle('ub-fold', !!p.fold);
      el.classList.toggle('ub-fold-two', !!p.two);
      el.classList.toggle('ub-fold-bare', !!p.bare);
      el.classList.toggle('ub-fold-lean', !!p.lean);
      if (p.small && !g.small) { placeAuto = true; setSmall(el, true); g = placeGeom(el) || g; }
      el.classList.toggle('ub-left', p.side === 'end' ? g.rtl : !g.rtl);
      const lift = Math.max(0, Math.round(g.vh - g.base - p.bottom));
      if (lift) el.style.setProperty('--ub-lift', `${lift}px`); else el.style.removeProperty('--ub-lift');
      if (p.cap) el.style.setProperty('--ub-cap', `${Math.floor(p.cap)}px`); else el.style.removeProperty('--ub-cap');
      placeFloor = p.side === 'end' ? end.floor : start ? start.floor : null;
      if (p.small) placeFoldCount(el);
    } catch { }
  }
  function placeCheck() {
    const el = placeEl;
    if (!el || !el.isConnected) { placeStop(); return; }
    try {
      if (document.visibilityState === 'hidden') return;
      const g = placeGeom(el);
      if (!g) return;
      const floor = Math.max(g.base + g.hSmall, Math.min(g.vh - g.base, placeBarTop(g.x0, g.x1, g.vh) - PLACE_GAP));
      if (placeFloor == null || Math.abs(floor - placeFloor) > 2) { placeCard(el); return; }
      let engaged = false;
      try { engaged = el.contains(document.activeElement) || el.matches(':hover'); } catch { }
      if (engaged || (!g.small && placeUser)) return;
      const top = g.bottomEdge - g.h, bottom = g.bottomEdge;
      if (!placeButtons(g.x0, g.x1, g.vh).some((r) => r.bottom > top + 4 && r.top < bottom - 4)) return;
      placeCard(el, !g.small);
    } catch { }
  }
  function placeStop() {
    if (placeOn) {
      try { document.removeEventListener('scroll', placeOn.scroll, true); window.removeEventListener('resize', placeOn.resize); } catch { }
    }
    clearInterval(placeTimer); clearTimeout(placeSettle);
    placeOn = null; placeTimer = null; placeSettle = null; placeEl = null;
  }
  function placeStart(el) {
    placeStop();
    placeEl = el; placeUser = !!FORCE; placeAuto = false; placeFloor = null;
    try {
      const scroll = (e) => { if (placeOurs(e && e.target)) return; clearTimeout(placeSettle); placeSettle = setTimeout(placeCheck, 250); };
      const resize = () => { clearTimeout(placeSettle); placeSettle = setTimeout(() => placeCard(el), 150); };
      document.addEventListener('scroll', scroll, { capture: true, passive: true });
      window.addEventListener('resize', resize, { passive: true });
      placeOn = { scroll, resize };
    } catch { }
  }
  try {
    window.__underbookPlacePlan = placePlan;
    window.__underbookPlaceCheck = placeCheck;
    window.__underbookPlaceState = () => ({ user: placeUser, auto: placeAuto, floor: placeFloor, on: !!placeEl });
  } catch { }
  function renderTerminal(message) {
    const el = ensureBanner();
    setMarkup(el.querySelector('.ub-body'), html`<p class="ub-headline ub-quiet">${tidyText(message)}</p>`);
  }
  function renderLabelled(query, lab) {
    const el = ensureBanner();
    CUR = lab.currency || 'USD';
    const feesUnv = !!lab.feesUnverified;
    const fig = (s) => (s.allIn != null ? s.allIn : s.nightly);
    const best = new Map();
    for (const s of lab.otherCountry) {
      if (!s || !s.source || fig(s) == null) continue;
      const k = String(s.source).trim().toLowerCase();
      if (!best.has(k) || fig(s) < fig(best.get(k))) best.set(k, s);
    }
    const rows = [...best.values()].sort((a, b) => (a.allIn == null) - (b.allIn == null) || fig(a) - fig(b)).slice(0, 6);
    const basis = (s) => (s.allIn == null ? T('basisPre') : feesUnv ? T('basisListed') : s.allInEstimated ? T('basisEst') : T('basisAllIn'));
    const partyN = (query && Number(query.adults)) || 0;
    const party = Number(lab.pricedFor) || partyN;
    const pricedNote = lab.pricedFor && partyN > Number(lab.pricedFor)
      ? html`<span class="ub-note ub-warn ub-party">${T('notePricedFor', P('nAdults', Number(lab.pricedFor)), P('nAdults', partyN))}</span>` : '';
    const anyAllIn = rows.some((s) => s.allIn != null && !s.allInEstimated);
    const fine = [!feesUnv && anyAllIn ? H('allInDef') : '', H('allFiguresIn', CUR), lab.sourceCount > 0 ? P('receipt', lab.sourceCount) : '', H('affil')].filter(Boolean);
    setMarkup(el.querySelector('.ub-body'), html`
      <p class="ub-headline ub-pos">${H('notePos', countryPhrase(lab.pointOfSale), CUR)}</p>
      ${rows.map((s) => html`<div class="ub-rate"><span class="ub-prov">${txt(s.source)}</span><span>${H('rowPrice', night(money(fig(s))), html`<span class="ub-basis">${basis(s)}</span>`)}</span></div>${termsLineHTML(lab, s, party)}`)}
      ${feesUnv ? html`<span class="ub-note ub-warn ub-fees">${H('feesListed')}</span>` : ''}${pricedNote}
      <p class="ub-reassure ub-meta">${joinMk(fine, ' ')}</p>`);
  }
  const STILL_CHECKING_MS = 25000;
  const WAIT_MORE_MS = 60000;
  function waitMs(k, d) {
    try { const o = window.__underbookWaitMs; if (o && typeof o[k] === 'number') return o[k]; } catch { }
    return d;
  }
  function checkingBody() { return html`<p class="ub-headline">${H('checking')}</p><div class="ub-skel"></div><div class="ub-skel s2"></div>`; }
  function renderWaiting() {
    const el = ensureBanner();
    setMarkup(el.querySelector('.ub-body'), html`<p class="ub-headline">${H('stillChecking')}</p><p class="ub-note">${H('stillCheckingNote')}</p><div class="ub-skel"></div><div class="ub-skel s2"></div>`);
    ndAutoTop(el);
  }
  function noWorkerAnswer(res) {
    return !res || (!res.ok && res.error != null && res.error !== 'no prices');
  }
  function renderNoAnswer(query, replay = false) {
    const el = ensureBanner();
    const body = el.querySelector('.ub-body');
    setMarkup(body, html`<p class="ub-headline ub-msg">${H('noAnswer')}</p><button class="ub-retry" type="button">${H('tryAgain')}</button>`);
    body.querySelector('.ub-retry').addEventListener('click', () => checkAgain(query));
    toolbarBase();
    if (!replay) tele('banner_shown', 'none');
    cardMark(el, 'none', replay, 'noanswer');
    ndAutoTop(el);
  }
  const NP_KINDS = ['not_found', 'zero_rates', 'party', 'other'];
  function renderEmptyWithWatch(query, message, replay, kind) {
    const el = ensureBanner();
    const body = el.querySelector('.ub-body');
    const k = NP_KINDS.includes(kind) ? kind : 'other';
    const searches = noneSearches(query);
    const watchFirst = true;
    const hero = `\ud83d\udd14 ${T('watchRateAppears')}`;
    const watchOpts = { query, hero, go: T('watchRateAppears'), currency: query.currency || 'USD', gl: query.gl };
    setMarkup(body, watchFirst
      ? html`
      <p class="ub-headline ub-msg">${message}</p>
      ${watchControlHTML({ ...watchOpts, inline: true, lead: T('npWatchLead'), noBooked: true, privacy: 'np' })}
      ${noneNextHTML(searches, query)}`
      : html`
      <p class="ub-headline ub-msg">${message}</p>
      ${noneNextHTML(searches, query)}
      ${watchControlHTML({ ...watchOpts, collapse: true })}`);
    tidyGaps(body);
    const key = npKey(query, k);
    if (!replay) npFresh(key);
    wireWatch(el, query, { replay, sent: () => { npCount(key, 'watch', k); npCount(key, 'step', k); } });
    wireNoneNext(body, () => { npCount(key, 'search', k); npCount(key, 'step', k); });
    if (!replay) {
      tele('watch_offered'); if (watchFirst) tele('watch_inline');
      if (searches.length) tele('none_next_shown');
      tele(`none_card:${k}`);
    }
  }
  const npDone = new Set();
  function npKey(q, kind) { return [q.hotelName, q.checkIn, q.checkOut, q.adults, kind].map((x) => String(x == null ? '' : x)).join('|'); }
  function npFresh(key) { ['search', 'watch', 'step'].forEach((w) => npDone.delete(`${key}|${w}`)); }
  function npCount(key, what, kind) {
    const k = `${key}|${what}`;
    if (npDone.has(k)) return;
    npDone.add(k);
    tele(`none_${what}:${kind}`);
  }
  const NONE_SITES = [
    ['Booking.com', /(^|\.)booking\.com$/i, (n, q) => `https://www.booking.com/searchresults.html?${noneQs({ ss: n, checkin: q.checkIn, checkout: q.checkOut, group_adults: q.adults, no_rooms: 1, group_children: 0 })}`],
    ['Expedia', /(^|\.)expedia\.[a-z.]{2,8}$/i, (n, q) => `https://www.expedia.com/Hotel-Search?${noneQs({ destination: n, startDate: q.checkIn, endDate: q.checkOut, adults: q.adults, rooms: 1 })}`],
    ['Hotels.com', /(^|\.)(hotels|hoteis|hoteles)\.com$/i, (n, q) => `https://www.hotels.com/Hotel-Search?${noneQs({ destination: n, startDate: q.checkIn, endDate: q.checkOut, adults: q.adults, rooms: 1 })}`],
    ['Orbitz', /(^|\.)orbitz\.com$/i, (n, q) => `https://www.orbitz.com/Hotel-Search?${noneQs({ destination: n, startDate: q.checkIn, endDate: q.checkOut, adults: q.adults, rooms: 1 })}`],
  ];
  const NONE_LINKS_MAX = 2;
  const NONE_DAY = /^\d{4}-\d{2}-\d{2}$/;
  function noneQs(o) { return Object.keys(o).map((k) => `${k}=${encodeURIComponent(o[k])}`).join('&'); }
  function noneSearches(query) {
    if (!query || !NONE_DAY.test(String(query.checkIn || '')) || !NONE_DAY.test(String(query.checkOut || ''))) return [];
    const name = String(query.hotelName || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    if (!name) return [];
    const q = { checkIn: query.checkIn, checkOut: query.checkOut, adults: Math.min(Math.max(Math.round(Number(query.adults) || 2), 1), 30) };
    const host = String(location.hostname || '');
    return NONE_SITES.filter(([, own]) => !own.test(host)).slice(0, NONE_LINKS_MAX).map(([site, , url]) => ({ site, href: url(name, q) }));
  }
  function noneNextHTML(searches, query) {
    if (!searches.length) return '';
    const adults = Math.min(Math.max(Math.round(Number(query.adults) || 2), 1), 30);
    const party = P('nAdults', adults);
    const name = String(query.hotelName || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    const dates = stayDates(query.checkIn, query.checkOut);
    const stay = T('noneStay', name, dates, party);
    const links = searches.map((s) => html`<a class="ub-none-link" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${T('noneLinkLabel', s.site, stay)}">${s.site}</a>`);
    return html`
      <div class="ub-none-next">
        <p class="ub-none-lead">${T('npSearchLead', dates, party)}</p>
        <div class="ub-none-links">${links}</div>
        <p class="ub-none-note">${H('npSearchNote')}</p>
      </div>`;
  }
  function wireNoneNext(body, onOpen) {
    const sent = new Set();
    body.querySelectorAll('a.ub-none-link').forEach((a, i) => {
      const opened = () => { afterPressNote(a.getAttribute('href'), 'none'); if (sent.has(i)) return; sent.add(i); tele('none_next_click'); if (onOpen) onOpen(); };
      a.addEventListener('click', opened);
      a.addEventListener('auxclick', (e) => { if (e.button === 1) opened(); });
    });
  }
  function watchPrivacyHTML(which) {
    const k = which === 'np' ? 'npWatchPrivacy' : 'watchPrivacy';
    return cardLang() === 'en' ? H(k) : html`${H(k)} ${H('emailsEnglish')}`;
  }
  function uiDateLocale() {
    const c = cardLang();
    if (c !== 'en') return c;
    const l = String((typeof navigator !== 'undefined' && navigator.language) || 'en-US');
    return /^en(-|$)/i.test(l) ? l : 'en-GB';
  }
  function fmtDay(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return '';
    try {
      const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).toLocaleDateString(uiDateLocale(), { month: 'short', day: 'numeric', timeZone: 'UTC' });
      return cardLang() === 'fr' ? d.replace(/^1(?=\s)/, '1er') : d;
    } catch { return String(s); }
  }
  const stayDates = (ci, co) => T('dateRange', fmtDay(ci), fmtDay(co));
  function stayNights(query) {
    const a = /^(\d{4})-(\d{2})-(\d{2})$/.exec((query && query.checkIn) || ''), b = /^(\d{4})-(\d{2})-(\d{2})$/.exec((query && query.checkOut) || '');
    const n = a && b ? Math.round((Date.UTC(+b[1], +b[2] - 1, +b[3]) - Date.UTC(+a[1], +a[2] - 1, +a[3])) / 86400000) : 0;
    return n > 0 ? n : 0;
  }
  function watchStayText(query) {
    if (!query || !query.hotelName || !query.checkIn || !query.checkOut) return '';
    const n0 = String(query.hotelName).trim();
    const name = n0.length > 60 ? `${n0.slice(0, 57)}...` : n0;
    const nights = stayNights(query);
    const adults = Number(query.adults) || 2;
    const dates = stayDates(query.checkIn, query.checkOut);
    return nights > 0 ? T('stayLine', name, dates, P('nNights', nights), P('nAdults', adults)) : T('stayLineNoNights', name, dates, P('nAdults', adults));
  }
  const WERR_KEYS = {
    'Free cancellation has already ended, so there is nothing to rebook.': 'bookedEnded',
    'The free-cancellation date must be on or before check-in.': 'bookedAfterCi',
    'Enter the dates of your stay.': 'werrDates',
    'Enter the price you paid per night, with taxes and fees.': 'werrPaid',
    'We cannot check prices in that currency yet.': 'werrCurrency',
    'Enter the free-cancellation date as a date.': 'werrCancelDate',
    'Your stay has already started, so there is nothing to rebook.': 'werrStarted',
    'Enter a valid email.': 'errEmail',
    'Check-in has passed. Pick a stay from today on.': 'werrPast',
  };
  const werrText = (w) => (Object.prototype.hasOwnProperty.call(WERR_KEYS, w) ? T(WERR_KEYS[w]) : w);
  const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
  function todayLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  const SITE_LABELS = [['booking.com', 'Booking.com'], ['hotels.com', 'Hotels.com'], ['hoteis.com', 'Hoteis.com'], ['hoteles.com', 'Hoteles.com'], ['expedia.', 'Expedia'], ['agoda.', 'Agoda'],
    ['trip.com', 'Trip.com'], ['priceline.com', 'Priceline'], ['kayak.', 'KAYAK'], ['hotwire.com', 'Hotwire'], ['orbitz.com', 'Orbitz'],
    ['travelocity.com', 'Travelocity'], ['wotif.', 'Wotif'], ['ebookers.', 'ebookers'], ['cheaptickets.com', 'CheapTickets'],
    ['marriott.com', 'Marriott'], ['hilton.com', 'Hilton'], ['ihg.com', 'IHG'], ['hyatt.com', 'Hyatt'], ['vrbo.com', 'Vrbo']];
  function siteDisplayName() {
    const h = String(location.hostname || '').toLowerCase().replace(/^www\./, '');
    for (const [host, label] of SITE_LABELS) {
      if (h === host || h.endsWith('.' + host)) return label;
      if (host.endsWith('.') && (h.startsWith(host) || h.includes('.' + host))) return label;
    }
    return h.slice(0, 60);
  }
  function bookedHTML(o) {
    const ci = o.query && ISO_DAY.test(String(o.query.checkIn || '')) ? o.query.checkIn : '';
    const cur = String(o.currency || CUR || 'USD').toUpperCase();
    const gl = String(o.gl || (o.query && o.query.gl) || 'us').toLowerCase();
    const paid = Number(o.paid) > 0 ? String(Math.round(Number(o.paid))) : '';
    const check = o.noBooked ? '' : html`
          <label class="ub-booked-check"><input class="ub-booked-box" type="checkbox" /><span>${H('bookedCheck')}</span></label>`;
    return html`${check}
          <div class="ub-booked" data-cur="${cur}" data-gl="${gl}" data-paid="${paid}" data-ci="${ci}" style="display:none;"></div>`;
  }
  function bookedFieldsHTML(cur, paid, ci) {
    return html`
            <p class="ub-booked-help">${H('bookedHelp')}</p>
            <label class="ub-booked-field"><span class="ub-booked-lbl">${H('bookedPaidLabel', cur)}</span>
              <input class="ub-paid" type="number" min="0" step="any" inputmode="decimal" value="${paid}" /></label>
            <label class="ub-booked-field"><span class="ub-booked-lbl">${H('bookedCancelLabel')} <span class="ub-opt">${H('optional')}</span></span>
              <input class="ub-cancel-by" type="date" min="${todayLocal()}"${ci ? { max: ci } : ''} /></label>`;
  }
  function watchControlHTML(opts) {
    const o = opts || {};
    const hero = o.hero || `\ud83d\udd14 ${T('watchIfPriceDrops')}`;
    const stay = watchStayText(o.query);
    const stayP = stay ? html`<p class="ub-watch-stay">${stay}</p>` : '';
    const input = html`<input class="ub-email" type="email" placeholder="you@email.com" autocomplete="email" inputmode="email" aria-label="${T('emailLabel')}" />`;
    const booked = bookedHTML(o);
    const quiet = o.secondary ? ' ub-watch-secondary' : '';
    if (o.inline) {
      return html`
      <div class="ub-watch ub-watch-inline${quiet}" data-inline="1"${o.returning ? { 'data-return': '1' } : ''}>
        ${o.lead ? html`<p class="ub-watch-lead">${o.lead}</p>` : ''}${stayP}
        ${o.rule ? html`<p class="ub-watch-rule">${o.rule}</p>` : ''}
        <button class="ub-watch-btn ub-primary" type="button" style="display:none;">${hero}</button>
        <div class="ub-watch-form" style="display:block;">
          ${input}${booked}
          <button class="ub-watch-go" type="button">${o.go || T('watchIfDrops')}</button>
          <div class="ub-watch-msg" role="status" aria-live="polite"></div>
        </div>
        <span class="ub-reassure ub-watch-privacy">${watchPrivacyHTML(o.privacy)}</span>
      </div>`;
    }
    const cls = o.primary ? 'ub-watch-btn ub-primary' : 'ub-watch-btn';
    return html`
      <div class="ub-watch${quiet}"${o.collapse ? { 'data-collapse': '1' } : ''}>
        <button class="${cls}" type="button">${hero}</button>
        <div class="ub-watch-form" style="display:none;">
          ${stayP}
          ${input}${booked}
          <button class="ub-watch-go" type="button">${o.go ? o.go : H('watchSet')}</button>
          <span class="ub-reassure ub-watch-privacy">${watchPrivacyHTML(o.privacy)}</span>
          <div class="ub-watch-msg" role="status" aria-live="polite"></div>
        </div>
      </div>`;
  }
  const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  function wireWatch(el, query, hooks) {
    const wrap = el.querySelector('.ub-watch');
    if (!wrap) return;
    const sentHook = () => { try { if (hooks && hooks.sent) hooks.sent(); } catch { } };
    const btn = wrap.querySelector('.ub-watch-btn');
    const form = wrap.querySelector('.ub-watch-form');
    const input = wrap.querySelector('.ub-email');
    const go = wrap.querySelector('.ub-watch-go');
    const msg = wrap.querySelector('.ub-watch-msg');
    const say = (node, t, err = false) => { if (!node) return; node.textContent = t; node.classList.toggle('ub-err', !!err); };
    const spamNote = (after, already) => {
      if (!after) return;
      const old = wrap.querySelector('.ub-watch-spam');
      if (old) old.remove();
      const p = document.createElement('p');
      p.className = 'ub-reassure ub-watch-spam';
      p.textContent = T(already ? 'watchSpamAlready' : 'watchSpamNew');
      after.after(p);
    };
    const inline = wrap.getAttribute('data-inline') === '1';
    const returning = wrap.getAttribute('data-return') === '1';
    const collapse = wrap.getAttribute('data-collapse') === '1';
    const prefill = (email) => { if (input && email && !input.value) input.value = email; };
    let opened = false;
    const markOpen = () => { if (opened) return; opened = true; tele('watch_open'); };
    if (inline) { input.addEventListener('focus', markOpen); input.addEventListener('input', markOpen); }
    const submitExtras = () => { if (inline) tele('watch_submit_inline'); if (returning) tele('watch_submit_return'); };
    const box = wrap.querySelector('.ub-booked-box');
    const bookedEl = wrap.querySelector('.ub-booked');
    const line = wrap.querySelector('.ub-booked-check');
    let paidEl = null, cancelEl = null;
    let bookedShown = false;
    const bookedOffered = () => {
      if (bookedShown || !line || (hooks && hooks.replay)) return;
      bookedShown = true; tele('watch_booked_offered');
    };
    let tapMode = false, tapMsg = null, btnIdle = '';
    const enterTapMode = () => {
      if (tapMode || !line || !bookedEl || btn.disabled) return;
      tapMode = true; btnIdle = btn.textContent;
      btn.before(line); btn.before(bookedEl);
      bookedOffered();
    };
    if (inline) bookedOffered();
    const tapSay = (t, err = false) => {
      if (!tapMsg) { tapMsg = document.createElement('div'); tapMsg.className = 'ub-watch-msg ub-tap-msg'; tapMsg.setAttribute('role', 'status'); tapMsg.setAttribute('aria-live', 'polite'); btn.after(tapMsg); }
      say(tapMsg, t, err);
    };
    storageGet('email', (saved) => {
      if (!EMAIL_RE.test(String(saved || '').trim()) || btn.disabled) return;
      if (inline) { form.style.display = 'none'; btn.style.display = 'block'; enterTapMode(); }
      else if (form.style.display === 'none') enterTapMode();
    });
    const rule = wrap.querySelector('.ub-watch-rule');
    const goIdle = go.textContent;
    let bookedOpened = false;
    const isBooked = () => !!(box && box.checked && paidEl);
    const buildBooked = () => {
      if (paidEl) return;
      setMarkup(bookedEl, bookedFieldsHTML(bookedEl.getAttribute('data-cur') || 'USD',
        bookedEl.getAttribute('data-paid') || '', bookedEl.getAttribute('data-ci') || ''));
      paidEl = bookedEl.querySelector('.ub-paid');
      cancelEl = bookedEl.querySelector('.ub-cancel-by');
      [paidEl, cancelEl].forEach((x) => { if (x) x.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); }); });
    };
    if (box && bookedEl) {
      box.addEventListener('change', () => {
        const on = box.checked;
        if (on) buildBooked();
        bookedEl.style.display = on ? 'block' : 'none';
        if (rule) rule.style.display = on ? 'none' : '';
        go.textContent = on ? T('watchMyBooking') : goIdle;
        if (tapMode && !btn.disabled) btn.textContent = on ? T('watchMyBooking') : btnIdle;
        say(msg, '');
        say(tapMsg, '');
        if (!on) return;
        if (inline || tapMode) markOpen();
        if (!bookedOpened) { bookedOpened = true; tele('watch_booked_open'); }
      });
    }
    const bookedFields = () => {
      const paid = parseFloat(String((paidEl && paidEl.value) || '').replace(',', '.'));
      if (!Number.isFinite(paid) || paid <= 0) return { error: T('errPaid') };
      if (cancelEl && cancelEl.validity && cancelEl.validity.badInput) return { error: T('errDate') };
      const cancelBy = String((cancelEl && cancelEl.value) || '').trim();
      if (cancelBy) {
        if (!ISO_DAY.test(cancelBy)) return { error: T('errDate') };
        if (cancelBy < todayLocal()) return { error: T('bookedEnded') };
        if (ISO_DAY.test(String(query.checkIn || '')) && cancelBy > query.checkIn) return { error: T('bookedAfterCi') };
      }
      const fields = {
        booked: true,
        paidNight: Math.round(paid * 100) / 100,
        currency: bookedEl.getAttribute('data-cur') || 'USD',
        gl: bookedEl.getAttribute('data-gl') || 'us',
        bookedOn: siteDisplayName(),
      };
      if (cancelBy) fields.cancelBy = cancelBy;
      return { fields };
    };
    const bookedDone = (extra, say) => {
      tele('watch_booked_submit');
      const until = fmtDay(extra.cancelBy || query.checkIn);
      say(until ? T('bookedDone', until) : T('bookedDoneCheckin'));
      btn.textContent = `\ud83d\udd14 ${T('bookingWatchOn')}`;
      btn.disabled = true; input.disabled = true; go.disabled = true;
      [box, paidEl, cancelEl].forEach((x) => { if (x) x.disabled = true; });
      if (inline || tapMode || collapse) {
        input.style.display = 'none'; go.style.display = 'none'; btn.style.display = 'block';
        if (line) line.style.display = 'none';
        if (bookedEl) bookedEl.style.display = 'none';
      }
    };
    const workerErr = (f) => (f && typeof f.werr === 'string' && f.werr.trim() ? werrText(f.werr.trim().slice(0, 200)) : '');
    const sendWatch = (email, extra, cb) => {
      try {
        const watch = { email, hotel: query.hotelName, checkIn: query.checkIn, checkOut: query.checkOut, adults: query.adults };
        if (query.loc) watch.loc = query.loc;
        if (query.alt) watch.alt = query.alt;
        if (bookedEl) {
          const c = bookedEl.getAttribute('data-cur'), g = bookedEl.getAttribute('data-gl');
          if (c) watch.currency = c;
          if (g) watch.gl = g;
        }
        if (extra) Object.assign(watch, extra);
        chrome.runtime.sendMessage(
          { type: 'UNDERBOOK_WATCH', watch },
          (r) => {
            const err = chrome.runtime.lastError;
            cb(err || !r || !r.ok ? null : r, err ? null : (r || null));
          },
        );
      } catch { cb(null, null); }
    };
    const oneTapSuccess = (r, email) => {
      btn.textContent = `\ud83d\udd14 ${T(r.already ? 'watchAlready' : r.watching ? 'onetapWatching' : 'onetapPending')}`;
      btn.disabled = true;
      spamNote(btn, !!r.already);
      if (line) line.style.display = 'none';
      if (box) box.disabled = true;
      if (!wrap.querySelector('.ub-change-email')) {
        const link = document.createElement('button');
        link.type = 'button';
        link.className = 'ub-change-email';
        link.textContent = T('changeEmail');
        link.addEventListener('click', () => {
          link.remove();
          const sp = wrap.querySelector('.ub-watch-spam');
          if (sp) sp.remove();
          prefill(email);
          form.style.display = 'block';
          input.style.display = ''; go.style.display = '';
          input.disabled = false; go.disabled = false;
          input.focus(); try { input.select(); } catch { }
        });
        wrap.appendChild(link);
      }
    };
    const oneTap = (email) => {
      let extra = null;
      if (tapMode && isBooked()) {
        const v = bookedFields();
        if (v.error) { tapSay(v.error, true); return; }
        extra = v.fields;
      }
      if (!opened) { opened = true; tele('watch_open'); }
      tele('watch_submit'); tele('watch_onetap'); submitExtras(); sentHook();
      storageSet('email', email);
      const idle = btn.textContent;
      btn.disabled = true; btn.textContent = T('settingUp');
      say(tapMsg, '');
      sendWatch(email, extra, (r, failed) => {
        if (extra) {
          if (!r) { btn.disabled = false; btn.textContent = idle; tapSay(workerErr(failed) || T('watchFailed'), true); return; }
          bookedDone(extra, tapSay);
          return;
        }
        if (!r) {
          btn.disabled = false; btn.textContent = idle;
          prefill(email);
          form.style.display = 'block';
          say(msg, T('watchFailed'), true);
          input.focus();
          return;
        }
        oneTapSuccess(r, email);
      });
    };
    btn.addEventListener('click', () => {
      if (!inline && form.style.display !== 'none') { form.style.display = 'none'; return; }
      storageGet('email', (saved) => {
        if (btn.disabled) return;
        const known = String(saved || '').trim();
        if (EMAIL_RE.test(known)) { oneTap(known); return; }
        form.style.display = 'block';
        if (inline) { btn.style.display = 'none'; markOpen(); } else { tele('watch_open'); if (collapse) btn.style.display = 'none'; }
        bookedOffered();
        input.focus();
      });
    });
    const submit = () => {
      const email = (input.value || '').trim();
      if (!EMAIL_RE.test(email)) { say(msg, T('errEmail'), true); return; }
      let extra = null;
      if (isBooked()) {
        const v = bookedFields();
        if (v.error) { say(msg, v.error, true); return; }
        extra = v.fields;
      }
      if (inline) markOpen();
      tele('watch_submit');
      submitExtras(); sentHook();
      storageSet('email', email);
      go.disabled = true; say(msg, T('settingUp'));
      sendWatch(email, extra, (r, failed) => {
        go.disabled = false;
        if (!r) { say(msg, (extra && workerErr(failed)) || T('watchFailed'), true); return; }
        if (extra) { bookedDone(extra, (t) => say(msg, t)); return; }
        if (r.already) {
          say(msg, T('watchAlready'));
          btn.textContent = `\ud83d\udd14 ${T(r.watching ? 'priceWatchOn' : 'watchOn')}`;
        } else if (r.watching) {
          say(msg, `\u2713 ${T('watchingAt', approx(night(moneyWatch(r.watching, r.currency))), T(r.totalRate ? 'basisAllIn' : r.listedRate ? 'basisListed' : 'basisPre'), email)}`);
          btn.textContent = `\ud83d\udd14 ${T('priceWatchOn')}`;
        } else {
          say(msg, `\u2713 ${T('watchingPending', email)}`);
          btn.textContent = `\ud83d\udd14 ${T('watchOn')}`;
        }
        spamNote(msg, !!r.already);
        btn.disabled = true; input.disabled = true;
        if (line) line.style.display = 'none';
        if (box) box.disabled = true;
        if (inline || collapse) { input.style.display = 'none'; go.style.display = 'none'; btn.style.display = 'block'; }
      });
    };
    go.addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
  }
  const GO_ORIGIN = 'http://127.0.0.1:47391';
  const PAGE_SITES = [['booking.com', 'booking.com'], ['expedia.', 'expedia'], ['hotels.com', 'hotels.com'], ['hoteis.com', 'hoteis.com'], ['hoteles.com', 'hoteles.com'], ['agoda.', 'agoda'], ['trip.com', 'trip.com'], ['priceline.com', 'priceline']];
  const PAGE_SITE_NAMES = { 'booking.com': 'Booking.com', expedia: 'Expedia', 'hotels.com': 'Hotels.com', 'hoteis.com': 'Hoteis.com', 'hoteles.com': 'Hoteles.com', agoda: 'Agoda', 'trip.com': 'Trip.com', priceline: 'Priceline' };
  function pageSiteKey() {
    const h = String(location.hostname || '').toLowerCase();
    for (const [host, key] of PAGE_SITES) if (h === host || h.endsWith('.' + host) || (host.endsWith('.') && h.includes(host))) return key;
    return null;
  }
  const HC_NAMES = ['hotels.com', 'hoteis.com', 'hoteles.com'];
  const SAME_SELLER = { 'hotels.com': HC_NAMES, 'hoteis.com': HC_NAMES, 'hoteles.com': HC_NAMES };
  function isPageSite(source, key) {
    const s = String(source || '').toLowerCase();
    for (const k of SAME_SELLER[key] || [key]) {
      for (let i = s.indexOf(k); i >= 0; i = s.indexOf(k, i + 1)) {
        const before = i === 0 ? '' : s[i - 1], after = s[i + k.length] || '';
        if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) return true;
      }
    }
    return false;
  }
  const FEE_KIND = /\b(resort|destination|facility|amenity|urban)\s+(?:fee|charge)s?\b/i;
  const FEE_ITEM = /^(?:US)?\$\s?(\d{1,4}(?:\.\d{1,2})?)\s+(resort|destination|facility|amenity|urban)\s+(?:fee|charge)\s+per\s+(night|stay)$/i;
  const FEE_NOT = /\b(no|not|never|without|waived|free of|zero)\b[^.]{0,40}\b(resort|destination|facility|amenity|urban)\s+(fee|charge)|\b(resort|destination|facility|amenity|urban)\s+(fee|charge)s?\s+(is|are|will be|has been|have been)\s+(not|waived|removed|eliminated)\b/i;
  const feeKind = (w) => (/^resort$/i.test(w) ? 'resort' : /^destination$/i.test(w) ? 'destination' : 'property');
  function pageFee() {
    try {
      if (pageSiteKey() !== 'booking.com' || pageCurrency(true) !== 'USD') return null;
      const table = document.getElementById('hprt-table');
      const blocks = table ? [...table.querySelectorAll('.hptr-taxinfo-block')] : [];
      if (!blocks.length) return null;
      const items = (el) => {
        if (!el) return [];
        const m = String(el.textContent || '').replace(/\s+/g, ' ').trim().match(/^(Included|Excluded):\s*(.*)$/);
        return m ? m[2].split(/\s*,\s*/).filter(Boolean) : null;
      };
      const seen = new Set();
      let found = null, withFee = 0;
      for (const b of blocks) {
        const inc = items(b.querySelector('.js-us-included-fees')), exc = items(b.querySelector('.js-us-excluded-fees'));
        if (inc === null || exc === null) return null;
        if (exc.some((x) => FEE_KIND.test(x))) return null;
        const f = inc.filter((x) => FEE_KIND.test(x));
        if (f.length > 1) return null;
        if (!f.length) continue;
        const m = f[0].match(FEE_ITEM);
        if (!m) return null;
        seen.add(`${Number(m[1])}|${m[2].toLowerCase()}|${m[3].toLowerCase()}`);
        found = m; withFee++;
      }
      if (seen.size > 1) return null;
      if (found) return withFee === blocks.length ? { where: 'price', kind: feeKind(found[2]), amount: Number(found[1]), per: found[3].toLowerCase() } : null;
      const box = document.querySelector('[data-testid="PropertyFinePrintDesktop-wrapper"]') || document.getElementById('important_info');
      if (!box) return null;
      const hits = [...new Set([...box.querySelectorAll('p, li')].map((e) => String(e.textContent || '').replace(/\s+/g, ' ').trim())
        .filter((t) => t.length <= 240 && FEE_KIND.test(t) && /\$\s?\d/.test(t) && !FEE_NOT.test(t)))];
      if (!hits.length || hits.length > 2) return null;
      let quote = hits[0].replace(/\s*,?\s*(?:(?:that|which)\s+)?includes?\s*:\s*$/i, '').replace(/\s*[:;,.]\s*$/, '');
      if (quote.length > 160) quote = `${quote.slice(0, 157).replace(/\s+\S*$/, '')}...`;
      return { where: 'fine', kind: feeKind(hits[0].match(FEE_KIND)[1]), quote };
    } catch { return null; }
  }
  function termsLineHTML(res, listing, party) {
    if (!listing) return '';
    const parts = [];
    const fc = listing.freeCancellation;
    if (fc === true) parts.push(T('termsFree'));
    else if (res && res.fcData >= 1) parts.push(T(fc === false ? 'termsNoFree' : 'termsCancelUnknown'));
    const room = Array.isArray(listing.rooms) && listing.rooms.length ? String(listing.rooms[0] || '').replace(/\s+/g, ' ').trim() : '';
    parts.push(room ? T('termsRoom', room.length > 70 ? `${room.slice(0, 67)}...` : room) : T('termsNoRoom'));
    if (Number.isInteger(party) && party >= 1) parts.push(party === 1 ? T('termsAdult') : T('termsAdults', party));
    return html`<span class="ub-terms">${parts.join(' \u00b7 ')}</span>`;
  }
  function hostAbove(res) {
    const key = pageSiteKey();
    if (!key || !res) return null;
    const all = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source);
    const price = (s) => (s.allIn != null ? s.allIn : s.nightly);
    const isMine = (s) => isPageSite(s.source, key);
    const mine = all.filter((s) => isMine(s) && price(s) != null);
    const others = all.filter((s) => !isMine(s) && price(s) != null);
    if (!mine.length || !others.length) return null;
    const lowest = (xs) => xs.reduce((a, b) => (price(b) < price(a) ? b : a));
    const m = lowest(mine);
    const cheapAny = lowest(others);
    const roomed = others.filter((s) => s.rooms && s.rooms.length);
    const cheapRoomed = roomed.length ? lowest(roomed) : null;
    const c = cheapRoomed && price(cheapRoomed) <= 1.02 * price(cheapAny) ? cheapRoomed : cheapAny;
    if (price(m) < 1.05 * price(c)) return null;
    return { mine: m.source, minePrice: price(m), source: c.source, price: price(c), room: (c.rooms && c.rooms[0]) || '',
      fc: c.freeCancellation === true, link: c.link || null, pct: Math.round(100 * (1 - price(c) / price(m))), listing: c };
  }
  function amountOf(t) {
    const m = /\d[\d.,'\u2019\u00a0\u202f ]*/.exec(String(t || ''));
    if (!m) return null;
    const s = m[0].replace(/[\s\u00a0\u202f'\u2019]/g, '').replace(/[.,]+$/, '');
    const dec = /[.,](\d{1,2})$/.exec(s);
    const whole = (dec ? s.slice(0, dec.index) : s).replace(/[.,]/g, '');
    if (!/^\d+$/.test(whole)) return null;
    const v = Number(dec ? `${whole}.${dec[1]}` : whole);
    return Number.isFinite(v) && v > 0 ? v : null;
  }
  const roomNameKey = (s) => String(s || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  function pageRooms() {
    try {
      if (pageSiteKey() !== 'booking.com') return null;
      const table = document.getElementById('hprt-table');
      if (!table) return null;
      const clean = (t) => String(t || '').replace(/\s+/g, ' ').trim();
      const names = new Map();
      for (const a of table.querySelectorAll('[data-room-id]')) {
        const n = a.querySelector('.hprt-roomtype-icon-link');
        if (n && clean(n.textContent)) names.set(String(a.getAttribute('data-room-id')), clean(n.textContent));
      }
      const out = [];
      let last = '';
      for (const tr of table.querySelectorAll('tbody tr')) {
        const own = tr.querySelector('.hprt-roomtype-icon-link');
        if (own && clean(own.textContent)) last = clean(own.textContent);
        const holder = tr.hasAttribute('data-block-id') ? tr : tr.querySelector('[data-block-id]');
        const parts = String((holder && holder.getAttribute('data-block-id')) || '').split('_');
        const name = (parts[0] && names.get(parts[0])) || last;
        const shown = tr.querySelector('.bui-price-display__value');
        let price = shown ? amountOf(shown.textContent) : null;
        if (price == null) {
          const one = tr.querySelector('select option[value="1"]');
          const m = one && /\(([^)]*)\)/.exec(one.textContent || '');
          price = m ? amountOf(m[1]) : null;
        }
        if (!name || price == null) continue;
        const exc = tr.querySelector('.js-us-excluded-fees');
        out.push({ name, price, occ: /^\d{1,2}$/.test(parts[2] || '') ? Number(parts[2]) : null, pre: !!exc && /\d\s?%/.test(exc.textContent || '') });
      }
      return out.length ? out : null;
    } catch { return null; }
  }
  function pageRoomLow(name, adults, nights) {
    const rows = pageRooms();
    const want = roomNameKey(name);
    if (!rows || !want || !(nights > 0)) return null;
    const mine = rows.filter((r) => roomNameKey(r.name) === want && (r.occ == null || r.occ >= adults));
    if (!mine.length) return null;
    const low = mine.reduce((a, b) => (b.price < a.price ? b : a));
    return { perNight: low.price / nights, pre: low.pre };
  }
  function pageProofOf(res, verdict, proof, hostListing, lowest, query) {
    const key = pageSiteKey();
    const all = res && res.pageProofs;
    if (!key || !hostListing || !all || typeof all !== 'object') return null;
    const pp = Object.prototype.hasOwnProperty.call(all, key) ? all[key] : null;
    const num = (x) => typeof x === 'number' && Number.isFinite(x);
    if (!pp || typeof pp !== 'object' || !pp.source || !pp.pageSource || !pp.room || !pp.pageRoom || !num(pp.allIn) || !num(pp.pageAllIn) || !num(hostListing.allIn)) return null;
    if (isPageSite(pp.source, key) || !isPageSite(pp.pageSource, key) || !(pp.allIn <= pp.pageAllIn * 0.95) || pp.pageAllIn < hostListing.allIn) return null;
    if (lowest && lowest.allIn != null && hostListing.allIn <= lowest.allIn) return null;
    let unconfirmed;
    if (verdict === 'UNVERIFIED_LOWER') unconfirmed = true;
    else if (verdict === 'REAL_LOWER_MATCHED') {
      const on = proof ? (Array.isArray(proof.sameOn) && proof.sameOn.length ? proof.sameOn : [{ source: proof.goingSource }]) : [];
      unconfirmed = !on.some((x) => x && isPageSite(x.source, key));
    } else unconfirmed = !!hostAbove(res);
    if (!unconfirmed) return null;
    if (key === 'booking.com') {
      const nights = stayNights(query);
      const adults = Math.max(1, Math.round(Number(query && query.adults) || 2));
      const cur = pageCurrency(true);
      const low = nights > 0 && cur && cur === String(res.currency || 'USD') ? pageRoomLow(pp.pageRoom, adults, nights) : null;
      if (!low) return null;
      const other = low.pre && !pp.allInEstimated && num(pp.nightly) ? pp.nightly : pp.allIn;
      const shown = low.pre && num(pp.pageBeforeTax) ? pp.pageBeforeTax : pp.pageAllIn;
      if (!(other <= low.perNight * 0.95) || low.perNight < shown * 0.98) return null;
    }
    const pricier = pp.pageAllIn !== hostListing.allIn;
    const base = pricier
      ? { source: pp.pageSource, allIn: pp.pageAllIn, nightly: num(pp.pageNightly) ? pp.pageNightly : pp.pageAllIn, beforeTax: num(pp.pageBeforeTax) ? pp.pageBeforeTax : null,
        rooms: [pp.pageRoom], ...(pp.pageAllInEstimated ? { allInEstimated: true } : {}) }
      : hostListing;
    return {
      proof: { source: pp.source, nightly: num(pp.nightly) ? pp.nightly : pp.allIn, allIn: pp.allIn, link: pp.link || null, freeCancellation: pp.freeCancellation, room: pp.room,
        goingRoom: pp.pageRoom, goingSource: pp.pageSource, sameOn: [{ source: pp.pageSource, room: pp.pageRoom }],
        ...(pp.memberPrice ? { memberPrice: pp.memberPrice } : {}), ...(pp.allInEstimated ? { allInEstimated: true } : {}) },
      here: { source: pp.pageSource, room: pp.pageRoom },
      base,
      pricier,
    };
  }
  function hostListed(res) {
    const key = pageSiteKey();
    if (!key || !res) return false;
    const all = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source);
    return all.some((s) => isPageSite(s.source, key) && (s.allIn != null || s.nightly != null));
  }
  function parityTail(res, posOther) {
    const price = (s) => (s.allIn != null ? s.allIn : s.nightly);
    const listed = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source && price(s) != null);
    const away = (res.otherCountry || []).filter((s) => s && s.source && price(s) != null);
    const key = pageSiteKey();
    const say = (ref, name, here) => {
      const under = (s) => price(s) <= 0.95 * ref && !(here && isPageSite(s.source, key));
      if (listed.some(under)) return null;
      const forYou = away.some(under);
      const k = here ? (forYou ? 'parityForYouSite' : 'parityCheckedSite') : (forYou ? 'parityForYouGoing' : 'parityCheckedGoing');
      return { text: here ? H(k, name) : H(k), here };
    };
    const mine = key && !posOther ? listed.filter((s) => isPageSite(s.source, key)) : [];
    if (mine.length) {
      const m = mine.reduce((a, b) => (price(b) < price(a) ? b : a));
      const t = say(price(m), String(m.source), true);
      if (t) return t;
    }
    const going = res.consensusAllIn != null ? res.consensusAllIn : res.consensus;
    return going != null ? say(going, '', false) : null;
  }
  function parityOpenOf(res) {
    const key = pageSiteKey();
    if (!key || !res) return null;
    const all = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source && !s.country);
    const mineAll = all.filter((s) => isPageSite(s.source, key) && (s.allIn != null || s.nightly != null));
    if (!mineAll.length) return null;
    const allInBasis = mineAll.some((s) => s.allIn != null);
    const price = (s) => (allInBasis ? s.allIn : s.nightly);
    const priced = all.filter((s) => price(s) != null);
    const mine = priced.filter((s) => isPageSite(s.source, key));
    const others = priced.filter((s) => !isPageSite(s.source, key));
    if (!mine.length || !others.length) return null;
    const m = mine.reduce((a, b) => (price(b) < price(a) ? b : a));
    const mp = price(m);
    const anyPrice = (s) => (s.allIn != null ? s.allIn : s.nightly);
    if (all.some((s) => !isPageSite(s.source, key) && anyPrice(s) != null && anyPrice(s) <= 0.95 * mp)) return null;
    const lo = others.reduce((a, b) => (price(b) < price(a) || (price(b) === price(a) && b.link && !a.link) ? b : a));
    if (!(price(lo) < mp) || !lo.link) return null;
    return { listing: lo, price: price(lo), mine: m, minePrice: mp, allIn: allInBasis };
  }
  const CARD_SITE_OF = { 'booking.com': 'booking', expedia: 'expedia', 'hotels.com': 'hotels', 'hoteis.com': 'hotels', 'hoteles.com': 'hotels', agoda: 'agoda', 'trip.com': 'trip', priceline: 'priceline' };
  function cardSite() { return CARD_SITE_OF[pageSiteKey()] || 'other'; }
  const cardAnswer = (root) => (root ? root.querySelector('.ub-body > .ub-headline, .ub-body > .ub-win') : null);
  function cardMark(el, type, replay, kind = type) {
    try {
      const a = cardAnswer(el);
      if (!a) return;
      const site = cardSite();
      a.setAttribute('data-ub-card', type);
      a.setAttribute('data-ub-site', site);
      if (replay) placeFolded.add(a);
      if (!replay) { tele(`card_shown:${type}`); tele(`card_site:${site}`); cmpMark(kind); }
      const list = !!el.querySelector('.ub-body > .ub-pick');
      if (list && !replay) listMark(el, type);
      const go = (b) => {
        if (!a.isConnected || a.hasAttribute('data-ub-went')) return;
        a.setAttribute('data-ub-went', '1');
        tele(`card_go:${type}`); tele(`card_go_site:${site}`);
        if (list) { tele(`card_list_go:${b.getAttribute('data-ub-row') || 'lead'}`); listDay('card_list_go_day', 'list_go_day'); }
        if (el.classList.contains('ub-fold')) tele(`card_go_fold:${type}`);
      };
      el.querySelectorAll('.ub-body a.ub-cta').forEach((b) => {
        const note = () => afterPressNote(b.getAttribute('href'), type);
        b.addEventListener('click', () => { go(b); note(); });
        b.addEventListener('auxclick', (e) => { if (e.button === 1) { go(b); note(); } });
      });
    } catch { }
  }
  function listMark(el, type) {
    tele(`card_list:${type}`);
    el.querySelectorAll('.ub-body > a.ub-pick2').forEach((x) => tele(`card_list_row:${x.getAttribute('data-ub-row')}`));
    listDay('card_list_day', 'list_day');
  }
  function listDay(ev, key) {
    try {
      const day = new Date().toISOString().slice(0, 10);
      storageGet(key, (d) => { if (d === day) return; storageSet(key, day); tele(ev); });
    } catch { }
  }
  function cmpWeek(now) {
    const t = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
    const n = Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7);
    return `${t.getUTCFullYear()}-W${String(n).padStart(2, '0')}`;
  }
  function cmpMark(kind) {
    try {
      const now = new Date(), day = now.toISOString().slice(0, 10), wk = cmpWeek(now);
      storageGet('cmp_day', (d) => { firstCard(kind, !!d); if (d === day) return; storageSet('cmp_day', day); tele('cmp_day'); });
      storageGet('cmp_wk', (w) => { if (w === wk) return; storageSet('cmp_wk', wk); tele('cmp_wk'); });
    } catch { }
  }
  function firstCard(kind, earlier) {
    storageGet('first_card', (v) => {
      if (v === '1') return;
      if (welcomeTry()) { if (!v && !earlier) storageSet('first_card', 'try'); return; }
      storageSet('first_card', '1');
      if (v === 'try' || !earlier) tele(`first_card:${kind}`);
    });
  }
  function cardClosed(el) {
    try {
      quietClosed(el);
      const a = el.querySelector('.ub-body > [data-ub-card]');
      if (!a) return;
      tele(`card_close:${a.getAttribute('data-ub-card')}`);
      tele(`card_close_site:${a.getAttribute('data-ub-site') || 'other'}`);
    } catch { }
  }
  const AP_KINDS = ['same', 'unconf', 'parity', 'none'];
  const AP_MS = 24 * 60 * 60 * 1000;
  const AP_MAX = 10;
  const AP_CONFIRM_PATH = /(^|\/)(confirm|confirmation)(\.html?)?(\/|$)/i;
  function regDomain(host) {
    const p = String(host || '').toLowerCase().replace(/\.$/, '').split('.');
    if (p.length < 2 || p.some((x) => !/^[a-z0-9-]{1,63}$/.test(x)) || /^\d+$/.test(p[p.length - 1])) return '';
    const n = p.length >= 3 && /^[a-z]{2}$/.test(p[p.length - 1]) && /^(co|com|net|org|ac|gov|edu|ne|or|go)$/.test(p[p.length - 2]) ? 3 : 2;
    return p.slice(-n).join('.');
  }
  function pressDomains(href) {
    const out = [];
    const add = (h) => { const d = regDomain(h); if (d && !/^google\./.test(d) && d !== 'workers.dev' && d !== 'underbook.co' && !out.includes(d)) out.push(d); };
    if (!href) return out;
    try {
      let u = new URL(String(href));
      let name = '';
      if (u.origin === GO_ORIGIN && u.pathname === '/go') { name = u.searchParams.get('s') || ''; u = new URL(u.searchParams.get('u') || ''); }
      if (/(^|\.)google\.[a-z.]+$/i.test(u.hostname)) {
        const dest = u.searchParams.get('pcurl') || u.searchParams.get('adurl');
        if (dest) { try { add(new URL(dest).hostname); } catch { } }
      } else if (/^https?:$/.test(u.protocol)) add(u.hostname);
      const s = String(name).trim().toLowerCase();
      if (/^[a-z0-9][a-z0-9-]*(\.[a-z0-9-]+)+$/.test(s)) add(s);
    } catch { }
    return out.slice(0, 2);
  }
  function apRead(cb) {
    storageGet('after_press', (raw) => {
      let a = [];
      try { a = raw ? JSON.parse(raw) : []; } catch { a = []; }
      if (!Array.isArray(a)) a = [];
      const now = Date.now();
      const live = a.filter((p) => p && Array.isArray(p.d) && p.d.length && p.d.every((d) => typeof d === 'string') && AP_KINDS.includes(p.k)
        && Number(p.t) > now - AP_MS && Number(p.t) <= now + 60000);
      cb(live, live.length !== a.length);
    });
  }
  function apWrite(a) { storageSet('after_press', a.length ? JSON.stringify(a.slice(0, AP_MAX)) : ''); }
  function afterPressNote(href, kind) {
    try {
      const d = pressDomains(href);
      if (!d.length || !AP_KINDS.includes(kind)) return;
      apRead((a) => apWrite([{ d, t: Date.now(), k: kind, c: 0 }, ...a.filter((p) => !p.d.some((x) => d.includes(x)))]));
    } catch { }
  }
  let apLooked = null;
  function afterPressLook() {
    try {
      const path = String(location.pathname || '');
      if (apLooked === `${location.hostname}${path}`) return;
      apLooked = `${location.hostname}${path}`;
      const booked = !!confirmSite() || AP_CONFIRM_PATH.test(path);
      const step = booked || isPurchaseStepUrl();
      const here = step ? regDomain(location.hostname) : '';
      apRead((a, stale) => {
        let moved = stale;
        const keep = [];
        for (const p of a) {
          if (!here || !p.d.includes(here)) { keep.push(p); continue; }
          if (!p.c) { tele(`after_press_checkout:${p.k}`); p.c = 1; moved = true; }
          if (booked) { tele(`after_press_booked:${p.k}`); moved = true; continue; }
          keep.push(p);
        }
        if (moved) apWrite(keep);
      });
    } catch { }
  }
  try { window.__underbookRegDomain = regDomain; window.__underbookPressDomains = pressDomains; } catch { }
  function cardExtras() { try { return window.__underbookCardExtras === true; } catch { return false; } }
  const CARD_LIST = true;
  function cardList() { try { return CARD_LIST && window.__underbookCardList !== false; } catch { return CARD_LIST; } }
  const SHARE_BASE = 'https://underbook.co/hotel-price-checker';
  const shareRowHTML = () => html`
      <div class="ub-share-row">
        <button class="ub-share" type="button">${H('shareBtn')}</button>
        <span class="ub-share-msg" role="status" aria-live="polite"></span>
        <input class="ub-share-url" type="text" readonly aria-label="${T('shareLinkLabel')}" style="display:none;" />
      </div>`;
  function shareFor(query, says, o) {
    const day = /^\d{4}-\d{2}-\d{2}$/;
    if (!says || !query || !query.hotelName || !day.test(String(query.checkIn || '')) || !day.test(String(query.checkOut || ''))) return null;
    const hotel = String(query.hotelName).trim().slice(0, 120);
    const party = Number(query.adults) || 2;
    const p = new URLSearchParams({ hotel, in: query.checkIn, out: query.checkOut, adults: String(Math.min(6, Math.max(1, Math.round(party)))),
      cur: String(CUR || 'USD').toUpperCase(), src: 'share', via: 'ext' });
    const now = new Date();
    const checked = fmtDay(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`);
    const text = `${T('shareIntro', checked, hotel, stayDates(query.checkIn, query.checkOut), P('nAdults', party))} ${says}` +
      (o.pricedFor ? ` ${T('sharePerRoom', P('nAdults', o.pricedFor))}` : o.clamped ? ` ${T('shareClamped')}` : '') +
      (o.feesUnv ? ` ${T('shareFees')}` : o.allIn ? ` ${T('allInDef')}` : '') +
      (o.checkedN ? ` ${P('shareChecked', o.checkedN)}` : '') +
      ` ${T('shareAgain')}`;
    return { url: `${SHARE_BASE}?${p.toString()}`, text: tidyText(text) };
  }
  function wireShare(body, share) {
    const row = body.querySelector('.ub-share-row');
    if (!row) return;
    const btn = row.querySelector('.ub-share'), msg = row.querySelector('.ub-share-msg'), box = row.querySelector('.ub-share-url');
    let counted = false;
    btn.addEventListener('click', async () => {
      if (!counted) { counted = true; tele('ext_share'); }
      msg.textContent = ''; box.style.display = 'none';
      try {
        await navigator.clipboard.writeText(`${share.text}\n${share.url}`);
        msg.textContent = T('shareCopied');
      } catch {
        box.value = share.url; box.style.display = 'block';
        msg.textContent = T('shareCopyHand');
        try { box.focus(); box.select(); } catch { }
      }
    });
  }
  function goHref(link, source) {
    if (!link) return null;
    if (link.indexOf(GO_ORIGIN + '/go?') === 0) return link + '&ch=ext';
    return GO_ORIGIN + '/go?u=' + encodeURIComponent(link) + '&s=' + encodeURIComponent(source || '') + '&ch=ext';
  }
  const TRUST_PAGE_RE = /^is-[a-z0-9]+(?:-[a-z0-9]+)*-legit$/;
  const TRUST_SITE_BASE = 'https://underbook.co/';
  function trustNoteFor(res, source) {
    const all = res && res.siteNotes;
    if (!all || typeof all !== 'object' || !source) return null;
    const n = Object.prototype.hasOwnProperty.call(all, source) ? all[source] : null;
    if (!n || typeof n !== 'object') return null;
    const page = typeof n.legit === 'string' && TRUST_PAGE_RE.test(n.legit) && typeof n.name === 'string' && n.name.trim() ? n.legit : '';
    const signIn = n.signIn === true;
    return page || signIn ? { page, name: page ? n.name.trim().slice(0, 40) : '', signIn } : null;
  }
  function trustLineHTML(res, listing) {
    const t = trustNoteFor(res, listing && listing.source);
    if (!t) return '';
    const link = t.page
      ? html`<a class="ub-trust-link" target="_blank" rel="noopener noreferrer" href="${TRUST_SITE_BASE + t.page}">${H('trustLegit', t.name)}</a>` : '';
    return html`<p class="ub-trust">${t.signIn ? H('trustSignIn') : ''}${t.signIn && link ? ' ' : ''}${link}</p>`;
  }
  function wireTrustLine(body) {
    const a = body && body.querySelector('a.ub-trust-link');
    if (!a) return;
    let sent = false;
    const send = () => { if (sent) return; sent = true; tele('legit_click'); };
    a.addEventListener('click', send);
    a.addEventListener('auxclick', (e) => { if (e.button === 1) send(); });
  }
  function noPriceAnswer(res) {
    return (!res || !res.ok || res.consensus == null) && !(res && res.labelled && Array.isArray(res.labelled.otherCountry) && res.labelled.otherCountry.length);
  }
  function emptyWords(query, res) {
    const partyN = (query && Number(query.adults)) || 0;
    const reason = res && res.reason;
    const notFound = reason === 'not_found';
    const opens = /^\d{4}-\d{2}-\d{2}$/.test(String((res && res.opens) || '')) ? fmtDay(res.opens) : '';
    const emptyMsg = notFound
      ? T('emptyNotFound')
      : opens
      ? T('emptyFar', opens)
      : partyN >= 3
        ? T('emptyParty', P('nAdults', partyN))
        : reason === 'zero_rates'
          ? T('emptyZero')
          : T('emptyGeneric');
    const npKind = notFound ? 'not_found' : partyN >= 3 ? 'party' : reason === 'zero_rates' ? 'zero_rates' : 'other';
    return { partyN, notFound, opens, emptyMsg, npKind };
  }
  async function renderResult(query, res, replay = false) {
    const el = ensureBanner();
    const body = el.querySelector('.ub-body');
    if (!replay) reviewCountBanner();
    if (!res || !res.ok || res.consensus == null) {
      if (!replay) tele('banner_shown', 'none');
      if (res && res.labelled && Array.isArray(res.labelled.otherCountry) && res.labelled.otherCountry.length) {
        renderLabelled(query, res.labelled);
        toolbarResult('checked', T('notePos', countryPhrase(res.labelled.pointOfSale), CUR));
        cardMark(el, 'none', replay, 'country');
        ndAutoTop(el);
        return;
      }
      const { partyN, notFound, opens, emptyMsg, npKind } = emptyWords(query, res);
      toolbarResult('checked', emptyMsg);
      const streak = replay ? 0 : await noneStreakBump();
      if (streak >= 3) {
        renderTerminal(notFound
          ? T('streakNotFound')
          : opens
          ? emptyMsg
          : partyN >= 3
            ? T('streakParty', P('nAdults', partyN))
            : T('streakGeneric'));
        cardMark(el, 'none', replay, 'empty');
        ndAutoTop(el);
        quietArm(el, query, res);
        return;
      }
      if (query && query.hotelName && query.checkIn && query.checkOut) {
        renderEmptyWithWatch(query, emptyMsg, replay, npKind);
        cardMark(el, 'none', replay, 'empty');
        ndAutoTop(el);
        quietArm(el, query, res);
        return;
      }
      renderTerminal(emptyMsg);
      cardMark(el, 'none', replay, 'empty');
      ndAutoTop(el);
      return;
    }
    const { consensus } = res;
    let verdict = res.verdict;
    const hostListing = (() => {
      const key = pageSiteKey();
      if (!key) return null;
      const mine = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source && s.allIn != null && isPageSite(s.source, key));
      return mine.length ? mine.reduce((a, b) => (b.allIn < a.allIn ? b : a)) : null;
    })();
    const proofIn = verdict === 'REAL_LOWER_MATCHED' && res.roomMatch && res.roomMatch.proof && res.roomMatch.proof.source ? res.roomMatch.proof : null;
    const lowest = res.cheapest;
    const proofNotCheaperHere = !!(proofIn && lowest && !(proofIn.source === lowest.source && proofIn.nightly === lowest.nightly)
      && hostListing && proofIn.allIn != null && hostListing.allIn <= proofIn.allIn);
    if (proofNotCheaperHere) verdict = 'UNVERIFIED_LOWER';
    const pageProof = pageProofOf(res, verdict, proofNotCheaperHere ? null : proofIn, hostListing, lowest, query);
    if (pageProof) verdict = 'REAL_LOWER_MATCHED';
    const proof = pageProof ? pageProof.proof : proofNotCheaperHere ? null : proofIn;
    const proofIsLowest = !!(proof && lowest && proof.source === lowest.source && proof.nightly === lowest.nightly);
    const cheapest = proof && !proofIsLowest
      ? { source: proof.source, nightly: proof.nightly, allIn: proof.allIn, link: proof.link || null, freeCancellation: proof.freeCancellation, rooms: [proof.room],
        ...(proof.memberPrice ? { memberPrice: proof.memberPrice } : {}), ...(proof.allInEstimated ? { allInEstimated: true } : {}) }
      : lowest;
    const sameOn = proof ? (Array.isArray(proof.sameOn) && proof.sameOn.length ? proof.sameOn : [{ source: proof.goingSource, room: proof.goingRoom }]).filter((x) => x && x.source) : [];
    const pageKey = pageSiteKey();
    const sameHere = pageProof ? pageProof.here : pageKey ? sameOn.find((x) => isPageSite(x.source, pageKey)) || null : null;
    const roomScope = !proof ? null : sameHere ? 'here' : hostListing ? 'page' : 'elsewhere';
    const pageName = hostListing ? String(hostListing.source) : (PAGE_SITE_NAMES[pageKey] || '');
    const baseListing = pageProof ? pageProof.base : hostListing;
    if (!replay) {
      tele('banner_shown', (roomScope === 'page' ? 'UNVERIFIED_LOWER' : verdict) || 'none');
      if (pageProof) tele('page_proof');
      noneStreakReset();
    }
    const partyN = (query && Number(query.adults)) || 0;
    let partyNote = (res.pricedFor != null && partyN > Number(res.pricedFor))
      ? html`<span class="ub-note ub-warn ub-party">${T('notePricedFor', P('nAdults', Number(res.pricedFor)), P('nAdults', partyN))}</span>`
      : (res.adultsClamped && partyN > 6)
        ? html`<span class="ub-note ub-warn ub-party">${H('noteClamped', String(partyN))}</span>`
        : '';
    const termsParty = res.pricedFor != null && partyN > Number(res.pricedFor) ? Number(res.pricedFor) : res.adultsClamped && partyN > 6 ? 6 : partyN;
    const termsOf = (listing) => termsLineHTML(res, listing, termsParty);
    CUR = res.currency || 'USD';
    const seenNote = replay ? '' : await seenCheck(query, res);
    const trip = await tripRead(query);
    const returning = !!seenNote;
    let warnNote = partyNote;
    partyNote = cat(partyNote, seenNote);
    const dropNote = replay ? '' : await dropOpenedNote(query);
    partyNote = cat(partyNote, dropNote);
    const quietNote = cat(seenNote, dropNote);
    const mkt = String((query && query.gl) || 'us').toUpperCase();
    const posOther = res.pointOfSale && /^[A-Z]{2}$/.test(String(res.pointOfSale)) && mkt !== 'US' && String(res.pointOfSale) !== mkt
      ? String(res.pointOfSale) : null;
    if (posOther) {
      const posNote = html`<span class="ub-note ub-warn ub-pos">${H('notePos', countryPhrase(posOther), CUR)}</span>`;
      partyNote = cat(partyNote, posNote); warnNote = cat(warnNote, posNote);
    }
    const pageCur = pageCurrency(true);
    if (pageCur && pageCur !== CUR && !CUR_OK.test(pageCur) && /^[A-Z]{3}$/.test(CUR)) {
      const curNote = html`<span class="ub-note ub-warn ub-cur">${H('noteCur', pageCur, CUR)}</span>`;
      partyNote = cat(partyNote, curNote); warnNote = cat(warnNote, curNote);
    }
    const src = txt(cheapest && cheapest.source);
    const link = cheapest && cheapest.link ? cheapest.link : null;
    const baseAllIn = res.consensusAllIn != null ? res.consensusAllIn : null;
    const cheapAllIn = cheapest && cheapest.allIn != null ? cheapest.allIn : null;
    const cheapPre = cheapest && cheapest.nightly != null ? cheapest.nightly : null;
    const distinctN = res.sources && res.sources.length
      ? new Set(res.sources.map((s) => String((s && s.source) || '').trim().toLowerCase()).filter(Boolean)).size : 0;
    const checkedN = (Number.isFinite(res.sourceCount) && res.sourceCount > 0) ? res.sourceCount : (distinctN || null);
    const receipt = checkedN ? P('receipt', checkedN) : '';
    const feesUnv = !!res.feesUnverified;
    const allInWord = feesUnv ? T('basisListed') : T('basisAllIn');
    const allInOf = (s) => (!feesUnv && s && s.allInEstimated ? T('basisEst') : allInWord);
    const allInReassure = feesUnv ? H('feesListed') : H('allInDef');
    const ownPreLine = (l) => {
      const nN = stayNights(query);
      if (!l || l.allInEstimated || l.beforeTax == null || l.allIn == null || !(l.beforeTax < l.allIn) || feesUnv || posOther || !(nN > 0)) return '';
      return html`<div class="ub-allin ub-own ub-own-par">${H('preOwn', String(l.source), money(l.beforeTax * nN), P('nNights', nN))}</div>`;
    };
    const usdNote = H('allFiguresIn', CUR);
    const meta = (...parts) => html`<p class="ub-reassure ub-meta">${joinMk([...parts, H('affil')].filter(Boolean), ' ')}</p>`;
    const feesWarn = feesUnv ? html`<span class="ub-note ub-warn ub-fees">${H('feesListed')}</span>` : '';
    const pf = pageFee();
    const pfKind = pf ? T(pf.kind === 'resort' ? 'feeResort' : pf.kind === 'destination' ? 'feeDestination' : 'feeProperty') : '';
    const pfStayN = stayNights(query);
    const pfNight = pf && pf.where === 'price' ? (pf.per === 'night' ? pf.amount : pfStayN > 0 ? pf.amount / pfStayN : null) : null;
    const pfFee = pf && pf.where === 'price' ? (pf.per === 'night' ? night(money(pf.amount)) : money(pf.amount)) : '';
    const pfIn = (site, M, tx) => (pfFee ? M(pf.per === 'night' ? 'feeIn' : 'feeInStay', tx(site), tx(pfFee), tx(pfKind)) : '');
    const pfInRow = (site) => (pfFee ? html`<span class="ub-terms ub-fee-row">${pfIn(site, H, txt)}</span>` : '');
    const pfInNote = (site) => (pfFee ? html`<span class="ub-note ub-fee-in">${pfIn(site, H, txt)}</span>` : '');
    const pfFlips = (l, mine, other) => {
      if (pfNight == null || mine == null || other == null || !(mine > other)) return false;
      const rate = l && l.allIn != null && l.beforeTax != null && l.beforeTax > 0 && l.allIn > l.beforeTax && mine === l.allIn ? l.allIn / l.beforeTax : 1;
      return mine - other <= pfNight * rate + 0.5;
    };
    const pfOther = (site, flips, M, tx) => (pfFee && site ? M(flips ? 'feeOtherFlip' : 'feeOther', tx(site)) : '');
    const pfOtherNote = (site, flips) => (pfFee && site ? html`<span class="ub-note ub-warn ub-fee-other">${pfOther(site, flips, H, txt)}</span>` : '');
    const pfFine = (M, tx) => (pf && pf.where === 'fine' ? M('feeFine', M('quoteRoom', tx(pf.quote))) : '');
    const pfFineNote = pf && pf.where === 'fine' ? html`<span class="ub-note ub-warn ub-fee-fine">${pfFine(H, txt)}</span>` : '';
    const pfFineSay = pfFineNote ? ` ${pfFine(T, String)}` : '';
    const lowestAllIn = lowest && lowest.allIn != null ? lowest.allIn : null;
    const hostIsLowest = !!(hostListing && lowestAllIn != null && hostListing.allIn <= lowestAllIn);
    const baseLabel = baseListing ? txt(baseListing.source) : H('goingRate');
    const baseVal = baseListing ? baseListing.allIn : baseAllIn;
    const cheapName = String((cheapest && cheapest.source) || '');
    const baseName = baseListing ? String(baseListing.source) : T('goingRate');
    const rowText = (tilde, m, basis) => T('rowPrice', tilde ? approx(night(m)) : night(m), basis);
    const rowHTML = (tilde, m, basis) => H('rowPrice', tilde ? approx(night(m)) : night(m), html`<span class="ub-basis">${basis}</span>`);
    let rows, rowsSay, preLine, saveAmt = null;
    let pfFlip = false;
    const rowsAllIn = baseVal != null && cheapAllIn != null;
    if (rowsAllIn) {
      pfFlip = !!(baseListing && cheapest && !isPageSite(cheapest.source, pageKey) && pfFlips(baseListing, baseVal, cheapAllIn));
      const save = baseVal > cheapAllIn && !pfFlip ? moneyTagged(baseVal - cheapAllIn) : null;
      saveAmt = save;
      const baseWord = allInOf(baseListing), cheapWord = allInOf(cheapest);
      const baseRoom = pageProof && pageProof.pricier ? String(pageProof.here.room || '').replace(/\s+/g, ' ').trim() : '';
      const baseRoomLine = baseRoom ? html`<span class="ub-terms ub-base-room">${T('termsRoom', baseRoom.length > 70 ? `${baseRoom.slice(0, 67)}...` : baseRoom)}</span>` : '';
      const baseRow = rowText(true, moneyTagged(baseVal), baseWord), cheapRow = rowText(cheapest && cheapest.allInEstimated, money(cheapAllIn), cheapWord);
      rows = html`
        <div class="ub-rate"><span class="ub-prov">${baseLabel}</span><span>${rowHTML(true, moneyTagged(baseVal), baseWord)}</span></div>${baseRoomLine}${baseListing ? pfInRow(baseListing.source) : ''}
        <div class="ub-rate"><span class="ub-prov">${src}</span><span><span class="ub-price">${rowHTML(cheapest && cheapest.allInEstimated, money(cheapAllIn), cheapWord)}</span></span></div>${termsOf(cheapest)}`;
      rowsSay = `${T('shareRow', baseName, baseRow)}${baseListing && pfFee ? ` ${pfIn(baseListing.source, T, String)}` : ''} ${T('shareRow', cheapName, cheapRow)}`;
      const nN = stayNights(query);
      preLine = cheapest && cheapest.allInEstimated && cheapPre != null && !feesUnv
        ? html`<div class="ub-allin">${H('preEst', src, night(money(cheapPre)), approx(money(cheapAllIn)))}</div>`
        : cheapPre != null && cheapPre !== cheapAllIn
        ? (posOther ? html`<div class="ub-allin">${H('prePos', src, night(money(cheapPre)))}</div>`
          : html`<div class="ub-allin">${nN > 1 ? H('preStay', src, night(money(cheapPre)), money(cheapPre * nN), P('nNights', nN)) : H('preNight', src, night(money(cheapPre)))}</div>`) : '';
      const hostPre = !(pageProof && pageProof.pricier) && baseListing && !baseListing.allInEstimated && baseListing.beforeTax != null && baseListing.beforeTax < baseListing.allIn ? baseListing.beforeTax : null;
      if (hostPre != null && !feesUnv && !posOther && nN > 0) {
        preLine = cat(preLine, html`<div class="ub-allin ub-own">${H('preOwn', pageName, money(hostPre * nN), P('nNights', nN))}</div>`);
      }
    } else {
      const save = cheapPre != null && consensus && cheapPre < consensus ? moneyTagged(consensus - cheapPre) : null;
      saveAmt = save;
      const baseRow = rowText(true, moneyTagged(consensus), T('basisPre')), cheapRow = rowText(false, cheapPre != null ? money(cheapPre) : T('na'), T('basisPre'));
      rows = html`
        <div class="ub-rate"><span class="ub-prov">${H('goingRate')}</span><span>${rowHTML(true, moneyTagged(consensus), T('basisPre'))}</span></div>
        <div class="ub-rate"><span class="ub-prov">${src}</span><span><span class="ub-price">${rowHTML(false, cheapPre != null ? money(cheapPre) : T('na'), T('basisPre'))}</span></span></div>${termsOf(cheapest)}`;
      rowsSay = `${T('shareRow', T('goingRate'), baseRow)} ${T('shareRow', cheapName, cheapRow)} ${T('allInUnavailable')}`;
      preLine = html`<div class="ub-allin">${H('allInUnavailableLine')}</div>`;
    }
    const allInDef = rowsAllIn && !feesUnv ? allInReassure : '';
    const saysAllIn = (...words) => !feesUnv && words.some((w) => w === T('basisAllIn'));
    const secondaryOpen = (label) => (link
      ? html`<a class="ub-cta ub-secondary" target="_blank" rel="noopener" href="${txt(goHref(link, cheapest.source))}">${label}</a>` : '');
    const rm = res.roomMatch || null;
    const roomTxt = (s) => { const x = String(s || '').trim(); return x.length > 70 ? `${x.slice(0, 67)}...` : x; };
    const cheapRoomHere = rm && rm.cheapRoom && res.cheapestRoom && cheapest && res.cheapestRoom.source === cheapest.source ? roomTxt(rm.cheapRoom) : '';
    const matchedChip = rm && rm.matched && cheapRoomHere ? html`\u2713 ${H('roomNameMatches', cheapRoomHere)}` : html`\u2713 ${H('namedRoomMatched')}`;
    const roomLine = !(rm && rm.matched) && cheapRoomHere
      ? html`<span class="ub-note ub-room">${H('roomLinePrice', src, html`<strong>${cheapRoomHere}</strong>`)}${rm.goingRoom ? html` ${H('roomLineGoing', roomTxt(rm.goingRoom))}` : ''}</span>` : '';
    const matchedSay = T('sentence', rm && rm.matched && cheapRoomHere ? T('roomNameMatches', cheapRoomHere) : T('namedRoomMatched'));
    const roomSay = roomLine ? ` ${T('roomLinePrice', cheapest.source, cheapRoomHere)}${rm.goingRoom ? ` ${T('roomLineGoing', roomTxt(rm.goingRoom))}` : ''}` : '';
    const roomShort = (s) => { const x = String(s || '').trim(); return x.length > 48 ? `${x.slice(0, 45)}...` : x; };
    const isHost = (s) => { const key = pageSiteKey(); return !!(key && s && isPageSite(s, key)); };
    const onSite = (s) => (isHost(s) ? H('here') : H('onSite', s));
    const evidenceIn = (M, tx, on, share = false) => {
      const q = (s) => M('quoteRoom', tx(roomShort(s)));
      const site = tx(cheapest.source);
      if (verdict === 'REAL_LOWER_MATCHED' && proof && roomScope === 'here') return M('evSame', q(proof.room), on(proof.source), q(sameHere.room), on(sameHere.source));
      if (verdict === 'REAL_LOWER_MATCHED' && proof) {
        const match = M('evSame', q(proof.room), on(proof.source), q(proof.goingRoom), on(proof.goingSource));
        if (roomScope === 'page') return cat(match, ' ', M('evNotMatchedPage', tx(pageName)));
        if (share) return pageName ? cat(match, ' ', M('evNotCompared', tx(pageName))) : match;
        return cat(match, ' ', pageName ? M('evSiteRoomNotCompared', tx(pageName)) : M('evPageRoomNotCompared'));
      }
      if (verdict !== 'UNVERIFIED_LOWER') return '';
      const named = !!(rm.cheapRoom && res.cheapestRoom && res.cheapestRoom.source === cheapest.source);
      if (!named) return M('evNoRoom', site);
      if (rm.relation === 'nogoing' || !rm.goingRoom) return M('evNoGoing', site, q(rm.cheapRoom));
      return cat(M('evGoing', site, q(rm.cheapRoom), q(rm.goingRoom)), ' ', M(rm.relation === 'different' ? 'relDifferent' : rm.relation === 'similar' ? 'relSimilar' : 'relUnclear'));
    };
    const hasEvidence = !!(rm && rm.relation !== undefined && cheapest);
    const evidence = hasEvidence ? evidenceIn(H, txt, onSite) : '';
    const evidenceSay = hasEvidence ? evidenceIn(T, String, (s) => T('onSite', s), true) : '';
    const lowestIn = (M, tx) => {
      const p = night(money(lowest.allIn != null ? lowest.allIn : lowest.nightly));
      const room = lowest.rooms && lowest.rooms.length ? M('roomNotConfirmedQ', M('quoteRoom', tx(roomShort(lowest.rooms[0])))) : M('noRoomNamed');
      return M('lowestLine', tx(lowest.allInEstimated ? approx(p) : p), tx(allInOf(lowest)), tx(lowest.source), room);
    };
    const lowestLine = proof && !proofIsLowest && lowest
      ? html`<span class="ub-note ub-lowest">${lowestIn(H, txt)}</span>${termsOf(lowest)}` : '';
    const lowestSay = lowestLine ? lowestIn(T, String) : '';
    const primaryOpen = (label) => (link
      ? html`<a class="ub-cta" target="_blank" rel="noopener" href="${txt(goHref(link, cheapest.source))}">${label}&nbsp;${fwd()}</a>` : '');
    const lowerVerdict = verdict === 'REAL_LOWER_MATCHED' || verdict === 'UNVERIFIED_LOWER';
    const cheapFlex = lowerVerdict && cheapest && cheapest.freeCancellation
      ? html`<span class="ub-note ub-flex">\u2713 ${H('flexNote', src)}</span>` : '';
    const cheapFlexSay = cheapFlex ? ` ${T('flexSay', cheapName)}` : '';
    const ha = lowerVerdict ? null : hostAbove(res);
    const poOf = !lowerVerdict && !ha ? parityOpenOf(res) : null;
    const poTail = poOf ? parityTail(res, posOther) : null;
    const parityGo = poOf && poTail && (poTail.here || posOther) ? poOf : null;
    const flexHTML = cheapFlex;
    const memberIn = (deal, shown, allInBasis) => {
      const mp = (s) => (s && s.memberPrice ? (allInBasis ? s.memberPrice.allIn : s.memberPrice.nightly) : null);
      const pp = (s) => (s ? (allInBasis ? s.allIn : s.nightly) : null);
      if (mp(deal) != null && pp(deal) != null) return { s: deal, m: mp(deal), p: pp(deal), own: true };
      const low = [...(res.sources || []), ...(res.more || [])]
        .filter((s) => s && s.source && !s.country && mp(s) != null && pp(s) != null && shown != null && mp(s) < shown)
        .sort((x, y) => mp(x) - mp(y))[0];
      return low ? { s: low, m: mp(low), p: pp(low), own: false } : null;
    };
    const memberText = (mi, allInBasis, M, tx) => {
      if (!mi) return '';
      const w = allInBasis || (mi.s.allIn != null && mi.s.nightly === mi.s.allIn) ? allInWord : T('basisPre');
      return M(mi.own ? 'memberOwn' : 'memberOther', tx(mi.s.source), tx(night(money(mi.m))), tx(w), tx(money(mi.p)));
    };
    const memberHTML = (mi, allInBasis) => (mi ? html`<span class="ub-note ub-member">${memberText(mi, allInBasis, H, txt)}</span>` : '');
    const memberSay = (mi, allInBasis) => memberText(mi, allInBasis, T, String);
    const dealMember = memberIn(cheapest, rowsAllIn ? cheapAllIn : cheapPre, rowsAllIn);
    const dealMemberNote = memberHTML(dealMember, rowsAllIn);
    const dealMemberSay = dealMember ? ` ${memberSay(dealMember, rowsAllIn)}` : '';
    const hotelOwn = (allInBasis, ...shown) => {
      const o = res.own;
      if (o === undefined || posOther || !pageSiteKey()) return '';
      if (o === null) return html`<span class="ub-note ub-hs ub-hs-none">${H('ownNone')}</span>`;
      const name = String((o && o.source) || ''), v = o && (allInBasis ? o.allIn : o.nightly);
      if (!name || isPageSite(name, pageSiteKey())) return '';
      if (shown.some((s) => String(s || '') === name)) return html`<span class="ub-note ub-hs ub-hs-is">${H('ownIs', name)}</span>`;
      if (v == null) return '';
      return html`<div class="ub-rate ub-hs ub-hs-row"><span class="ub-prov">${H('ownRow')}</span><span>${rowHTML(allInBasis && o.allInEstimated && !feesUnv, money(v), allInBasis ? allInOf(o) : T('basisPre'))}</span></div>`;
    };
    const bookedOpts = { paid: baseListing && !feesUnv ? baseListing.allIn : null, currency: CUR, gl: query && query.gl };
    const extras = cardExtras();
    const watchInline = (withTip, secondary = false) => watchControlHTML({
      inline: true, query, returning, secondary, ...bookedOpts,
      lead: T(returning ? 'watchBack' : 'watchLead'),
      rule: T('watchRule') + (withTip ? ` ${T('bookingTip')}` : ''),
      hero: `\ud83d\udd14 ${T('watchIfDrops')}`, go: T('watchIfDrops'),
    });
    const inlineWatch = (withTip, secondary = false) => (!extras ? '' : watchInline(withTip, secondary));
    const quietWatch = () => (!extras ? '' : returning ? watchInline(false, true) : html`
        <div class="ub-watch-section">
          <p class="ub-watch-lead">${H('notReady')}</p>
          ${watchControlHTML({ hero: `\ud83d\udd14 ${T('watchIfPriceDrops')}`, query, secondary: true, ...bookedOpts })}
        </div>`);
    let cardType = 'none';
    let cheaperShown = false, bestShown = false, usefulAnswer = false;
    let shareSays = '', shareReceipt = true, shareFees = feesUnv;
    let shareAllIn = !!allInDef;
    const namedHere = !!(rm && rm.cheapRoom && res.cheapestRoom && cheapest && res.cheapestRoom.source === cheapest.source);
    const roomState = H(namedHere && rm.relation === 'different' ? 'stDifferentRoom' : 'stRoomNotConfirmed');
    const lowerHead = (site, state) => (saveAmt ? H('headLower', approx(night(saveAmt)), site, state) : H('headLowerNoAmt', site, state));
    const lowerOther = cheapest && cheapest.source && !isPageSite(cheapest.source, pageKey) ? String(cheapest.source) : '';
    const pfLowerNotes = cat(hostListing ? '' : pfInNote(pageName), pfOtherNote(lowerOther, pfFlip), pfFineNote);
    const pfLowerSay = `${!hostListing && pfFee ? ` ${pfIn(pageName, T, String)}` : ''}${pfFee && lowerOther ? ` ${pfOther(lowerOther, pfFlip, T, String)}` : ''}${pfFineSay}`;
    const nStay = stayNights(query);
    const stayOf = (l) => {
      const sum = l.allIn * nStay, t = !l.allInEstimated && res.stays ? Number(res.stays[`${l.source}|${l.allIn}`]) : NaN;
      const exact = Number.isFinite(t) && Math.abs(t - sum) <= Math.max(2, nStay);
      return { v: exact ? t : sum, about: !!l.allInEstimated || !(exact || nStay === 1) };
    };
    const listDef = allInDef ? H('listAllInDef') : '';
    const ownName = res.own && !posOther && pageKey ? String(res.own.source || '') : '';
    const listDoubt = (x) => html`<span class="ub-doubt">${x}</span>`;
    const roomOnly = (s) => { const i = /[\u3041-\u30ff]/.test(s) ? s.search(/\s-\s/) : -1; return i > 0 ? `${s.slice(0, i).trim()}${/\u8fd4\u91d1\u4e0d\u53ef/.test(s.slice(i)) ? '\uff08\u8fd4\u91d1\u4e0d\u53ef\uff09' : ''}` : s; };
    const listWords = (l, o = {}) => {
      const free = l.freeCancellation === true, name = o.name != null ? o.name : l.rooms && l.rooms.length ? l.rooms[0] : '';
      const room = roomShort(roomOnly(String(name || '').replace(/\s+/g, ' ')));
      const about = o.proven ? [`\u2713 ${T('roomNameMatches', room)}`] : room ? [T('termsRoom', room), o.state || listDoubt(T('listRoomOther'))] : [listDoubt(T(free ? 'listAnyRoom' : 'listAnyRoomNonref'))];
      const parts = [o.tag || '', ...about, free ? html`<span class="ub-whole">${T('termsFree')}</span>` : room ? listDoubt(T('listNonref')) : '', l.allInEstimated && !feesUnv ? T('basisEst') : ''];
      return html`${joinMk(parts.filter(Boolean), ' \u00b7 ')}`;
    };
    const listPick = (l, row, name, words, third) => {
      const v = stayOf(l), cls = `ub-pick${row === 'lead' ? '' : ' ub-pick2'}${third ? ' ub-pick3' : ''}`;
      const [on, after = ''] = row === 'lead' && l.link && l.source !== ownName ? T('openOn', '\u0001').split('\u0001') : [''];
      const said = on || after ? html`${on ? html`<span class="ub-verb">${on}</span>` : ''}${cardRtl() ? cardIso(name) : name}${after ? html`<span class="ub-verb">${after}</span>` : ''}` : name;
      const inner = html`<span class="ub-pick-site">${said}</span><span class="ub-pick-sum">${v.about ? approx(money(v.v)) : money(v.v)}</span><span class="ub-pick-go">${l.link ? fwd() : ''}</span><span class="ub-pick-room">${words}</span>`;
      return l.link ? html`<a class="ub-cta ${cls}" data-ub-row="${row}" target="_blank" rel="noopener" href="${txt(goHref(l.link, l.source))}">${inner}</a>`
        : html`<div class="${cls} ub-pick-flat">${inner}</div>`;
    };
    const listSecond = (lead, baseV) => {
      if (proof && !proofIsLowest && lowest && lowest.allIn != null && lowest.allIn < lead.allIn) return { l: lowest, row: 'low' };
      const known = new Set((Array.isArray(res.known) ? res.known : []).map(String));
      const is = (l) => known.has(String(l.source)) || (!!ownName && l.source === ownName);
      if (is(lead)) return null;
      const low = [...(res.sources || []), ...(res.more || [])]
        .filter((l) => l && l.source && l.link && !l.country && l.allIn != null && l.source !== lead.source && is(l) && !(pageKey && isPageSite(l.source, pageKey)))
        .map((l) => ({ l, v: stayOf(l).v })).filter((x) => baseV - x.v >= Math.max(1, baseV * 0.01))
        .sort((x, y) => x.v - y.v || (y.l.source === ownName ? 1 : 0) - (x.l.source === ownName ? 1 : 0))[0];
      return low ? { l: low.l, row: low.l.source === ownName ? 'own' : 'known' } : null;
    };
    const listCard = (o) => {
      const { lead, base } = o;
      if (!cardList() || !(nStay > 0) || !lead || !lead.source || lead.allIn == null || o.baseV == null) return null;
      const bs = stayOf({ source: base ? base.source : '', allIn: o.baseV, allInEstimated: !!(base && base.allInEstimated) });
      const ls = stayOf(lead), gap = bs.v - ls.v, two = listSecond(lead, bs.v);
      const baseAbout = !base || bs.about, tilde = (yes, m) => (yes ? approx(m) : m);
      const amount = !o.flip && gap > 0 ? tilde(baseAbout || ls.about, moneyTagged(gap)) : '';
      const site = String(lead.source);
      const party = Number.isInteger(termsParty) && termsParty >= 1 ? (termsParty === 1 ? T('termsAdult') : T('termsAdults', termsParty)) : '';
      const row = (cls, name, v) => html`<div class="ub-rate ub-list ${cls}"><span class="ub-prov">${name}</span><span class="ub-list-sum">${v}</span></div>`;
      const ownL = ownName && !isPageSite(ownName, pageKey) && res.own.allIn != null && ownName !== site && !(base && base.source === ownName) && !(two && two.l.source === ownName) ? stayOf(res.own) : null;
      const ownRow = ownL ? [...(res.sources || []), ...(res.more || [])].find((l) => l && l.source === ownName && l.link && !l.country && l.allIn === res.own.allIn) || null : null;
      const ownNote = res.own === null && !posOther && pageKey ? html`<span class="ub-note ub-hs ub-hs-none">${H('ownNone')}</span>` : '';
      const baseRoom = base && pageProof && pageProof.pricier ? String(pageProof.here.room || '').replace(/\s+/g, ' ').trim() : '';
      const baseNote = baseRoom ? T('termsRoom', roomShort(baseRoom)) : base ? [T('listBaseLow'), base.freeCancellation === true ? T('termsFree') : ''].filter(Boolean).join(' \u00b7 ') : '';
      const pre = base && !baseRoom && !base.allInEstimated && base.beforeTax != null && base.beforeTax < base.allIn && !feesUnv && !posOther
        ? H('preOwn', String(base.source), money(base.beforeTax * nStay), P('nNights', nStay)) : '';
      const est = lead.allInEstimated && lead.nightly != null && !feesUnv ? H('preEst', site, money(lead.nightly * nStay), approx(money(ls.v))) : '';
      return html`
        <p class="ub-headline" data-ub-line="${amount ? T('headLower', amount, site, o.state) : T('headLowerNoAmt', site, o.state)}">${amount ? H('headLowerStay', amount, site) : H('headLowerStayNoAmt', site)}</p>
        <p class="ub-stay${o.flip ? ' ub-stay-flip' : ''}">${[P('nNights', nStay), party, feesUnv ? allInWord : T('listAllIn')].filter(Boolean).join(' \u00b7 ')}</p>
        ${o.warn}${row('ub-list-base', o.baseName, tilde(baseAbout, amount ? money(bs.v) : moneyTagged(bs.v)))}${baseNote ? html`<span class="ub-terms ub-base-note">${baseNote}</span>` : ''}${base ? pfInRow(base.source) : ''}${ownL && !ownRow ? row('ub-hs ub-hs-row', H('ownRow'), tilde(ownL.about, money(ownL.v))) : ''}
        ${listPick(lead, 'lead', ownName && site === ownName ? T('ownRow') : site, listWords(lead, o.room))}${two ? listPick(two.l, two.row, two.row === 'own' ? T('ownRow') : String(two.l.source),
          listWords(two.l, { tag: two.row === 'low' ? T('listLowest') : '' })) : ''}${ownRow ? listPick(ownRow, 'own', T('ownRow'), listWords(ownRow), !!two) : ''}
        ${ownNote}${quietNote}${o.member}
        ${trustLineHTML(res, lead) || (two ? trustLineHTML(res, two.l) : '')}
        ${quietWatch()}
        ${meta(pre, est, ...o.say, usdNote, receipt)}`;
    };
    if (lowerVerdict && hostIsLowest) {
      bestShown = true;
      const hostMember = memberIn(hostListing, hostListing.allIn, true);
      const hostMemberNote = memberHTML(hostMember, true);
      const hostDef = saysAllIn(allInOf(hostListing)) ? allInReassure : '';
      setMarkup(body, html`
        <p class="ub-win"><span class="ub-tick">\u2713</span> <span>${H('hostLowest', hostListing.source, night(moneyTagged(hostListing.allIn)), allInOf(hostListing))}</span></p>${ownPreLine(hostListing)}${hotelOwn(true, hostListing.source)}
        ${pfInNote(hostListing.source)}${pfFineNote}${partyNote}${hostMemberNote}${flexHTML}
        ${inlineWatch(true)}
        ${meta(hostDef, usdNote, receipt)}`);
      shareSays = `${T('hostLowestSay', hostListing.source, night(moneyTagged(hostListing.allIn)), allInOf(hostListing))}${pfFee ? ` ${pfIn(hostListing.source, T, String)}` : ''}${pfFineSay}${hostMember ? ` ${memberSay(hostMember, true)}` : ''}`;
      shareFees = false;
      shareAllIn = !!hostDef;
    } else if (verdict === 'REAL_LOWER_MATCHED') {
      cheaperShown = true;
      const scopedRoom = roomScope === 'page' ? H('stRoomNotConfirmed') : roomScope === 'elsewhere' ? H('stSameRoomNameAs', proof.goingSource) : H('stSameRoomName');
      const roomChecked = roomScope !== 'page' && roomScope !== 'elsewhere';
      usefulAnswer = roomChecked;
      cardType = roomScope === 'page' ? 'unconf' : 'same';
      const sameState = roomScope === 'page' ? T('listStateMay') : roomScope === 'elsewhere' ? T('stSameRoomNameAs', proof.goingSource) : T('stSameRoomName');
      const sameList = evidence && proof && rowsAllIn ? listCard({ lead: cheapest, base: baseListing, baseV: baseVal, baseName: baseLabel, state: sameState, flip: pfFlip,
        room: { name: proof.room, proven: roomChecked, state: roomScope === 'elsewhere' ? sameState : '' },
        warn: cat(feesWarn, pfLowerNotes, warnNote), member: dealMemberNote, say: [evidence, listDef, H('youBook')] }) : null;
      setMarkup(body, sameList || html`
        <p class="ub-headline">${lowerHead(src, scopedRoom)}</p>
        ${rows}${hotelOwn(rowsAllIn, cheapName, baseName)}${preLine}${feesWarn}${pfLowerNotes}${partyNote}${dealMemberNote}
        ${evidence ? html`<span class="ub-chip ${roomChecked ? 'ub-matched' : 'ub-unconfirmed'} ub-evidence">${roomChecked ? '\u2713 ' : ''}${evidence}</span>${lowestLine}` : html`<span class="ub-chip ub-matched">${matchedChip}</span>`}
        ${trustLineHTML(res, cheapest)}
        ${primaryOpen(H(roomChecked ? 'openGrab' : 'openCheckRoom', src))}
        ${flexHTML}
        ${quietWatch()}
        ${meta(allInDef, H('youBook'), usdNote, receipt)}`);
      shareSays = `${rowsSay}${pfLowerSay} ${evidence ? `${evidenceSay}${lowestSay ? ` ${lowestSay}` : ''}` : matchedSay}${cheapFlexSay}${dealMemberSay}`;
    } else if (verdict === 'UNVERIFIED_LOWER') {
      cheaperShown = true;
      cardType = 'unconf';
      const lowDiff = namedHere && rm.relation === 'different', lowState = T(lowDiff ? 'stDifferentRoom' : 'listStateMay');
      const lowNamed = namedHere ? roomShort(rm.cheapRoom) : '';
      const lowList = evidence && rowsAllIn ? listCard({ lead: cheapest, base: baseListing, baseV: baseVal, baseName: baseLabel, state: lowState, flip: pfFlip,
        room: lowNamed ? { name: rm.cheapRoom, state: lowDiff ? listDoubt(lowState) : '' } : {},
        warn: cat(feesWarn, pfLowerNotes, warnNote), member: dealMemberNote, say: [lowNamed ? evidence : '', listDef, H('checkRoomCancel')] }) : null;
      setMarkup(body, lowList || html`
        <p class="ub-headline">${lowerHead(src, roomState)}</p>
        ${rows}${hotelOwn(rowsAllIn, cheapName, baseName)}${preLine}${feesWarn}${pfLowerNotes}${partyNote}${dealMemberNote}
        ${evidence ? html`<span class="ub-chip ub-unconfirmed ub-evidence">${evidence}</span>` : html`<span class="ub-chip ub-unconfirmed">${H('diffRoomPossible')}</span>${roomLine}`}
        ${trustLineHTML(res, cheapest)}
        ${primaryOpen(H('openCheckRoom', src))}
        ${flexHTML}
        ${quietWatch()}
        ${meta(allInDef, H('checkRoomCancel'), usdNote, receipt)}`);
      shareSays = `${rowsSay}${pfLowerSay} ${evidence ? evidenceSay : `${T('sentence', T('diffRoomPossible'))}${roomSay}`}${cheapFlexSay}${dealMemberSay}`;
    } else {
      const hasRooms = (s) => !!(s && s.rooms && s.rooms.length);
      const roomed = res.cheapestRoom || (hasRooms(cheapest) ? cheapest : null) || (res.sources || []).find(hasRooms) || null;
      const floorSrc = roomed || cheapest || null;
      const floor = floorSrc && floorSrc.nightly != null ? floorSrc.nightly : consensus;
      const floorAllIn = floorSrc && floorSrc.allIn != null ? floorSrc.allIn : (res.consensusAllIn != null ? res.consensusAllIn : null);
      const winTail = parityTail(res, posOther);
      const winLine = html`${H(roomed ? 'parityRoomed' : 'parityNoRooms', night(moneyTagged(floor)))}${winTail ? html` ${winTail.text}` : ''}`;
      const floorEst = !!(floorSrc && floorSrc.allInEstimated && !feesUnv);
      const allInWin = floorAllIn != null && floorAllIn !== floor
        ? html`<div class="ub-allin">${floorEst ? H('floorEst', money(floor), night(money(floorAllIn)))
          : html`${H('floorPre', money(floor))} ${H(feesUnv ? 'floorListed' : 'floorAllIn', night(money(floorAllIn)))}`}</div>` : '';
      if (ha) {
        const haAll = ha.listing.allIn != null;
        const haMineL = [...(res.sources || []), ...(res.more || [])].find((s) => s && s.source === ha.mine && (s.allIn != null ? s.allIn : s.nightly) === ha.minePrice) || null;
        const haMineWord = allInOf(haMineL), haWord = allInOf(ha.listing);
        const haDef = saysAllIn(haMineWord, haWord) ? allInReassure : '';
        const haMember = memberIn(ha.listing, ha.price, haAll);
        const haMemberNote = memberHTML(haMember, haAll);
        const haRoom = ha.room ? H('theirRoom', html`<strong>${roomTxt(ha.room)}</strong>`) : H('theirNoRoom');
        const haMineRow = rowText(true, moneyTagged(ha.minePrice), haMineWord), haRow = rowText(ha.listing.allInEstimated, money(ha.price), haWord);
        const haPct = String(ha.pct);
        const haFlip = pfFlips(haMineL, ha.minePrice, ha.price);
        const haHead = haFlip ? H('headLowerNoAmt', ha.source, H('stRoomNotConfirmed'))
          : H('headLower', approx(night(moneyTagged(ha.minePrice - ha.price))), ha.source, H('stRoomNotConfirmed'));
        const haList = haAll && haMineL && haMineL.allIn != null ? listCard({ lead: ha.listing, base: haMineL, baseV: ha.minePrice, baseName: txt(ha.mine), state: T('listStateMay'), flip: haFlip,
          room: { name: ha.room || '' },
          warn: cat(feesWarn, pfOtherNote(ha.source, haFlip), pfFineNote, warnNote), member: haMemberNote, say: [haDef ? H('listAllInDef') : '', H('checkRoomCancel')] }) : null;
        setMarkup(body, haList || html`
        <p class="ub-headline">${haHead}</p>
        <div class="ub-rate"><span class="ub-prov">${txt(ha.mine)}</span><span>${rowHTML(true, moneyTagged(ha.minePrice), haMineWord)}</span></div>${pfInRow(ha.mine)}
        <div class="ub-rate"><span class="ub-prov">${txt(ha.source)}</span><span><span class="ub-price">${rowHTML(ha.listing.allInEstimated, money(ha.price), haWord)}</span></span></div>${termsOf(ha.listing)}${hotelOwn(haAll, ha.source, ha.mine)}
        <span class="ub-note ub-host">${H('hostAboveNote', ha.source, haPct, ha.mine)} ${haRoom}${ha.fc ? html` ${H('fcListed')}` : ''}</span>
        ${feesWarn}${pfOtherNote(ha.source, haFlip)}${pfFineNote}${partyNote}${haMemberNote}
        ${trustLineHTML(res, ha.listing)}
        ${ha.link ? html`<a class="ub-cta" target="_blank" rel="noopener" href="${txt(goHref(ha.link, ha.source))}">${H('openOn', ha.source)}&nbsp;${fwd()}</a>` : ''}
        ${quietWatch()}
        ${meta(haDef, usdNote, receipt)}`);
        shareAllIn = !!haDef;
        if (!replay) tele('host_above');
        cheaperShown = true;
        cardType = 'unconf';
        shareSays = `${T('shareRow', ha.mine, haMineRow)}${pfFee ? ` ${pfIn(ha.mine, T, String)}` : ''} ${T('shareRow', ha.source, haRow)} ` +
          `${T('hostAboveSay', ha.source, haPct, ha.mine)} ` +
          `${ha.room ? T('theirRoom', roomTxt(ha.room)) : T('theirNoRoom')}${ha.fc ? ` ${T('fcListed')}` : ''}` +
          `${pfFee ? ` ${pfOther(ha.source, haFlip, T, String)}` : ''}${pfFineSay}` +
          (haMember ? ` ${memberSay(haMember, haAll)}` : '');
      } else {
        bestShown = !!(winTail && winTail.here);
        let cardHTML;
        if (parityGo) {
          cardType = 'parity';
          const pg = parityGo.listing, mine = parityGo.mine;
          const basisOf = (s) => (parityGo.allIn ? allInOf(s) : T('basisPre'));
          const est = (s) => !!(parityGo.allIn && s.allInEstimated);
          const fig = (s, p, m = money) => (est(s) ? approx(night(m(p))) : night(m(p)));
          const pgWord = basisOf(pg), mineWord = basisOf(mine);
          const pgFlip = pfFlips(mine, parityGo.minePrice, parityGo.price);
          const sameBasis = pgWord === mineWord && est(pg) === est(mine);
          const lowP = fig(pg, parityGo.price, moneyTagged);
          const mineP = sameBasis ? (est(mine) ? approx(money(parityGo.minePrice)) : money(parityGo.minePrice)) : fig(mine, parityGo.minePrice);
          const lowIn = (M, tx, nb) => {
            const word = (w) => (/\s/.test(w) ? tx(w) : nb(tx(w)));
            return M('parityLow', tx(pg.source), M('rowPrice', nb(tx(lowP)), word(pgWord)), tx(mine.source),
              sameBasis ? nb(tx(mineP)) : M('rowPrice', nb(tx(mineP)), word(mineWord)));
          };
          const keep = (x) => html`<span class="ub-nb">${x}</span>`;
          const pgMember = memberIn(pg, parityGo.price, parityGo.allIn);
          const pgDef = saysAllIn(pgWord, mineWord) ? allInReassure : '';
          cardHTML = html`
        <p class="ub-win"><span class="ub-tick">\u2713</span> <span>${winTail.text}</span></p>
        <span class="ub-note ub-parity-low">${lowIn(H, txt, keep)}</span>${termsOf(pg)}${hotelOwn(parityGo.allIn, pg.source, mine.source)}${parityGo.allIn ? ownPreLine(mine) : ''}
        ${feesWarn}${pfInNote(pageName)}${pfOtherNote(pg.source, pgFlip)}${pfFineNote}${partyNote}${memberHTML(pgMember, parityGo.allIn)}
        <a class="ub-cta ub-parity-open" target="_blank" rel="noopener" href="${txt(goHref(pg.link, pg.source))}"><span class="ub-cta-label">${H('openAt', pg.source, keep(fig(pg, parityGo.price)), pgWord)}&nbsp;${fwd()}</span></a>${flexHTML}
        ${inlineWatch(true, true)}
        ${meta(pgDef, usdNote)}`;
          shareReceipt = false;
          shareAllIn = !!pgDef;
          shareSays = lowIn(T, String, String) + `${pfFee ? ` ${pfIn(pageName, T, String)} ${pfOther(pg.source, pgFlip, T, String)}` : ''}${pfFineSay}` +
            (pgMember ? ` ${memberSay(pgMember, parityGo.allIn)}` : '');
        } else {
          const floorMember = memberIn(floorSrc, floor, false);
          const floorDef = allInWin && !floorEst && !feesUnv ? allInReassure : '';
          const parAny = [...(res.sources || []), ...(res.more || [])].some((s) => s && !s.country && (s.beforeTax != null || (s.allIn != null && s.nightly != null && s.nightly !== s.allIn)));
          const parPre = parAny && !!(floorSrc && floorSrc.nightly != null);
          const parFig = (s) => (parPre ? s.nightly : s.allIn != null ? s.allIn : s.nightly);
          const parKey = pageSiteKey();
          const parMine = (s) => !!(parKey && isPageSite(s.source, parKey));
          const parBy = new Map();
          for (const s of [...(res.sources || []), ...(res.more || [])]) {
            if (!s || !s.source || s.country || parFig(s) == null) continue;
            const k = String(s.source).trim().toLowerCase();
            const had = parBy.get(k);
            if (!had || parFig(s) < parFig(had) || (parFig(s) === parFig(had) && s.link && !had.link)) parBy.set(k, s);
          }
          const parRows = [...parBy.values()].sort((a, b) => parFig(a) - parFig(b) || parMine(b) - parMine(a) || !a.link - !b.link).slice(0, 4);
          const parEst = (s) => !parPre && !!s.allInEstimated && !feesUnv;
          const parWord = (s) => (parPre ? T('basisPre') : allInOf(s));
          const parMineLow = [...parBy.values()].find(parMine) || null;
          const parLow = parRows[0] || null;
          const parAllL = [...(res.sources || []), ...(res.more || [])].filter((s) => s && s.source && !s.country && s.allIn != null);
          const parAllOk = (c) => !parPre || (c.allIn != null
            ? parAllL.every((s) => s === c || (parMine(s) ? s.allIn > c.allIn : s.allIn >= c.allIn)) : !parAllL.length);
          const parGo = parLow && parLow.link && !parMine(parLow) && (!parMineLow || parFig(parLow) < parFig(parMineLow)) && parAllOk(parLow) ? parLow : null;
          const parNb = (x) => html`<span class="ub-nb">${x}</span>`;
          const parP = (s) => (parEst(s) ? approx(night(money(parFig(s)))) : night(money(parFig(s))));
          const parList = parRows.length > 1 || parGo
            ? parRows.map((s) => html`<div class="ub-rate ub-par-row"><span class="ub-prov">${txt(s.source)}</span><span>${rowHTML(parEst(s), money(parFig(s)), parWord(s))}</span></div>${s === parGo ? termsOf(s) : ''}`)
            : '';
          const parBtn = parGo
            ? html`<a class="ub-cta ub-par-open" target="_blank" rel="noopener" href="${txt(goHref(parGo.link, parGo.source))}"><span class="ub-cta-label">${H('openAt', parGo.source, parNb(parP(parGo)), parWord(parGo))}&nbsp;${fwd()}</span></a>`
            : '';
          if (parGo) cardType = 'parity';
          cardHTML = html`
        <p class="ub-win"><span class="ub-tick">\u2713</span> <span>${winLine}</span></p>
        ${allInWin}${parList}${hotelOwn(!parPre, ...(parList ? parRows.map((s) => s.source) : []))}${feesWarn}${pfInNote(pageName)}${pfFineNote}${partyNote}${memberHTML(floorMember, false)}${flexHTML}
        ${parBtn}
        ${inlineWatch(true, !!parGo)}
        ${meta(floorDef || (!parPre && !feesUnv && (parList || parGo) ? allInReassure : ''), usdNote)}`;
          shareReceipt = false;
          shareAllIn = !!floorDef;
          shareSays = T(roomed ? 'parityRoomed' : 'parityNoRooms', night(moneyTagged(floor))) +
            (allInWin ? ` ${T('aboutPrice', night(money(floorAllIn)), allInOf(floorSrc))}` : '') +
            `${pfFee ? ` ${pfIn(pageName, T, String)}` : ''}${pfFineSay}` + (floorMember ? ` ${memberSay(floorMember, false)}` : '');
        }
        setMarkup(body, cardHTML);
      }
    }
    tidyGaps(body);
    {
      const first = body.querySelector('.ub-headline, .ub-win');
      toolbarResult(cheaperShown ? 'lower' : bestShown ? 'best' : 'checked', first ? first.getAttribute('data-ub-line') || first.textContent : '');
    }
    const share = extras ? shareFor(query, shareSays, { feesUnv: shareFees, allIn: shareAllIn, checkedN: shareReceipt ? checkedN : null, clamped: !!(res.adultsClamped && partyN > 6),
      pricedFor: res.pricedFor != null && partyN > Number(res.pricedFor) ? Number(res.pricedFor) : null }) : null;
    if (share) {
      addMarkup(body, shareRowHTML());
      wireShare(body, share);
    }
    if (extras || dropOpt) dropToggle(body, query, replay);
    tripRow(body, trip, query);
    body.querySelectorAll('a.ub-cta').forEach((a) => a.addEventListener('click', () => tele('cta_click')));
    wireTrustLine(body);
    if (ndKey && query && queryKey(query) === ndKey) body.querySelectorAll('a.ub-cta').forEach((a) => a.addEventListener('click', () => tele('nodates_go')));
    wireWatch(el, query, { replay });
    if (!replay && body.querySelector('.ub-watch')) {
      tele('watch_offered');
      if (body.querySelector('.ub-watch-inline')) tele('watch_inline');
      if (returning) tele('watch_return');
    }
    cardMark(el, cardType, replay, cardType === 'none' ? 'lowest' : cardType);
    ndAutoTop(el);
    if (!replay && extras) reviewAsk(el, usefulAnswer || bestShown);
    if (!replay && !posOther) rateAsk(el);
    if (!replay && cheaperShown) askLower(el);
  }
  const REVIEW_TAGS = '?utm_source=extension&utm_medium=banner&utm_campaign=review_ask';
  const OPERA_LISTING = '';
  const REVIEW_STORES = {
    cws: { name: 'the Chrome Web Store', key: 'storeCws', url: 'https://chromewebstore.google.com/detail/bfkhcloifkimjimedcijpenafnkfibid/reviews/my-review' + REVIEW_TAGS },
    edge: { name: 'Edge Add-ons', key: 'storeEdge', url: 'https://microsoftedge.microsoft.com/addons/detail/hdpeoddhbhihjmmhpidnfnochdeekicd' },
    amo: { name: 'Firefox Add-ons', key: 'storeAmo', url: 'https://addons.mozilla.org/firefox/addon/underbook/' + REVIEW_TAGS },
    ios: null,
    opera: { name: 'Opera add-ons', key: 'storeOpera', url: OPERA_LISTING },
  };
  const REVIEW_MAX_ASKS = 1;
  const REVIEW_MIN_BANNERS = 3;
  function reviewStore() {
    if ('ios' in REVIEW_STORES) return REVIEW_STORES.ios;
    let id = '', base = '', upd = '', ua = '';
    try { id = String(chrome.runtime.id || ''); } catch { }
    try { base = String(chrome.runtime.getURL('') || ''); } catch { }
    try { upd = String((chrome.runtime.getManifest() || {}).update_url || '').replace(/^https?:\/\//i, ''); } catch { }
    try { ua = String(navigator.userAgent || ''); } catch { }
    if (id === 'underbook@underbook.co' || /^moz-extension:/i.test(base)) return REVIEW_STORES.amo;
    if (id === 'hdpeoddhbhihjmmhpidnfnochdeekicd' || /^([a-z0-9-]+\.)*edge\.microsoft\.com\//i.test(upd)) return REVIEW_STORES.edge;
    if (id === 'bfkhcloifkimjimedcijpenafnkfibid' || /^([a-z0-9-]+\.)*google\.com\//i.test(upd)) return REVIEW_STORES.cws;
    if (/^([a-z0-9-]+\.)*opera\.com\//i.test(upd)) return REVIEW_STORES.opera;
    if (/\bEdg\//.test(ua)) return REVIEW_STORES.edge;
    if (/\bOPR\//.test(ua)) return REVIEW_STORES.opera;
    if (/\bFirefox\//.test(ua)) return REVIEW_STORES.amo;
    return REVIEW_STORES.cws;
  }
  function reviewRead(cb) {
    storageGet('review', (raw) => {
      let st = null;
      try { st = raw ? JSON.parse(raw) : null; } catch { st = null; }
      if (st && typeof st === 'object') { cb(st); return; }
      storageGet('review_shown', (old) => {
        const k = parseInt(old, 10) || 0;
        cb({ b: 0, n: k, s: k >= REVIEW_MAX_ASKS ? 'done' : 'new' });
      });
    });
  }
  function reviewWrite(st) { storageSet('review', JSON.stringify(st)); }
  function reviewOpen(st) { return !!st && st.s === 'new' && (Number(st.n) || 0) < REVIEW_MAX_ASKS; }
  let reviewBanner = Promise.resolve(0);
  function reviewCountBanner() {
    reviewBanner = new Promise((resolve) => {
      try {
        reviewRead((st) => {
          st.b = (Number(st.b) || 0) + 1;
          delete st.c; delete st.f; delete st.p; delete st.k; delete st.u;
          if (st.s === 'later') st.s = 'done';
          reviewWrite(st);
          resolve(st.b);
        });
      } catch { resolve(0); }
    });
  }
  function reviewWhenSeen(el, fn) {
    let done = false, mo = null;
    const ready = () => el.isConnected && document.visibilityState !== 'hidden' && !el.classList.contains('ub-small');
    const stop = () => { document.removeEventListener('visibilitychange', check); try { if (mo) mo.disconnect(); } catch { } };
    function check() {
      if (done) return;
      if (!el.isConnected) { done = true; stop(); return; }
      if (!ready()) return;
      done = true; stop(); fn();
    }
    if (ready()) { done = true; fn(); return; }
    if (!el.isConnected) return;
    document.addEventListener('visibilitychange', check);
    try { mo = new MutationObserver(check); mo.observe(el, { attributes: true, attributeFilter: ['class'] }); } catch { }
  }
  function reviewPlace(body, line) {
    const opens = body.querySelectorAll('a.ub-cta');
    if (opens.length) { opens[opens.length - 1].insertAdjacentElement('afterend', line); return; }
    let at = null;
    for (const c of body.children) { if (c.matches('.ub-headline, .ub-win')) { at = c; break; } }
    if (!at) { body.appendChild(line); return; }
    while (at.nextElementSibling && at.nextElementSibling.matches('.ub-rate, .ub-allin')) at = at.nextElementSibling;
    at.insertAdjacentElement('afterend', line);
  }
  function reviewAsk(el, useful) {
    return;
    if (welcomeTry()) return;
    if (!useful) return;
    reviewBanner.then((n) => {
      if (!(n >= REVIEW_MIN_BANNERS)) return;
      const store = reviewStore();
      if (!store || !store.url) return;
      const answer = el.querySelector('.ub-body .ub-headline, .ub-body .ub-win');
      const mark = answer || el.querySelector('.ub-body');
      try {
        reviewRead((st0) => {
          if (!reviewOpen(st0)) return;
          if (mark && !mark.hasAttribute('data-ub-review-ready')) { mark.setAttribute('data-ub-review-ready', '1'); tele('review_ready'); }
          reviewWhenSeen(el, () => {
            if (answer && !answer.isConnected) return;
            try {
              reviewRead((st) => {
                const body = el.isConnected ? el.querySelector('.ub-body') : null;
                if (!reviewOpen(st) || !body || body.querySelector('.ub-review-ask') || body.querySelector('.ub-ask-lower')) return;
                st.n = (Number(st.n) || 0) + 1;
                st.s = 'asked';
                reviewWrite(st);
                tele('review_shown');
                const where = store.key ? T(store.key) : store.name;
                const line = document.createElement('div');
                line.className = 'ub-review-ask';
                setMarkup(line, html`<p class="ub-review-text">${H('reviewAskText', where)}</p><div class="ub-review-row"><a class="ub-review-link" href="${txt(store.url)}" target="_blank" rel="noopener">${H('reviewAskLink')} ${fwd()}</a><button type="button" class="ub-review-dismiss">${H('notNow')}</button></div>`);
                reviewPlace(body, line);
                const link = line.querySelector('.ub-review-link');
                let tapped = false;
                const tap = () => {
                  if (tapped) return;
                  tapped = true;
                  tele('review_click');
                  reviewRead((s) => { s.s = 'done'; s.a = 1; reviewWrite(s); });
                };
                link.addEventListener('click', tap);
                link.addEventListener('auxclick', (e) => { if (e.button === 1) tap(); });
                line.querySelector('.ub-review-dismiss').addEventListener('click', () => {
                  tele('review_later');
                  line.remove();
                  reviewRead((s) => { s.s = 'done'; s.a = 1; reviewWrite(s); });
                });
              });
            } catch { }
          });
        });
      } catch { }
    });
  }
  const RATE_TAGS = '?utm_source=extension&utm_medium=banner&utm_campaign=rate_ask';
  const RATE_URLS = {
    cws: 'https://chromewebstore.google.com/detail/bfkhcloifkimjimedcijpenafnkfibid/reviews/my-review' + RATE_TAGS,
    edge: 'https://microsoftedge.microsoft.com/addons/detail/hdpeoddhbhihjmmhpidnfnochdeekicd',
    amo: 'https://addons.mozilla.org/firefox/addon/underbook/' + RATE_TAGS,
  };
  const RATE_MAX_ASKS = 2;
  const RATE_ROOM_MS = 30 * 60 * 1000;
  function rateCalmMs() {
    try { if (typeof window.__underbookRateCalmMs === 'number') return window.__underbookRateCalmMs; } catch { }
    return 4000;
  }
  function rateStore() {
    if ('safari' in REVIEW_STORES) return '';
    const s = reviewStore();
    for (const k of Object.keys(RATE_URLS)) if (s === REVIEW_STORES[k]) return k;
    return '';
  }
  function rateCheckoutPage() {
    try { return isPurchaseStepUrl() || !!confirmSite() || AP_CONFIRM_PATH.test(String(location.pathname || '')); } catch { return true; }
  }
  function rateDay(t) { return Math.floor((typeof t === 'number' ? t : Date.now()) / 86400000); }
  function rateRead(cb) {
    storageGet('rate', (raw) => {
      let st = null;
      try { st = raw ? JSON.parse(raw) : null; } catch { st = null; }
      if (st && typeof st === 'object' && typeof st.d === 'number') { cb(st); return; }
      storageGet('seen', (seenRaw) => {
        let n = 0;
        const days = new Set();
        try {
          const m = seenRaw ? JSON.parse(seenRaw) : {};
          const before = Date.now() - 60 * 1000, today = rateDay();
          for (const k of Object.keys(m || {})) {
            if (!m[k] || typeof m[k].t !== 'number') continue;
            if (m[k].t < before) n++;
            if (rateDay(m[k].t) < today) days.add(rateDay(m[k].t));
          }
        } catch { n = 0; days.clear(); }
        if (st && typeof st === 'object') { st.d = days.size; delete st.y; cb(st); return; }
        cb({ p: n, s: 'new', d: days.size });
      });
    });
  }
  function rateWrite(st) {
    const o = { p: Number(st.p) || 0, s: st.s, d: Number(st.d) || 0 };
    for (const k of ['y', 'l', 'w']) if (typeof st[k] === 'number') o[k] = st[k];
    storageSet('rate', JSON.stringify(o));
  }
  let rateTurn = 0;
  function rateLower(answer) {
    const t = answer ? String(answer.getAttribute('data-ub-card') || '') : '';
    return t === 'same' || t === 'unconf';
  }
  function rateSecond(st, rv) { return st.s === 'shown' || (Number(rv && rv.n) || 0) >= 1; }
  function rateTwice(st, rv) { return st.s === 'again' || (Number(rv && rv.n) || 0) >= RATE_MAX_ASKS; }
  function rateLaterDay(st) { return typeof st.w !== 'number' || rateDay() > st.w; }
  function rateReview(cb) { reviewRead((rv) => cb(rv && typeof rv === 'object' ? rv : null)); }
  function rateAnswered(rv) { return !!rv && rv.s === 'done' && !!rv.a; }
  const rateDue = new WeakMap();
  function rateWill(answer) { return (answer && rateDue.get(answer)) || Promise.resolve(false); }
  const rateGoing = new WeakSet();
  function rateStarted(answer) { return !!answer && rateGoing.has(answer); }
  function rateFits(el, body, line) {
    try {
      const r = line.getBoundingClientRect();
      if (!r.width && !r.height) return true;
      const b = body.getBoundingClientRect(), c = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      const top = Math.max(b.top, c.top, 0), bottom = Math.min(b.bottom, c.bottom, vh || Infinity);
      return r.top >= top - 1 && r.bottom <= bottom + 1;
    } catch { return true; }
  }
  function rateAsk(el) {
    if (welcomeTry()) return;
    const turn = ++rateTurn;
    let due = () => {};
    try {
      const answer = el.querySelector('.ub-body .ub-headline, .ub-body .ub-win');
      const lower = rateLower(answer);
      if (answer) rateDue.set(answer, new Promise((r) => { due = r; }));
      const gone = () => turn !== rateTurn || !el.isConnected || !answer || !answer.isConnected;
      let started = false;
      rateRead((st0) => {
        st0.p = (Number(st0.p) || 0) + 1;
        const today = rateDay();
        if (st0.y !== today) { st0.d = (Number(st0.d) || 0) + 1; st0.y = today; }
        if (lower) st0.l = 1;
        if (st0.s !== 'shown' && st0.s !== 'again' && st0.s !== 'done') st0.s = 'new';
        rateWrite(st0);
        if (!answer) { due(false); return; }
        storageGet('rate_next', (raw) => {
          let pd = null;
          try { const m = raw ? JSON.parse(raw) : null; if (m && typeof m.d === 'number') pd = m.d; } catch { pd = null; }
          if (pd == null) { due(false); return; }
          try {
            ubInstall((id, dsi, dc) => rateReview((rv) => {
              const installDay = !(dc >= 1);
              const store = rateStore();
              const body = el.querySelector('.ub-body');
              if (started || gone() || !store || rateCheckoutPage()) { due(false); return; }
              if (st0.s !== 'new' && st0.s !== 'shown') { due(false); return; }
              if (rateAnswered(rv) || rateTwice(st0, rv)) { due(false); return; }
              if (rateSecond(st0, rv) && (!rateLaterDay(st0) || (typeof st0.w !== 'number' && installDay) || (typeof st0.w === 'number' && pd <= st0.w))) { due(false); return; }
              if (!body || body.querySelector('.ub-review-ask, .ub-rate-ask, .ub-ask-lower')) { due(false); return; }
              started = true;
              rateGoing.add(answer);
              due(true);
              reviewWhenSeen(el, () => {
                setTimeout(() => {
                  if (gone()) return;
                  reviewWhenSeen(el, () => rateRoom(el, store, gone, pd, true));
                }, rateCalmMs());
              });
            }));
          } catch { due(false); }
        });
      });
      if (!answer || !lower) return;
      let installDay = true;
      try { ubInstall((id, dsi, dc) => { installDay = !(dc >= 1); }); } catch { }
      const win = () => {
        if (started || gone()) return;
        try {
          rateRead((st) => {
            if (st.s !== 'new' && st.s !== 'shown') return;
            const store = rateStore();
            if (!store) return;
            rateReview((rv) => {
              if (started || gone() || rateCheckoutPage()) return;
              if (rateAnswered(rv)) return;
              if (rateTwice(st, rv)) return;
              if (rateSecond(st, rv) && (!rateLaterDay(st) || (typeof st.w !== 'number' && installDay))) return;
              const body = el.querySelector('.ub-body');
              if (!body || body.querySelector('.ub-review-ask, .ub-rate-ask')) return;
              const q = body.querySelector('.ub-ask-lower');
              if (q) {
                const box = q.querySelector('.ub-ask-in'), msg = q.querySelector('.ub-ask-msg');
                if (!box || String(box.value || '').trim() || (msg && String(msg.textContent || '').trim())) return;
                q.remove();
                placeCard(el);
              }
              started = true;
              rateGoing.add(answer);
              const pd = rateDay();
              storageSet('rate_next', JSON.stringify({ d: pd }));
              reviewWhenSeen(el, () => {
                setTimeout(() => {
                  if (gone()) return;
                  reviewWhenSeen(el, () => rateRoom(el, store, gone, pd, false));
                }, rateCalmMs());
              });
            });
          });
        } catch { }
      };
      el.querySelectorAll('.ub-body a.ub-cta').forEach((a) => {
        a.addEventListener('click', win);
        a.addEventListener('auxclick', (e) => { if (e.button === 1) win(); });
      });
    } catch { due(false); }
  }
  function rateRoom(el, store, gone, pd, next) {
    const until = Date.now() + RATE_ROOM_MS;
    let timer = null, over = false, busy = false;
    const stop = () => { over = true; if (timer) { clearInterval(timer); timer = null; } };
    const tick = () => {
      if (over || busy) return;
      if (gone() || Date.now() > until || rateCheckoutPage()) { stop(); return; }
      if (document.visibilityState === 'hidden' || el.classList.contains('ub-small')) return;
      const body = el.querySelector('.ub-body');
      if (!body || body.querySelector('.ub-review-ask') || body.querySelector('.ub-rate-ask') || body.querySelector('.ub-ask-lower')) { stop(); return; }
      const opens = body.querySelectorAll('a.ub-cta');
      if (opens.length && body.scrollHeight > body.clientHeight + 1) {
        const o = opens[opens.length - 1].getBoundingClientRect(), b = body.getBoundingClientRect();
        if (b.height && o.bottom + 60 > b.bottom) return;
      }
      busy = true;
      try {
        rateRead((st) => {
          if (st.s !== 'new' && st.s !== 'shown') { busy = false; stop(); return; }
          rateReview((rv) => {
            busy = false;
            if (rateAnswered(rv)) { stop(); return; }
            if (rateTwice(st, rv)) { stop(); return; }
            const second = rateSecond(st, rv);
            if (second && !rateLaterDay(st)) { stop(); return; }
            if (second && typeof st.w === 'number' && typeof pd === 'number' && pd <= st.w) { stop(); return; }
            if (over || gone() || !el.isConnected || body.querySelector('.ub-review-ask') || body.querySelector('.ub-rate-ask') || body.querySelector('.ub-ask-lower')) { stop(); return; }
            if (document.visibilityState === 'hidden' || el.classList.contains('ub-small')) return;
            const key = REVIEW_STORES[store].key;
            const where = key ? T(key) : REVIEW_STORES[store].name;
            const line = document.createElement('div');
            line.className = 'ub-rate-ask';
            setMarkup(line, html`<p class="ub-rate-text">${H('rateAskWin', where)}</p><div class="ub-rate-row"><a class="ub-rate-go" href="${txt(RATE_URLS[store])}" target="_blank" rel="noopener">${H('reviewAskLink')} ${fwd()}</a><button type="button" class="ub-rate-later">${H('notNow')}</button></div>`);
            reviewPlace(body, line);
            placeCard(el);
            if (!rateFits(el, body, line)) { line.remove(); placeCard(el); return; }
            stop();
            st.s = second ? 'again' : 'shown';
            st.w = rateDay();
            rateWrite(st);
            storageSet('rate_next', '');
            reviewRead((r) => { r.n = Math.max(1, Number(r.n) || 0); if (r.s !== 'done') r.s = 'asked'; reviewWrite(r); });
            tele('rate_ask_shown'); tele('rate_ask_shown:' + store);
            if (next) tele('rate_ask_shown:next');
            const go = line.querySelector('.ub-rate-go');
            let tapped = false;
            const tap = () => {
              if (tapped) return;
              tapped = true;
              tele('rate_ask_click'); tele('rate_ask_click:' + store);
              if (next) tele('rate_ask_click:next');
              rateRead((s) => { s.s = 'done'; rateWrite(s); });
            };
            go.addEventListener('click', tap);
            go.addEventListener('auxclick', (e) => { if (e.button === 1) tap(); });
            line.querySelector('.ub-rate-later').addEventListener('click', () => {
              tele('rate_ask_close');
              line.remove();
              rateRead((s) => { s.s = 'done'; rateWrite(s); });
            });
          });
        });
      } catch { busy = false; stop(); }
    };
    tick();
    if (!over) timer = setInterval(tick, 1000);
  }
  const ASK_LOWER_Q = 'If you would not book the lower price, what is stopping you?';
  const ASK_LOWER_SEND = 'Send';
  const ASK_LOWER_THANKS = 'Thank you. We read every line.';
  const ASK_LOWER_FAIL = ['That did not send. You can ', 'email it to hi@underbook.co', ' instead.'];
  const ASK_LOWER_MAIL = 'mailto:hi@underbook.co?subject=' + encodeURIComponent('A line about Underbook') + '&body=';
  const ASK_LOWER_MAX = 300;
  const ASK_LOWER_STORES = ['cws', 'edge'];
  const ASK_LOWER_WAIT_MS = 3000;
  function askLowerStore() { const s = reviewStore(); return !!s && ASK_LOWER_STORES.some((k) => REVIEW_STORES[k] === s); }
  function askLowerText(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, ASK_LOWER_MAX); }
  function askLower(el) {
    try {
      if (cardLang() !== 'en' || welcomeTry() || !askLowerStore()) return;
      const body = el.querySelector('.ub-body');
      const answer = el.querySelector('.ub-body .ub-headline, .ub-body .ub-win');
      if (!body || !answer) return;
      const taken = () => !el.isConnected || !answer.isConnected || !!el.querySelector('.ub-intro') || rateStarted(answer)
        || !!body.querySelector('.ub-review-ask, .ub-rate-ask, .ub-ask-lower');
      if (taken()) return;
      storageGet('ask_lower_sent', (sent) => {
        if (sent) return;
        let decided = false;
        const then = (rateDue) => {
          if (decided) return;
          decided = true;
          if (rateDue || taken()) return;
          askLowerDraw(el, body);
        };
        setTimeout(() => then(true), ASK_LOWER_WAIT_MS);
        rateWill(answer).then((v) => then(!!v), () => then(true));
      });
    } catch { }
  }
  function askLowerDraw(el, body) {
    const box = document.createElement('div');
    box.className = 'ub-ask-lower';
    setMarkup(box, html`<p class="ub-ask-q">${ASK_LOWER_Q}</p><div class="ub-ask-row"><input class="ub-ask-in" type="text" maxlength="300" autocomplete="off" aria-label="${ASK_LOWER_Q}" /><button class="ub-ask-send" type="button">${ASK_LOWER_SEND}</button></div><p class="ub-ask-msg" role="status" aria-live="polite"></p>`);
    body.append(box);
    placeCard(el);
    tele('ext_ask_lower_shown');
    const input = box.querySelector('.ub-ask-in'), send = box.querySelector('.ub-ask-send'), msg = box.querySelector('.ub-ask-msg');
    let busy = false;
    const submit = () => {
      if (busy) return;
      const text = askLowerText(input.value);
      if (text.length < 2) { input.focus(); return; }
      busy = true;
      send.disabled = true;
      msg.classList.remove('ub-err');
      msg.textContent = '';
      askLowerSend(text, (ok) => {
        if (ok) {
          storageSet('ask_lower_sent', '1');
          const row = box.querySelector('.ub-ask-row');
          if (row) row.remove();
          msg.textContent = ASK_LOWER_THANKS;
          return;
        }
        busy = false;
        send.disabled = false;
        msg.classList.add('ub-err');
        setMarkup(msg, html`${ASK_LOWER_FAIL[0]}<a class="ub-ask-mail" href="${ASK_LOWER_MAIL + encodeURIComponent(text)}">${ASK_LOWER_FAIL[1]}</a>${ASK_LOWER_FAIL[2]}`);
      });
    };
    send.addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  }
  function askLowerSend(text, cb) {
    let done = false;
    const once = (ok) => { if (!done) { done = true; cb(ok); } };
    try {
      const p = chrome.runtime.sendMessage({ type: 'UNDERBOOK_WORDS', text }, (r) => {
        const err = chrome.runtime.lastError;
        once(!err && !!r && r.ok === true);
      });
      if (p && typeof p.catch === 'function') p.catch(() => once(false));
    } catch { once(false); }
    setTimeout(() => once(false), 20000);
  }
  const NONE_STREAK_MS = 6 * 60 * 60 * 1000;
  function noneStreakBump() {
    return new Promise((resolve) => {
      try {
        storageGet('none_streak', (raw) => {
          let s = null;
          try { s = raw ? JSON.parse(raw) : null; } catch { s = null; }
          const now = Date.now();
          const n = (s && typeof s.n === 'number' && now - (s.t || 0) < NONE_STREAK_MS) ? s.n + 1 : 1;
          try { storageSet('none_streak', JSON.stringify({ n, t: now })); } catch { }
          resolve(n);
        });
      } catch { resolve(1); }
    });
  }
  function noneStreakReset() {
    try { storageSet('none_streak', JSON.stringify({ n: 0, t: Date.now() })); } catch { }
  }
  const QUIET_MS = 6 * 60 * 60 * 1000;
  const QUIET_SEEN_MS = 3000;
  const QUIET_MAX = 30;
  let quietList = {};
  let quietKey = null;
  let quietSeen = null;
  const quietId = (query) => `${queryKey(query)}|${Number(query.adults) || 2}`;
  function quietRead(raw) {
    let m = null;
    try { m = raw ? JSON.parse(raw) : null; } catch { m = null; }
    const now = Date.now(), live = Object.entries(m && typeof m === 'object' ? m : {}).filter(([, t]) => typeof t === 'number' && t <= now + 60000 && now - t < QUIET_MS);
    return Object.fromEntries(live.sort((a, b) => b[1] - a[1]).slice(0, QUIET_MAX));
  }
  const quietWrite = () => storageSet('none_quiet', Object.keys(quietList).length ? JSON.stringify(quietList) : null);
  function quietLoad(raw) {
    quietList = quietRead(raw);
    if (raw && raw !== JSON.stringify(quietList)) quietWrite();
  }
  const quietHas = (query) => Object.prototype.hasOwnProperty.call(quietRead(JSON.stringify(quietList)), quietId(query));
  function quietSet(query, on) {
    try {
      const id = quietId(query);
      storageGet('none_quiet', (raw) => {
        const m = quietRead(raw);
        if (on) m[id] = Date.now(); else delete m[id];
        quietList = quietRead(JSON.stringify(m));
        quietWrite();
      });
    } catch { }
  }
  function quietArm(el, query, res) {
    quietSeen = null;
    if (!query || !query.hotelName || !query.checkIn || !query.checkOut || !(res && (res.reason === 'not_found' || res.reason === 'zero_rates'))) return;
    const a = cardAnswer(el);
    if (a) quietSeen = { a, now: whenSeen(a, waitMs('quiet', QUIET_SEEN_MS), () => quietSet(query, true)) };
  }
  function quietClosed(el) { if (quietSeen && el.contains(quietSeen.a)) quietSeen.now(); }
  function quietAnswer(query, ans) {
    toolbarResult('checked', emptyWords(query, ans.res).emptyMsg);
    if (!ans.quiet) { ans.quiet = true; tele('none_quiet'); }
  }
  function seenCheck(query, res) {
    return new Promise((resolve) => {
      try {
        const allIn = res.consensusAllIn != null;
        const going = allIn ? res.consensusAllIn : res.consensus;
        if (!query || !query.hotelName || !query.checkIn || !query.checkOut || going == null) return resolve('');
        if (welcomeTry()) return resolve('');
        const k = [String(query.hotelName).toLowerCase().trim(), query.checkIn, query.checkOut, Number(query.adults) || 2, CUR].join('|');
        storageGet('seen', (raw) => {
          let m = {};
          try { m = raw ? JSON.parse(raw) : {}; } catch { m = {}; }
          if (!m || typeof m !== 'object') m = {};
          const prev = m[k];
          const now = Date.now();
          let note = '';
          if (prev && prev.g != null && prev.a === allIn && now - prev.t >= 6 * 3600 * 1000) {
            let d = '';
            try { d = new Date(prev.t).toLocaleDateString(uiDateLocale(), { month: 'short', day: 'numeric' }); } catch { d = ''; }
            const diff = Math.round(going - prev.g);
            const move = Math.abs(diff) < Math.max(2, prev.g * 0.01) ? T('moveSame') : (diff < 0 ? T('moveDown', money(-diff)) : T('moveUp', money(diff)));
            const basis = T(allIn ? 'basisAllIn' : 'basisPre');
            note = html`<span class="ub-note ub-seen">${T('seenNote', d, approx(money(prev.g)), basis, approx(money(going)), move)}</span>`;
            tele('return_check');
          }
          if (ndAuto && queryKey(query) === ndAuto.key) { resolve(note); return; }
          m[k] = { t: now, g: Math.round(going), a: allIn, ...tripStayFields(query), ...(dropOpt ? dropStayFields(query) : {}) };
          const keep = Object.keys(m).filter((x) => m[x] && typeof m[x].t === 'number').sort((x, y) => m[y].t - m[x].t).slice(0, 25);
          const out = {};
          keep.forEach((x) => { out[x] = m[x]; });
          storageSet('seen', JSON.stringify(out));
          resolve(note);
        });
      } catch { resolve(''); }
    });
  }
  const TRIP_PAGE = 'https://underbook.co/compare-several-hotels-at-once';
  const TRIP_MIN = 3;
  function tripStayFields(query) {
    const w = String(query.loc || '').trim().slice(0, 60);
    return { h: String(query.hotelName).replace(/\s+/g, ' ').trim().slice(0, 120), ...(w ? { w } : {}) };
  }
  const TRIP_PLAIN = new Set(['the', 'a', 'an', 'and', 'by', 'at', 'in', 'of', 'hotel', 'hotels']);
  const tripWords = (n) => [...new Set(String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w && !TRIP_PLAIN.has(w)))];
  function tripSame(x, y) {
    const a = tripWords(x.n), b = tripWords(y.n), [s, l] = a.length <= b.length ? [a, b] : [b, a];
    if (!s.length) return x.n === y.n;
    if (!s.every((w) => l.includes(w))) return false;
    return s.length === l.length || (x.c === y.c && x.a === y.a && Math.abs(x.g - y.g) <= Math.max(1, Math.min(x.g, y.g) * 0.02));
  }
  function tripPick(m, query) {
    const ci = String(query.checkIn || ''), co = String(query.checkOut || ''), party = Number(query.adults) || 2;
    if (!m || typeof m !== 'object' || !ISO_DAY.test(ci) || !ISO_DAY.test(co) || ci < todayLocal() || co <= ci || party > 6) return null;
    const all = [];
    for (const [k, v] of Object.entries(m)) {
      const p = String(k).split('|'), n = p.length;
      if (!v || typeof v.t !== 'number' || n < 5 || p[n - 4] !== ci || p[n - 3] !== co || Number(p[n - 2]) !== party) continue;
      const name = typeof v.h === 'string' && v.h ? v.h : p.slice(0, n - 4).join('|').replace(/(^|[\s(/&-])(\p{L})/gu, (x, a, b) => a + b.toUpperCase());
      if (name.trim()) all.push({ n: name, w: typeof v.w === 'string' ? v.w : '', g: Number(v.g) || 0, a: !!v.a, c: p[n - 1], t: v.t });
    }
    const out = [];
    for (const x of all.sort((a, b) => b.t - a.t)) if (!out.some((y) => tripSame(x, y))) out.push(x);
    return out.length >= TRIP_MIN ? out.reverse() : null;
  }
  function tripRead(query) {
    return new Promise((resolve) => {
      if (!query || cardLang() !== 'en' || welcomeTry()) { resolve(null); return; }
      setTimeout(() => resolve(null), 400);
      storageGet('seen', (raw) => {
        try { resolve(tripPick(raw ? JSON.parse(raw) : null, query)); } catch { resolve(null); }
      });
    });
  }
  function tripHref(list, query) {
    const p = new URLSearchParams();
    for (const x of list) { p.append('stay', `${x.n},${query.checkIn},${query.checkOut}`); p.append('loc', x.w); }
    p.set('adults', String(Number(query.adults) || 2));
    p.set('cur', String(CUR || 'USD').toUpperCase());
    if (query.gl) p.set('gl', String(query.gl).toLowerCase());
    p.set('src', 'ext');
    return `${TRIP_PAGE}#${p.toString()}`;
  }
  function tripRow(body, list, query) {
    if (!body || !list) return;
    const n = String(list.length);
    const own = (sel) => [...body.children].filter((x) => x.matches(sel));
    const after = own('a.ub-cta').pop() || (own('.ub-meta')[0] || {}).previousElementSibling || body.lastElementChild;
    const at = (m) => (after ? addMarkup(after, m, true) : addMarkup(body, m));
    at(html`<p class="ub-trip"><a class="ub-trip-go" target="_blank" rel="noopener noreferrer" href="${tripHref(list, query)}">Compare your ${n} hotels for these dates&nbsp;${fwd()}</a></p>`);
    tele('ext_list_shown');
    const a = body.querySelector('a.ub-trip-go');
    let sent = false;
    const send = () => { if (sent) return; sent = true; tele('ext_list_go'); };
    a.addEventListener('click', send);
    a.addEventListener('auxclick', (e) => { if (e.button === 1) send(); });
  }
  function storageGet(key, cb) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.get('ub_' + key, (o) => cb(o ? o['ub_' + key] : null));
        return;
      }
    } catch { }
    try { cb(localStorage.getItem('ub_' + key)); } catch { cb(null); }
  }
  function storageSet(key, val) {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ ['ub_' + key]: val });
        return;
      }
    } catch { }
    try { localStorage.setItem('ub_' + key, String(val)); } catch { }
  }
  function dropAddressHasStay(href, ci, co) {
    try {
      let s = String(href || '');
      try { s = decodeURIComponent(s); } catch { }
      const found = new Set();
      for (const m of s.matchAll(/(^|[^\d])(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}\/\d{1,2}\/\d{4}|\d{8})(?=[^\d]|$)/g)) {
        const d = normalizeDate(m[2]);
        if (d) found.add(d);
      }
      if (!ci || !co || !found.has(ci)) return false;
      if (found.has(co)) return true;
      const nights = Math.round((Date.parse(co) - Date.parse(ci)) / 86400000);
      const los = (s.match(/[?&](?:los|LOS|nights)=(\d{1,2})(?=&|$)/) || [])[1];
      return !!los && Number(los) === nights;
    } catch { return false; }
  }
  let dropOpt = false;
  try {
    storageGet('drop_optin', (v) => { dropOpt = !!v; });
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((ch, area) => { if (area === 'local' && ch && ch.ub_drop_optin) dropOpt = !!ch.ub_drop_optin.newValue; });
    }
  } catch { }
  function dropStayFields(query) {
    try {
      const href = String(location.href || '').split('#')[0];
      if (!/^https:\/\//i.test(href) || href.length > 1000 || !dropAddressHasStay(href, query.checkIn, query.checkOut)) return {};
      const f = { o: true, n: String(query.hotelName).trim().slice(0, 200), u: href };
      if (query.gl) f.gl = String(query.gl).slice(0, 5);
      if (query.loc) f.l = String(query.loc).slice(0, 60);
      if (query.alt) f.al = String(query.alt).slice(0, 120);
      return f;
    } catch { return {}; }
  }
  const DROP_KEYS = ['o', 'n', 'u', 'gl', 'l', 'al'];
  function dropLocalDay() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
  function dropCanOffer(query) {
    try {
      if (!query || !query.hotelName || !query.checkIn || !query.checkOut) return false;
      if (/Android|iPhone|iPad|iPod|Mobile/i.test(String(navigator.userAgent || ''))) return false;
      if (welcomeTry()) return false;
      if (!(String(query.checkIn) > dropLocalDay())) return false;
      return !!dropStayFields(query).o;
    } catch { return false; }
  }
  function dropSet(on, query) {
    try {
      dropOpt = !!on;
      storageSet('drop_optin', on ? String(Date.now()) : '');
      storageGet('seen', (raw) => {
        let m = {};
        try { m = raw ? JSON.parse(raw) : {}; } catch { m = {}; }
        if (!m || typeof m !== 'object') return;
        if (on) {
          const k = [String(query.hotelName).toLowerCase().trim(), query.checkIn, query.checkOut, Number(query.adults) || 2, CUR].join('|');
          if (m[k]) Object.assign(m[k], dropStayFields(query));
        } else {
          for (const e of Object.values(m)) if (e && typeof e === 'object') for (const f of DROP_KEYS) delete e[f];
        }
        storageSet('seen', JSON.stringify(m));
      });
    } catch { }
  }
  function dropToggle(body, query, replay) {
    try {
      if (!body || !dropCanOffer(query)) return;
      const shareRow = body.querySelector(':scope > .ub-share-row');
      const after = shareRow ? shareRow.previousElementSibling : body.lastElementChild;
      const at = (m) => (after ? addMarkup(after, m, true) : addMarkup(body, m));
      at(html`<div class="ub-drop-opt"><label class="ub-drop-lbl"><input type="checkbox" class="ub-drop-cb"${dropOpt ? { checked: true } : ''}> ${H('dropLabel')}</label><p class="ub-drop-say" aria-live="polite">${dropOpt ? H('dropOn') : ''}</p></div>`);
      const box = body.querySelector('.ub-drop-opt');
      const cb = box.querySelector('.ub-drop-cb'), say = box.querySelector('.ub-drop-say');
      if (!replay) tele('drop_offer');
      cb.addEventListener('change', () => {
        dropSet(cb.checked, query);
        tele(cb.checked ? 'drop_optin' : 'drop_off');
        say.textContent = T(cb.checked ? 'dropOn' : 'dropOff');
        if (cb.checked) pinnedState((pinned) => { if (pinned === false && cb.checked) say.textContent = tidyText(`${T('dropOn')} ${T('dropPin')}`); });
      });
    } catch { }
  }
  const DROP_OPEN_MS = 5 * 60 * 1000;
  let dropOffWired = false;
  function wireDropOff() {
    if (dropOffWired) return;
    dropOffWired = true;
    document.addEventListener('click', (e) => {
      try {
        const b = e.target && e.target.closest ? e.target.closest('#underbook-banner .ub-drop-off') : null;
        if (!b) return;
        e.preventDefault();
        dropSet(false);
        tele('drop_off');
        const line = b.closest('.ub-drop');
        if (line) line.textContent = T('dropDone');
        const cb = document.querySelector('#underbook-banner .ub-drop-cb');
        if (cb) cb.checked = false;
      } catch { }
    }, true);
  }
  function dropOpenedNote(query) {
    return new Promise((resolve) => {
      try {
        storageGet('drop_open', (raw) => {
          let o = null;
          try { o = raw ? JSON.parse(raw) : null; } catch { o = null; }
          if (!o || typeof o.k !== 'string') return resolve('');
          if (!(Date.now() - (Number(o.t) || 0) <= DROP_OPEN_MS)) { storageSet('drop_open', ''); return resolve(''); }
          const k = [String(query.hotelName).toLowerCase().trim(), query.checkIn, query.checkOut, Number(query.adults) || 2].join('|');
          if (o.k.split('|').slice(0, 4).join('|') !== k) return resolve('');
          storageSet('drop_open', '');
          wireDropOff();
          resolve(html`<span class="ub-note ub-drop">${H('dropOpened')} <button type="button" class="ub-drop-off">${H('dropStop')}</button></span>`);
        });
      } catch { resolve(''); }
    });
  }
  const EV_API = 'http://127.0.0.1:47391/event';
  function ubInstall(cb) {
    storageGet('install_id', (id) => {
      storageGet('install_ts', (ts) => {
        const now = Date.now();
        if (!id) {
          try { id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : now.toString(36) + Math.random().toString(36).slice(2); } catch { id = now.toString(36) + Math.random().toString(36).slice(2); }
          storageSet('install_id', id);
        }
        let t = parseInt(ts, 10);
        if (!t || t > now) { t = now; storageSet('install_ts', String(t)); }
        const dc = Math.max(0, Math.round((Date.parse(new Date(now).toISOString().slice(0, 10)) - Date.parse(new Date(t).toISOString().slice(0, 10))) / 86400000));
        cb(id, Math.max(0, Math.floor((now - t) / 86400000)), dc);
      });
    });
  }
  function teleSend(payload) {
    try {
      const p = chrome.runtime.sendMessage({ type: 'UNDERBOOK_EVENT', payload });
      if (p && typeof p.catch === 'function') p.catch(() => {});
      return;
    } catch { }
    if (UB_USAGE_NOTICE) return;
    const out = { ...payload };
    if (UB_EVENTS_NO_ID) delete out.id;
    const body = JSON.stringify(out);
    try { if (navigator.sendBeacon && navigator.sendBeacon(EV_API, body)) return; } catch { }
    try { fetch(EV_API, { method: 'POST', body, keepalive: true }).catch(() => {}); } catch { }
  }
  function ubIsDev() {
    try {
      const m = chrome.runtime && typeof chrome.runtime.getManifest === 'function' ? chrome.runtime.getManifest() : null;
      return !!m && false;
    } catch { return false; }
  }
  function tele(ev, verdict) {
    try {
      ubInstall((id, dsi, dc) => {
        const payload = { id, ev, dsi };
        if (ev === 'ping') payload.dc = dc;
        if (verdict != null) payload.verdict = String(verdict);
        if (ubIsDev()) payload.dev = true;
        teleSend(payload);
      });
    } catch { }
  }
  function dailyPing() {
    try {
      const today = new Date().toISOString().slice(0, 10);
      storageGet('last_ping', (d) => {
        if (d === today) return;
        storageSet('last_ping', today);
        tele('ping');
        cfPrune();
        pinnedState((pinned) => { if (pinned === true) tele('ping_pinned'); });
      });
    } catch { }
  }
  function isHotelListPage() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/(^|\.)booking\.com$/i.test(h)) return /^\/searchresults(\.[a-z-]{2,8})?\.html$/i.test(p);
      if (/(^|\.)(expedia|hotels|hoteis|hoteles|hotwire|orbitz|travelocity|wotif|ebookers|cheaptickets)\.[a-z.]{2,8}$/i.test(h)) return /^\/Hotel-Search\/?$/i.test(p);
      if (/(^|\.)agoda\.com$/i.test(h)) return isAgodaNonDetail();
      if (/(^|\.)trip\.com$/i.test(h)) return /^\/hotels\/list\/?$/i.test(p);
      if (/(^|\.)priceline\.com$/i.test(h)) return /^\/relax\/in\/\d+\//i.test(p);
      if (/(^|\.)kayak\.[a-z.]{2,8}$/i.test(h)) return /^\/hotels\/[^/]*-c\d+/i.test(p) && !/-h\d+/i.test(p);
      if (/(^|\.)accor\.com$/i.test(h)) return /^\/booking\/[a-z-]{2,5}\/accor\/hotels\//i.test(p);
    } catch { }
    return false;
  }
  const BOOKING_SITES = [
    [/(^|\.)booking\.com$/i, 'Booking.com'], [/(^|\.)hotels\.com$/i, 'Hotels.com'], [/(^|\.)hoteis\.com$/i, 'Hoteis.com'], [/(^|\.)hoteles\.com$/i, 'Hoteles.com'], [/(^|\.)expedia\.[a-z.]{2,8}$/i, 'Expedia'],
    [/(^|\.)agoda\.com$/i, 'Agoda'], [/(^|\.)priceline\.com$/i, 'Priceline'], [/(^|\.)trip\.com$/i, 'Trip.com'],
    [/(^|\.)kayak\.[a-z.]{2,8}$/i, 'KAYAK'], [/(^|\.)hotwire\.com$/i, 'Hotwire'], [/(^|\.)orbitz\.com$/i, 'Orbitz'],
    [/(^|\.)travelocity\.(com|ca)$/i, 'Travelocity'], [/(^|\.)wotif\.(com|co\.nz)$/i, 'Wotif'], [/(^|\.)ebookers\.[a-z.]{2,8}$/i, 'ebookers'],
    [/(^|\.)cheaptickets\.com$/i, 'CheapTickets'], [/(^|\.)marriott\.com$/i, 'Marriott'], [/(^|\.)hilton\.com$/i, 'Hilton'],
    [/(^|\.)ihg\.com$/i, 'IHG'], [/(^|\.)hyatt\.com$/i, 'Hyatt'], [/(^|\.)choicehotels\.com$/i, 'Choice Hotels'],
    [/(^|\.)wyndhamhotels\.com$/i, 'Wyndham'], [/(^|\.)accor\.com$/i, 'Accor'], [/(^|\.)radissonhotels\.com$/i, 'Radisson'],
    [/(^|\.)bestwestern\.com$/i, 'Best Western'],
  ];
  function bookingSite() {
    try {
      const h = String(location.hostname || '').toLowerCase();
      if (/^(flights?|cars?|car-?rentals?|taxi|attractions|cruises?)\./.test(h)) return null;
      if (isVetoedSurface() || isPurchaseStepUrl()) return null;
      for (const [re, label] of BOOKING_SITES) if (re.test(h)) return label;
    } catch { }
    return null;
  }
  function isBookingHomePage() {
    try {
      const h = location.hostname, p = location.pathname;
      if (/(^|\.)booking\.com$/i.test(h)) return /^\/(index(\.[a-z-]{2,8})?\.html)?$/i.test(p);
      if (/(^|\.)(expedia|hotels|hoteis|hoteles|hotwire|orbitz|travelocity|wotif|ebookers|cheaptickets)\.[a-z.]{2,8}$/i.test(h)) return /^\/(hotels\/?)?$/i.test(p);
      if (/(^|\.)agoda\.com$/i.test(h)) return /^\/([a-z]{2}-[a-z]{2}\/?)?$/i.test(p);
      if (/(^|\.)(trip|priceline)\.com$/i.test(h)) return /^\/(hotels\/?)?$/i.test(p);
      if (/(^|\.)kayak\.[a-z.]{2,8}$/i.test(h)) return /^\/((stays|hotels)\/?)?$/i.test(p);
      if (bookingSite()) return /^\/([a-z]{2}([-_][a-z]{2})?\/?)?$/i.test(p) || /^\/default\.mi$/i.test(p);
    } catch { }
    return false;
  }
  const TB_TITLES = {
    site: (s) => T('tbSite', s),
    checking: () => T('tbChecking'),
  };
  let tbSent = null;
  function toolbar(state, title, again = false) {
    const t = String(title || '').slice(0, 300);
    if (!again && tbSent && tbSent.state === state && tbSent.title === t) return;
    if (state === 'off' && !tbSent) return;
    tbSent = { state, title: t };
    try {
      const p = chrome.runtime.sendMessage({ type: 'UNDERBOOK_TOOLBAR', state, title: t });
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch { }
  }
  function toolbarBase() {
    if (!gateRead) return;
    if (gateOff()) { gateIcon(); return; }
    const s = bookingSite();
    if (s) toolbar('site', TB_TITLES.site(s));
    else toolbar('off');
  }
  let tbResult = null;
  function toolbarResult(state, line) {
    const l = String(line || '').replace(/^\s*\u2713\s*/, '').replace(/\s+/g, ' ').trim().slice(0, 220);
    const title = T('tbResult', /[.!?\u3002\uff01\uff1f]$/.test(l) ? l : T('sentence', l));
    tbResult = { key: lastComparedKey, state, title };
    toolbar(state, title);
  }
  try { window.addEventListener('pageshow', (e) => { if (e && e.persisted && tbSent) toolbar(tbSent.state, tbSent.title, true); }); } catch { }
  function pinnedState(cb) {
    try {
      chrome.runtime.sendMessage({ type: 'UNDERBOOK_PINNED' }, (r) => {
        try { void chrome.runtime.lastError; } catch { }
        cb(r && typeof r.pinned === 'boolean' ? r.pinned : null);
      });
    } catch { cb(null); }
  }
  const HINT_DAYS = 14;
  const DAY_MS = 86400000;
  function readHints(raw) {
    let o;
    try { o = raw ? JSON.parse(raw) : {}; } catch { o = {}; }
    if (!o || typeof o !== 'object') o = {};
    if (!o.sites || typeof o.sites !== 'object') o.sites = {};
    return o;
  }
  function noteSiteCompare() {
    try {
      const site = bookingSite();
      if (!site) return;
      storageGet('hints', (raw) => {
        const o = readHints(raw);
        o.sites[site] = { ...(o.sites[site] || {}), c: Date.now() };
        storageSet('hints', JSON.stringify(o));
      });
    } catch { }
  }
  const TIP_SEEN_MS = 1500;
  function tipSeenMs() {
    try { if (typeof window.__underbookTipSeenMs === 'number') return window.__underbookTipSeenMs; } catch { }
    return TIP_SEEN_MS;
  }
  function docStatus() {
    try {
      const n = performance.getEntriesByType('navigation')[0];
      return n && Number.isInteger(n.responseStatus) ? n.responseStatus : 0;
    } catch { return 0; }
  }
  const tabInView = () => { try { return !document.visibilityState || document.visibilityState === 'visible'; } catch { return true; } };
  function whenSeen(el, ms, fn) {
    let timer = null, done = false;
    const onVis = () => { if (tabInView()) arm(); else if (timer) { clearTimeout(timer); timer = null; } };
    const fire = () => {
      if (done) return;
      done = true;
      if (timer) clearTimeout(timer);
      try { document.removeEventListener('visibilitychange', onVis); } catch { }
      fn();
    };
    function arm() {
      if (done || timer || !el.isConnected || !tabInView()) return;
      timer = setTimeout(() => { timer = null; if (!done && el.isConnected && tabInView()) fire(); }, ms);
    }
    try { document.addEventListener('visibilitychange', onVis); } catch { }
    arm();
    return fire;
  }
  let listTipChecked = false;
  function maybeListTip() {
    try {
      if (FORCE || listTipChecked) return;
      const site = bookingSite();
      const list = isHotelListPage();
      if (!site || !(list || isBookingHomePage())) return;
      listTipChecked = true;
      const status = docStatus();
      if (status === 202 || status >= 400) return;
      const { ci, co } = detectDates();
      storageGet('onboarded', (seen) => storageGet('tip_list', (listShown) => storageGet('hints', (raw) => {
        const hs = readHints(raw);
        const rec = hs.sites[site] || {};
        const now = Date.now();
        if (hs.off || document.getElementById('underbook-tip') || document.getElementById('underbook-banner')) return;
        if (now - (Number(hs.last) || 0) < DAY_MS) return;
        if (now - (Number(rec.h) || 0) < HINT_DAYS * DAY_MS) return;
        if (now - (Number(rec.c) || 0) < HINT_DAYS * DAY_MS) return;
        const first = !seen && !listShown && list && !!(ci && co);
        const el = document.createElement('div');
        el.id = 'underbook-tip';
        el.setAttribute('role', 'status');
        cardLangAttr(el);
        setMarkup(el, html`
            <div class="ub-head">
              <span class="ub-logo">U</span>
              <span class="ub-brand">Underbook</span>
              <button class="ub-close" type="button" aria-label="${T('btnClose')}">\u00d7</button>
            </div>
            <div class="ub-body">
              <p class="ub-tip-line">${first ? H('tipList') : H('tipSite', site)}</p>
              <p class="ub-tip-fine">${H('tipCap', String(HINT_DAYS), site)}</p>
              <button class="ub-tip-ok" type="button">${H('tipOk')}</button>
              <button class="ub-tip-off" type="button">${H('tipOff')}</button>
            </div>`);
        document.documentElement.appendChild(el);
        tidyGaps(el);
        let counted = false;
        const count = () => {
          if (counted) return false;
          counted = true;
          if (first) storageSet('tip_list', '1');
          tele(first ? 'tip_list' : 'tip_site');
          return true;
        };
        const writeHints = (change) => storageGet('hints', (r) => { const o = readHints(r); change(o); storageSet('hints', JSON.stringify(o)); });
        const markShown = (o) => { const t = Date.now(); o.last = t; o.sites[site] = { ...(o.sites[site] || {}), h: t }; };
        const record = whenSeen(el, tipSeenMs(), () => { if (count()) writeHints(markShown); });
        const close = () => { record(); el.remove(); };
        el.querySelector('.ub-close').addEventListener('click', close);
        el.querySelector('.ub-tip-ok').addEventListener('click', close);
        el.querySelector('.ub-tip-off').addEventListener('click', () => {
          const fresh = count();
          writeHints((o) => { if (fresh) markShown(o); o.off = true; });
          tele('tip_off');
          el.remove();
        });
        pinnedState((pinned) => {
          if (pinned !== false || !el.isConnected || el.querySelector('.ub-tip-pin')) return;
          const pin = document.createElement('p');
          pin.className = 'ub-tip-line ub-tip-pin';
          pin.textContent = T('tipPin');
          el.querySelector('.ub-tip-line').after(pin);
        });
      })));
    } catch { }
  }
  function confirmSite() {
    try {
      const h = String(location.hostname || '').toLowerCase(), p = location.pathname;
      const xp = /^\/(Checkout\/V1\/HotelBookingConfirmation|ConfirmationSuccess)\/?$/i.test(p);
      if (/(^|\.)booking\.com$/.test(h)) return /^\/confirmation(\.[a-z]{2,3}(-[a-z]{2,4})?)?\.html$/i.test(p) ? 'booking' : null;
      if (/(^|\.)expedia\.[a-z.]{2,8}$/.test(h) || /(^|\.)expedia\.net$/.test(h)) return xp ? 'expedia' : null;
      if (/(^|\.)(hotels|hoteis|hoteles)\.com$/.test(h)) return xp || /^\/booking\/confirmation\.html$/i.test(p) ? 'hotels' : null;
      if (/(^|\.)agoda\.com$/.test(h)) return /^\/([a-z]{2,3}-[a-z]{2,4}\/)?thankyou(\/|$)/i.test(p) ? 'agoda' : null;
    } catch { }
    return null;
  }
  const cfNorm = (s) => decodeEntities(String(s == null ? '' : s)).replace(/[\s\u00a0\u202f]+/g, ' ').replace(/[\u2018\u2019]/g, "'").trim();
  const CF_SKIP_TAG = /^(script|style|noscript|template|input|textarea|select|option|button|iframe|svg|canvas|img|head|title|meta|link)$/i;
  function cfRuns() {
    const out = [];
    const all = document.body ? document.body.getElementsByTagName('*') : [];
    for (const el of all) {
      if (CF_SKIP_TAG.test(el.tagName) || el.closest('#underbook-banner, #underbook-tip, script, style, noscript, template')) continue;
      const t = cfNorm(el.textContent);
      if (t && t.length <= 160) out.push({ el, t });
    }
    return out;
  }
  const CF_LBL = {
    checkIn: /^(check[- ]?in|check[- ]?in date|arrival|arrival date)$/i,
    checkOut: /^(check[- ]?out|check[- ]?out date|departure|departure date)$/i,
    adults: /^(guests?|adults?|occupancy|travell?ers?|your reservation|room 1|number of guests)$/i,
    total: /^(total|total price|total paid|amount paid|total charges|total cost|total amount|grand total|you paid|total \([^)]{3,40}\))$/i,
    price: /^(price|booking price)$/i,
    nightly: /^(price per night|per night|average per night|avg\.? per night|nightly rate|average nightly rate)$/i,
    hotel: /^(property|hotel|accommodation|property name|hotel name|where you're staying)$/i,
    cancel: /^(cancel by|free cancell?ation until|free cancell?ation till|free cancell?ation before|cancell?ation deadline)$/i,
  };
  function cfLabeled(runs, re) {
    const vals = [];
    for (const { el, t } of runs) {
      const m = t.match(/^([^:\uff1a]{2,40}?)\s*[:\uff1a]\s*(.{1,120})$/);
      if (m && re.test(m[1].trim())) { vals.push({ label: m[1].trim(), text: m[2].trim(), iso: null }); continue; }
      if (t.length > 40 || !re.test(t.replace(/\s*[:\uff1a]$/, ''))) continue;
      let v = el.nextElementSibling;
      if (!v && el.parentElement && cfNorm(el.parentElement.textContent) === t) v = el.parentElement.nextElementSibling;
      if (!v || CF_SKIP_TAG.test(v.tagName)) continue;
      const vt = cfNorm(v.textContent);
      if (!vt || vt.length > 160) continue;
      const time = v.matches('time[datetime]') ? v : v.querySelector('time[datetime]');
      vals.push({ label: t, text: vt, iso: time ? cfNorm(time.getAttribute('datetime')) : null });
    }
    return vals;
  }
  const CF_MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  const CF_WD = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
  const CF_MON_RE = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
  const CF_WD_RE = '(?:(sun|mon|tue|wed|thu|fri|sat)[a-z]*\\.?,?\\s+)?';
  const CF_DMY = new RegExp(`\\b${CF_WD_RE}(\\d{1,2})(?:st|nd|rd|th)?\\.?\\s+${CF_MON_RE}\\.?,?\\s+(\\d{4})\\b`, 'i');
  const CF_MDY = new RegExp(`\\b${CF_WD_RE}${CF_MON_RE}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`, 'i');
  const CF_DM = new RegExp(`\\b${CF_WD_RE}(\\d{1,2})(?:st|nd|rd|th)?\\.?\\s+${CF_MON_RE}\\b`, 'i');
  const CF_MD = new RegExp(`\\b${CF_WD_RE}${CF_MON_RE}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!\\s*,?\\s*\\d{4})`, 'i');
  function cfYmd(y, mo, d, wd) {
    if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31)) return null;
    const t = Date.UTC(y, mo - 1, d);
    const dt = new Date(t);
    if (dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    if (wd && CF_WD[wd.slice(0, 3).toLowerCase()] !== dt.getUTCDay()) return null;
    return dt.toISOString().slice(0, 10);
  }
  function cfDate(text) {
    const s = cfNorm(text);
    if (!s || s.length > 160) return null;
    let m = s.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
    if (m) return cfYmd(+m[1], +m[2], +m[3], null);
    const mon = (x) => CF_MON[String(x).slice(0, 3).toLowerCase()];
    m = s.match(CF_DMY);
    if (m) return cfYmd(+m[4], mon(m[3]), +m[2], m[1]);
    m = s.match(CF_MDY);
    if (m) return cfYmd(+m[4], mon(m[2]), +m[3], m[1]);
    m = s.match(CF_DM) || null;
    let wd = null, mo = 0, d = 0;
    if (m) { wd = m[1]; d = +m[2]; mo = mon(m[3]); }
    else if ((m = s.match(CF_MD))) { wd = m[1]; mo = mon(m[2]); d = +m[3]; }
    else return null;
    const now = new Date();
    const floor = new Date(now.getTime() - 31 * 86400000).toISOString().slice(0, 10);
    for (let y = now.getUTCFullYear(); y <= now.getUTCFullYear() + 1; y++) {
      const iso = cfYmd(y, mo, d, wd);
      if (iso && iso >= floor) return iso;
    }
    return null;
  }
  const cfAddDays = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
  function cfDeadline(word, rest) {
    const d = cfDate(rest);
    if (!d) return null;
    const timed = /\b\d{1,2}:\d{2}\b|\b\d{1,2}\s?(am|pm)\b|\bnoon\b|\bmidnight\b/i.test(rest);
    return /^before$/i.test(word) && !timed ? cfAddDays(d, -1) : d;
  }
  const CF_CANCEL_PHRASES = [
    /\bfree cancell?ation\s+(until|till|through|before|by)\b\s*:?\s*(.{4,90})/i,
    /\bcancel\s+(?:for\s+)?free(?:\s+of\s+charge)?\s+(until|till|before|by)\b\s*:?\s*(.{4,90})/i,
    /\bfully refundable\s+(until|till|before|by)\b\s*:?\s*(.{4,90})/i,
    /\bcancel\s+(before|by)\s+(.{4,60}?)\s+and you'll pay nothing\b/i,
  ];
  const CF_CANCELLED = /\b(booking|reservation|stay)\s+(?:has\s+been|was|is)\s+cancell?ed\b|^cancell?ed$/i;
  const CF_NONREF = /\bnon-?refundable\b/i;
  const CF_SYM = [['HK$', 'HKD'], ['NT$', 'TWD'], ['NZ$', 'NZD'], ['CL$', 'CLP'], ['COL$', 'COP'], ['AR$', 'ARS'], ['CN\u00a5', 'CNY'], ['\u20b1', 'PHP'], ['\u20aa', 'ILS'], ['\u20a9', 'KRW'], ['\u20ab', 'VND'], ['K\u010d', 'CZK'], ['US$', 'USD'], ['CA$', 'CAD'], ['C$', 'CAD'], ['AU$', 'AUD'], ['A$', 'AUD'], ['SG$', 'SGD'], ['S$', 'SGD'], ['MX$', 'MXN'],
    ['R$', 'BRL'], ['JP\u00a5', 'JPY'], ['\u20ac', 'EUR'], ['\u00a3', 'GBP'], ['\u20b9', 'INR'], ['\u00a5', 'JPY'], ['\u20ba', 'TRY'], ['z\u0142', 'PLN'],
    ['\u0e3f', 'THB'], ['\u20b4', 'UAH']];
  const CF_CODES = /\b(USD|EUR|GBP|INR|BRL|UAH|CAD|AUD|JPY|MXN|PLN|TRY|AED|SGD|THB|CHF|SEK|NOK|DKK|CZK|HUF|NZD|HKD|KRW|CNY|TWD|MYR|IDR|PHP|VND|ZAR|ILS|SAR|QAR|KWD|EGP|ARS|CLP|COP|PEN|RON|BGN|ISK)\b/;
  function cfDollar() {
    const h = String(location.hostname || '').toLowerCase();
    if (/\.ca$/.test(h)) return 'CAD';
    if (/\.au$/.test(h)) return 'AUD';
    if (/\.sg$/.test(h)) return 'SGD';
    if (/\.mx$/.test(h)) return 'MXN';
    return 'USD';
  }
  function cfMoney(text) {
    const s = cfNorm(text);
    if (!s || s.length > 80) return null;
    const n = s.match(/\d{1,3}(?:[.,' ]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?/);
    if (!n) return null;
    let cur = (s.match(CF_CODES) || [])[1] || null;
    if (!cur) for (const [sym, c] of CF_SYM) if (s.includes(sym)) { cur = c; break; }
    if (!cur && s.includes('$')) cur = cfDollar();
    if (!cur) return null;
    const raw = n[0].replace(/[' ]/g, '');
    const cut = Math.max(raw.lastIndexOf(','), raw.lastIndexOf('.'));
    const dec = cut >= 0 ? raw.length - cut - 1 : 0;
    const amount = dec >= 1 && dec <= 2 ? Number(`${raw.slice(0, cut).replace(/[.,]/g, '')}.${raw.slice(cut + 1)}`) : Number(raw.replace(/[.,]/g, ''));
    return Number.isFinite(amount) && amount > 0 ? { amount, currency: cur } : null;
  }
  function cfHotelOk(raw) {
    const n = cfNorm(raw);
    if (n.length < 3 || n.length > 100 || !/[A-Za-z\u00c0-\u024f\u0370-\u1fff\u3040-\u9fff]/.test(n)) return null;
    if (/@|\d{6,}|[!?]/.test(n) || /\b(booking|confirmation|reservation|itinerary)\s*(number|no\.?|#|code|id)\b|\bpin\b/i.test(n)) return null;
    if (/^(your|thanks|thank you|hi|hello|view|see|show|open|go to|visit|more|details|property details|hotel details|manage)\b/i.test(n)) return null;
    if (NON_HOTEL_NAME.test(n) || CHECKOUT_NAME.test(n) || SITE_BRAND_LEAD.test(n) || SITE_EXACT.test(n) || SITE_DOMAIN.test(n) || OFFICIAL_SITE.test(n)
      || STEP_NAME.test(n) || CHAIN_BRAND.test(n.replace(/[\u00ae\u2122\u00a9]/g, '').trim()) || chainCompanyName(n)) return null;
    return n;
  }
  const CF_HOTEL_HREF = {
    booking: /\/\/[^/]*booking\.com\/hotel\/[a-z]{2}\/[^/?#]+\.html/i,
    expedia: /\.h\d+\.Hotel-Information\b/,
    hotels: /\.h\d+\.Hotel-Information\b|\/\/[^/]*(?:hotels|hoteis|hoteles)\.com\/ho\d+(?:[/?#]|$)/i,
    agoda: /\/\/[^/]*agoda\.com\/([a-z]{2,3}-[a-z]{2,4}\/)?[a-z0-9-]+\/hotel\/[a-z0-9-]+\.html/i,
  };
  function cfLd() {
    for (const j of jsonLdBlocks()) {
      const t = j['@type'];
      if (!(Array.isArray(t) ? t : [t]).some((x) => /^lodgingreservation$/i.test(String(x)))) continue;
      const f = j.reservationFor && typeof j.reservationFor === 'object' ? j.reservationFor : {};
      const a = f.address && typeof f.address === 'object' ? f.address : {};
      return {
        hotel: typeof f.name === 'string' ? f.name : null,
        town: typeof a.addressLocality === 'string' ? a.addressLocality : null,
        checkIn: cfDate(String(j.checkinDate || j.checkinTime || '').slice(0, 10)),
        checkOut: cfDate(String(j.checkoutDate || j.checkoutTime || '').slice(0, 10)),
        adults: Number.isInteger(Number(j.numAdults)) ? Number(j.numAdults) : null,
        total: j.totalPrice != null && /^[A-Z]{3}$/.test(String(j.priceCurrency || '')) ? cfMoney(`${j.priceCurrency} ${j.totalPrice}`) : null,
      };
    }
    return {};
  }
  const PAID_MAX_CUR = { HUF: 10000000, KRW: 40000000, IDR: 500000000, VND: 800000000, COP: 100000000, CLP: 30000000 };
  const cfUniq = (xs) => [...new Set(xs.filter((x) => x != null && x !== ''))];
  const cfUtcToday = () => new Date().toISOString().slice(0, 10);
  const cfDaysLeft = (iso) => Math.round((Date.parse(iso + 'T00:00:00Z') - Date.parse(cfUtcToday() + 'T00:00:00Z')) / 86400000);
  const cfPlan = (iso) => { const n = ISO_DAY.test(String(iso || '')) ? cfDaysLeft(iso) : -1; return { r7: n >= 8, r1: n >= 2 }; };
  function readConfirmation(site) {
    const runs = cfRuns();
    if (runs.some((r) => r.t.length <= 120 && CF_CANCELLED.test(r.t))) return { stop: 'cancelled' };
    if (runs.some((r) => r.t.length <= 80 && CF_NONREF.test(r.t))) return { stop: 'nonrefundable' };
    const ld = cfLd();
    let hotel = cfHotelOk(ld.hotel || '');
    if (!hotel) {
      const re = CF_HOTEL_HREF[site];
      const names = cfUniq([...document.querySelectorAll('a[href]')].filter((a) => re.test(a.href || '') && !a.closest('#underbook-banner'))
        .map((a) => cfHotelOk(a.textContent)));
      if (names.length === 1) hotel = names[0];
    }
    if (!hotel) {
      const names = cfUniq(cfLabeled(runs, CF_LBL.hotel).map((v) => cfHotelOk(v.text)));
      if (names.length === 1) hotel = names[0];
    }
    if (!hotel) {
      const names = cfUniq([...document.querySelectorAll('h1, h2, h3')].map((h) => {
        const m = cfNorm(h.textContent).match(/\b(?:booking|reservation|stay)\s+at\s+(.{3,100}?)\s+(?:is|has been)\s+confirmed\b/i);
        return m ? cfHotelOk(m[1]) : null;
      }));
      if (names.length === 1) hotel = names[0];
    }
    if (!hotel) return { wait: 'hotel' };
    let town = ld.town ? townOk(ld.town) : null;
    if (!town && site === 'booking') {
      for (const h of document.querySelectorAll('h1, h2')) {
        const m = cfNorm(h.textContent).match(/\byour booking in (.{2,60}?) is confirmed\b/i);
        if (m && townOk(m[1])) { town = townOk(m[1]); break; }
      }
    }
    const dates = (lbl, ldv) => cfUniq([ldv, ...cfLabeled(runs, lbl).map((v) => cfDate(v.iso || v.text) || cfDate(v.text))]);
    const cis = dates(CF_LBL.checkIn, ld.checkIn), cos = dates(CF_LBL.checkOut, ld.checkOut);
    if (cis.length > 1 || cos.length > 1) return { stop: 'ambiguous' };
    if (!cis.length || !cos.length) return { wait: 'dates' };
    const checkIn = cis[0], checkOut = cos[0];
    const nights = stayNights({ checkIn, checkOut });
    if (!(nights >= 1 && nights <= 45) || checkIn < todayLocal()) return { stop: 'dates' };
    const dls = [];
    for (const { t } of runs) {
      for (const re of CF_CANCEL_PHRASES) { const m = t.match(re); if (m) { const d = cfDeadline(m[1], m[2]); if (d) dls.push(d); break; } }
    }
    for (const v of cfLabeled(runs, CF_LBL.cancel)) {
      const d = cfDeadline(/\bbefore\b/i.test(v.label) ? 'before' : 'until', v.text) || (v.iso ? cfDate(v.iso) : null);
      if (d) dls.push(d);
    }
    const deadlines = cfUniq(dls).sort();
    if (!deadlines.length) return { wait: 'deadline' };
    const cancelBy = deadlines[0];
    if (cancelBy > checkIn || cfDaysLeft(cancelBy) < 2) return { stop: 'deadline' };
    const ad = cfUniq([ld.adults, ...cfLabeled(runs, CF_LBL.adults).map((v) => { const m = v.text.match(/\b(\d{1,2})\s*adults?\b/i); return m ? +m[1] : null; }),
      ...runs.filter((r) => r.t.length <= 40).map((r) => { const m = r.t.match(/^(?:\d{1,2}\s+rooms?\s*[,\u00b7|-]?\s*)?(\d{1,2})\s+adults?(?:\s*[,\u00b7|-]?\s*\d{1,2}\s+child(?:ren)?)?$/i); return m ? +m[1] : null; })])
      .filter((n) => n >= 1 && n <= 10);
    const adults = ad.length === 1 ? ad[0] : null;
    const money = (lbl) => cfUniq(cfLabeled(runs, lbl).map((v) => { const x = cfMoney(v.text); return x ? `${x.currency} ${x.amount}` : null; }));
    let totals = ld.total ? [`${ld.total.currency} ${ld.total.amount}`] : money(CF_LBL.total);
    if (!totals.length) totals = money(CF_LBL.price);
    const nightlies = money(CF_LBL.nightly);
    const pick = (xs) => (xs.length === 1 ? { currency: xs[0].split(' ')[0], amount: Number(xs[0].split(' ')[1]) } : null);
    const total = pick(totals), nightly = total ? null : pick(nightlies);
    const priced = total || nightly;
    if (priced && !CUR_OK.test(priced.currency)) return { stop: 'currency' };
    const loc = detectLocale();
    const currency = priced ? priced.currency : (pageCurrency() || loc.currency);
    const paidNight = total ? Math.round((total.amount / nights) * 100) / 100 : nightly ? nightly.amount : null;
    return { data: { site, hotel, town, checkIn, checkOut, nights, adults, cancelBy, currency, gl: loc.gl, paidNight,
      priceFrom: total ? 'total' : nightly ? 'nightly' : null, total: total ? total.amount : null } };
  }
  function cfHash(str) {
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  const cfKey = (d) => cfHash(`${d.site}|${String(d.hotel).toLowerCase()}|${d.checkIn}|${d.checkOut}`);
  function cfSeenRead(cb) {
    storageGet('confirm_seen', (raw) => {
      let o;
      try { o = raw ? JSON.parse(raw) : {}; } catch { o = {}; }
      cb(o && typeof o === 'object' && !Array.isArray(o) ? o : {});
    });
  }
  function cfSeenWrite(o) {
    const today = todayLocal();
    for (const k of Object.keys(o)) if (!ISO_DAY.test(String(o[k])) || o[k] < today) delete o[k];
    const ks = Object.keys(o).sort((a, b) => String(o[a]).localeCompare(String(o[b])));
    while (ks.length > 50) delete o[ks.shift()];
    storageSet('confirm_seen', JSON.stringify(o));
  }
  function cfPrune() {
    try { cfSeenRead((o) => { const n = Object.keys(o).length; if (n) { cfSeenWrite(o); } }); } catch { }
  }
  const cfMoneyText = (n, cur) => {
    try { return new Intl.NumberFormat(numLocale(navigator.language || 'en-US'), { style: 'currency', currency: cur, minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n); }
    catch { return `${cur} ${n}`; }
  };
  const cfRule = (cancelBy) => {
    const p = cfPlan(cancelBy);
    return `${T('cfRule')}${p.r7 ? ` ${T('cfRemind7')}` : p.r1 ? ` ${T('cfRemind1')}` : ''}`;
  };
  function renderConfirmOffer(d) {
    const old = document.getElementById('underbook-banner');
    if (old) old.remove();
    const el = document.createElement('div');
    el.id = 'underbook-banner';
    el.setAttribute('data-ub-kind', 'confirm');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', T('cfRegion'));
    cardLangAttr(el);
    const n0 = String(d.hotel), name = n0.length > 60 ? `${n0.slice(0, 57)}...` : n0;
    const dates = stayDates(d.checkIn, d.checkOut);
    const stay = d.adults ? T('stayLine', name, dates, P('nNights', d.nights), P('nAdults', d.adults)) : T('stayLineNoAdults', name, dates, P('nNights', d.nights));
    const help = d.priceFrom === 'total'
      ? T('cfHelpTotal', cfMoneyText(d.total, d.currency), P('nNights', d.nights))
      : T(d.priceFrom === 'nightly' ? 'cfHelpNightly' : 'cfHelpNone');
    const fine = cardLang() === 'en' ? H('cfFine') : html`${H('cfFine')} ${H('emailsEnglish')}`;
    setMarkup(el, html`
      <div class="ub-head">
        <span class="ub-logo">U</span>
        <span class="ub-brand">Underbook</span>
        <button class="ub-close" type="button" aria-label="${T('btnClose')}">\u00d7</button>
      </div>
      <div class="ub-body">
        <p class="ub-headline">${H('cfHead')}</p>
        <p class="ub-headline ub-msg ub-cf-rule">${cfRule(d.cancelBy)}</p>
        <div class="ub-watch ub-watch-inline" data-inline="1">
          <p class="ub-watch-stay">${stay}</p>
          <label class="ub-booked-field"><span class="ub-booked-lbl">${H('bookedPaidLabel', d.currency)}</span>
            <input class="ub-paid" type="number" min="0" step="any" inputmode="decimal" value="${d.paidNight != null ? String(d.paidNight) : ''}" /></label>
          <p class="ub-booked-help">${help}</p>
          <label class="ub-booked-field"><span class="ub-booked-lbl">${H('bookedCancelLabel')}</span>
            <input class="ub-cancel-by" type="date" value="${txt(d.cancelBy)}" min="${todayLocal()}" max="${txt(d.checkIn)}" /></label>
          <p class="ub-booked-help">${H('cfCancelHelp')}</p>
          ${d.adults ? '' : html`<label class="ub-booked-field"><span class="ub-booked-lbl">${H('adultsLabel')}</span><input class="ub-paid ub-adults" type="number" min="1" max="10" step="1" inputmode="numeric" value="" /></label>`}
          <input class="ub-email" type="email" placeholder="you@email.com" autocomplete="email" inputmode="email" aria-label="${T('cfEmailLabel')}" />
          <button class="ub-watch-go" type="button">${H('cfGo')}</button>
          <div class="ub-watch-msg" role="status" aria-live="polite"></div>
          <span class="ub-reassure ub-watch-privacy">${fine}</span>
          <button class="ub-change-email ub-cf-no" type="button">${H('noThanks')}</button>
        </div>
      </div>`);
    document.documentElement.appendChild(el);
    tidyGaps(el);
    const $ = (s) => el.querySelector(s);
    const msg = $('.ub-watch-msg'), go = $('.ub-watch-go'), email = $('.ub-email'), paid = $('.ub-paid:not(.ub-adults)'), cb = $('.ub-cancel-by'), adultsIn = $('.ub-adults');
    const say = (t, err = false) => { msg.textContent = t; msg.classList.toggle('ub-err', !!err); };
    const close = () => el.remove();
    $('.ub-close').addEventListener('click', close);
    $('.ub-cf-no').addEventListener('click', close);
    cb.addEventListener('change', () => { const r = $('.ub-cf-rule'); if (r) r.textContent = tidyText(cfRule(String(cb.value || '').trim())); });
    let sent = false;
    let savedEmail = '', changeBtn = null;
    storageGet('email', (saved) => {
      const s0 = String(saved || '').trim();
      if (sent || !EMAIL_RE.test(s0) || String(email.value || '').trim() || !el.isConnected) return;
      savedEmail = s0;
      email.style.display = 'none';
      changeBtn = document.createElement('button');
      changeBtn.type = 'button';
      changeBtn.className = 'ub-change-email ub-cf-change';
      changeBtn.textContent = T('changeEmail');
      changeBtn.addEventListener('click', () => {
        savedEmail = '';
        if (changeBtn) { changeBtn.remove(); changeBtn = null; }
        email.style.display = '';
        say('');
        try { email.focus(); } catch { }
      });
      go.after(changeBtn);
    });
    const submit = () => {
      if (sent) return;
      const e = savedEmail || String(email.value || '').trim();
      if (!EMAIL_RE.test(e)) { say(T('errEmail'), true); return; }
      const p = parseFloat(String(paid.value || '').replace(',', '.'));
      if (!Number.isFinite(p) || p <= 0 || p >= (PAID_MAX_CUR[d.currency] || 100000)) { say(T('errPaid'), true); return; }
      if (cb.validity && cb.validity.badInput) { say(T('errDate'), true); return; }
      const c = String(cb.value || '').trim();
      if (c) {
        if (!ISO_DAY.test(c)) { say(T('errDate'), true); return; }
        if (c < todayLocal()) { say(T('bookedEnded'), true); return; }
        if (c > d.checkIn) { say(T('bookedAfterCi'), true); return; }
      }
      let adults = d.adults;
      if (adultsIn) {
        adults = parseInt(String(adultsIn.value || ''), 10);
        if (!(adults >= 1 && adults <= 10)) { say(T('errAdults'), true); return; }
      }
      const watch = { email: e, hotel: d.hotel, checkIn: d.checkIn, checkOut: d.checkOut, adults, booked: true,
        paidNight: Math.round(p * 100) / 100, currency: d.currency, gl: d.gl, bookedOn: siteDisplayName(), src: 'confirm' };
      if (d.town) watch.loc = d.town;
      if (c) { watch.cancelBy = c; watch.remind = true; }
      sent = true;
      go.disabled = true;
      storageSet('email', e);
      say(T('settingUp'));
      try {
        chrome.runtime.sendMessage({ type: 'UNDERBOOK_WATCH', watch }, (r) => {
          const err = chrome.runtime.lastError;
          if (err || !r || !r.ok) {
            sent = false; go.disabled = false;
            const w = r && typeof r.werr === 'string' && r.werr.trim() ? werrText(r.werr.trim().slice(0, 200)) : '';
            say(w || T('watchFailed'), true);
            return;
          }
          const plan = cfPlan(c);
          say(r.already ? T('cfAlready')
            : c ? T(plan.r7 ? 'cfDone7' : plan.r1 ? 'cfDone1' : 'bookedDone', fmtDay(c))
              : T('bookedDoneCheckin'));
          [email, paid, cb, adultsIn].forEach((x) => { if (x) x.disabled = true; });
          go.style.display = 'none';
          $('.ub-cf-no').style.display = 'none';
          if (changeBtn) changeBtn.style.display = 'none';
        });
      } catch { sent = false; go.disabled = false; say(T('watchFailed'), true); }
    };
    go.addEventListener('click', submit);
    [email, paid, cb, adultsIn].forEach((x) => { if (x) x.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') submit(); }); });
    return el;
  }
  const CF_WHY = { cancelled: 'terms', nonrefundable: 'terms', deadline: 'terms', ambiguous: 'stay', dates: 'stay', currency: 'stay' };
  let cfStarted = false, cfMet = false, cfSilent = false;
  function maybeConfirmOffer(force) {
    const site = confirmSite();
    if (!site) return false;
    if (cfStarted && !force) return true;
    cfStarted = true;
    let tries = 0;
    const silent = (why) => { if (!force && !cfSilent) { cfSilent = true; tele(`confirm_silent:${why}`); } };
    const attempt = () => {
      if (confirmSite() !== site) return;
      if (gateOff()) { cfStarted = false; return; }
      if (!force && !cfMet) { cfMet = true; tele(`confirm_met:${site}`); }
      let r;
      try { r = readConfirmation(site); } catch { r = { stop: 'error' }; }
      if (r.data) {
        const key = cfKey(r.data);
        cfSeenRead((seen) => {
          if (gateOff()) { cfStarted = false; return; }
          if (seen[key] && !force) { silent('again'); return; }
          const first = !seen[key];
          seen[key] = r.data.checkOut;
          cfSeenWrite(seen);
          const el = renderConfirmOffer(r.data);
          if (first && el && el.isConnected) tele(`confirm_shown:${site}`);
        });
        return;
      }
      if (!r.stop && ++tries < 10) { setTimeout(attempt, 1000); return; }
      const lang = String(document.documentElement.getAttribute('lang') || '').trim();
      silent(r.stop ? CF_WHY[r.stop] || 'error' : lang && !/^en\b/i.test(lang) ? 'lang' : r.wait);
      if (force) renderTerminal(T('confirmNone'));
    };
    attempt();
    return true;
  }
  try { window.__underbookReadConfirmation = () => { const s = confirmSite(); return s ? readConfirmation(s) : null; }; window.__underbookConfirmSite = confirmSite; } catch { }
  let started = false;
  let nameAttempts = 0;
  let copyGen = -1;
  let dateAttempts = 0;
  let curWaits = 0;
  let retryTimer = null;
  const stopRetry = () => { if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; } };
  const retryIn1s = (fn) => { stopRetry(); retryTimer = setTimeout(() => { retryTimer = null; fn(); }, 1000); };
  const HEAD_LOOK_MS = 50, HEAD_LD_WAIT_MS = 250;
  let headWatch = null, headLook = null;
  function headWatchStop() {
    if (headWatch) { try { headWatch.disconnect(); } catch { } headWatch = null; }
    if (headLook) { clearTimeout(headLook); headLook = null; }
  }
  function headWatchStart() {
    if (headWatch || FORCE || !isAgodaHotelPage() || typeof MutationObserver !== 'function' || !document.head) return;
    let seen = '', ldWaited = false;
    const look = () => {
      headLook = null;
      if (started) { headWatchStop(); return; }
      if (!jsonLdHotelName() && !ldWaited) { ldWaited = true; headLook = setTimeout(look, HEAD_LD_WAIT_MS); return; }
      detect(true);
    };
    headWatch = new MutationObserver(() => {
      if (started) { headWatchStop(); return; }
      const og = document.querySelector('meta[property="og:title"]');
      const t = (og && og.content) || '';
      if (!t || t === seen || headLook) return;
      seen = t;
      headLook = setTimeout(look, HEAD_LOOK_MS);
    });
    try { headWatch.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ['content'] }); } catch { headWatch = null; }
  }
  let expLookTimer = null, expLooks = 0;
  function expLook() {
    if (FORCE || expLookTimer || expLooks >= 12 || !expediaFamilyDetail() || !detectDates().hold) return;
    expLooks++;
    expLookTimer = setTimeout(() => {
      expLookTimer = null;
      if (started) return;
      if (!detect(true)) expLook();
    }, 250);
  }
  function extraLooksStop() {
    headWatchStop();
    if (expLookTimer) { clearTimeout(expLookTimer); expLookTimer = null; }
  }
  try { window.__underbookHeadWatch = () => !!headWatch; window.__underbookPageStay = () => (expediaFamilyDetail() ? expediaPageStay() : null); } catch { }
  let lastExtract = null;
  let gen = 0;
  let lastComparedKey = null;
  let lastAnswer = null;
  let inflight = null;
  let dismissedKey = null;
  let noAnswer = null;
  let introFor = null;
  let onbCloseSent = false;
  const queryKey = (query) => `${(cleanHotelName(query.hotelName) || '').toLowerCase()}|${query.checkIn}|${query.checkOut}`;
  function start(query) {
    if (started) return;
    if (!gateRead || gateOff()) return;
    const nm = QUERY_NAME.get(query);
    if (nm && !nm.card && nm.via !== 'reused') stickyWrite(query);
    const key = queryKey(query);
    if (FORCE) quietKey = null;
    if (key === lastComparedKey) {
      started = true;
      if (dismissedKey === key) { if (tbResult && tbResult.key === key) toolbar(tbResult.state, tbResult.title); return; }
      if (quietKey === key) {
        if (inflight && inflight.key === key) { inflight.gen = gen; toolbar('checking', TB_TITLES.checking()); return; }
        if (!lastAnswer || lastAnswer.key !== key) return;
        if (noPriceAnswer(lastAnswer.res)) { quietAnswer(query, lastAnswer); return; }
        quietKey = null;
        quietSet(query, false);
      }
      if (inflight && inflight.key === key) { inflight.gen = gen; ndAutoTop(ensureBanner()); if (inflight.waiting) renderWaiting(); toolbar('checking', TB_TITLES.checking()); return; }
      if (lastAnswer && lastAnswer.key === key && !document.getElementById('underbook-banner')) {
        const first = !lastAnswer.shown;
        lastAnswer.shown = true;
        renderResult(query, lastAnswer.res, !first);
        return;
      }
      if (!noAnswer || noAnswer.key !== key) return;
      if (!FORCE) {
        if (!document.getElementById('underbook-banner')) { const first = !noAnswer.shown; noAnswer.shown = true; renderNoAnswer(query, !first); }
        return;
      }
      noAnswer = null;
    }
    started = true;
    lastComparedKey = key;
    quietKey = !FORCE && !document.getElementById('underbook-banner') && quietHas(query) ? key : null;
    if (nm && nm.via === 'reused') tele('name_reused');
    else if (nm && nm.via === 'fallback') tele('name_fallback');
    if (introFor === 'pending') introFor = key;
    const req = { key, gen, waiting: false };
    inflight = req;
    ulog('[Underbook] query:', query);
    if (quietKey !== key) ndAutoTop(ensureBanner());
    toolbar('checking', TB_TITLES.checking());
    noteSiteCompare();
    let answered = false;
    let back = false;
    let giveUp = null;
    const noAnswerCard = () => {
      noAnswer = { key, shown: false };
      if (dismissedKey === key || quietKey === key) { toolbarBase(); return; }
      noAnswer.shown = true;
      renderNoAnswer(query);
    };
    const safety = setTimeout(() => {
      if (back) return;
      req.waiting = true;
      giveUp = setTimeout(() => {
        if (inflight === req) inflight = null;
        if (back) return;
        back = true;
        if (answered || req.gen !== gen) { if (lastComparedKey === key) noAnswer = { key, shown: false }; return; }
        answered = true;
        noAnswerCard();
      }, waitMs('more', WAIT_MORE_MS));
      if (answered || req.gen !== gen || dismissedKey === key || quietKey === key) return;
      renderWaiting();
    }, waitMs('still', STILL_CHECKING_MS));
    try {
      chrome.runtime.sendMessage({ type: 'UNDERBOOK_COMPARE', query }, (res) => {
        const failed = !!chrome.runtime.lastError || noWorkerAnswer(res);
        back = true;
        clearTimeout(safety); clearTimeout(giveUp);
        if (inflight === req) inflight = null;
        if (!failed) lastAnswer = { key, res, shown: false };
        if (!failed && noAnswer && noAnswer.key === key) noAnswer = null;
        if (answered || req.gen !== gen) {
          if (failed && !answered && lastComparedKey === key) noAnswer = { key, shown: false };
          return;
        }
        answered = true;
        if (failed) { noAnswerCard(); return; }
        const none = noPriceAnswer(res);
        if (none && quietKey === key && lastAnswer) { quietAnswer(query, lastAnswer); return; }
        quietKey = null;
        if (!none && quietHas(query)) quietSet(query, false);
        if (lastAnswer && lastAnswer.res === res) lastAnswer.shown = true;
        renderResult(query, res);
      });
    } catch {
      if (inflight === req) inflight = null;
      if (answered || req.gen !== gen) return;
      answered = true;
      clearTimeout(safety);
      noAnswerCard();
    }
  }
  function checkAgain(query) {
    noAnswer = null;
    started = false;
    lastComparedKey = null;
    const el = document.getElementById('underbook-banner');
    if (el) setMarkup(el.querySelector('.ub-body'), checkingBody());
    start(query);
  }
  function runCompare() {
    const query = extractQuery();
    const lateCurrency = /^(cloudbeds|siteminder|synxis|simplebooking)$/.test(enginePage() || '') || (chainPage() === 'accor-hotel' && /^\/booking\//i.test(location.pathname));
    if (query && !FORCE && lateCurrency && !pageCurrency(true) && curWaits < 3) { curWaits++; retryIn1s(runCompare); return; }
    if (query) { start(query); return; }
    if (++dateAttempts < (FORCE ? 3 : 8)) { retryIn1s(runCompare); return; }
    if (FORCE && !getHotelName(false)) { tele('toolbar_nohotel'); renderNoHotel(noStayMessage(), nameCopy); return; }
    if (!FORCE && detectDates().hold) return;
    renderNoDates();
  }
  const LAST_STAY_DAYS = 21;
  const ND_MAX_NIGHTS = 30;
  const ND_MAX_ADULTS = 6;
  let ndKey = null;
  const isoPlus = (iso, n) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
  function lastStay(cb, name = '') {
    storageGet('seen', (raw) => {
      let m = null;
      try { m = raw ? JSON.parse(raw) : null; } catch { m = null; }
      if (!m || typeof m !== 'object') { cb(null, null); return; }
      const now = Date.now(), today = todayLocal();
      const fold = (x) => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim();
      const want = fold(name);
      let best = null, here = null;
      for (const [k, v] of Object.entries(m)) {
        if (!v || typeof v.t !== 'number' || v.t > now + 60000 || now - v.t > LAST_STAY_DAYS * 86400000) continue;
        const p = String(k).split('|');
        if (p.length < 5) continue;
        const adults = parseInt(p[p.length - 2], 10), co = p[p.length - 3], ci = p[p.length - 4];
        if (!ISO_DAY.test(ci) || !ISO_DAY.test(co) || ci < today || co <= ci) continue;
        if (!(adults >= 1 && adults <= 30)) continue;
        const n = Math.round((Date.parse(co + 'T00:00:00Z') - Date.parse(ci + 'T00:00:00Z')) / 86400000);
        if (n < 1 || n > ND_MAX_NIGHTS) continue;
        if (!best || v.t > best.t) best = { ci, co, adults, t: v.t };
        if (want && now - v.t <= ND_AUTO_MS && fold(p.slice(0, p.length - 4).join('|')) === want && (!here || v.t > here.t)) here = { ci, co, adults, t: v.t };
      }
      const out = (x) => (x ? { ci: x.ci, co: x.co, adults: x.adults } : null);
      cb(out(best), out(here));
    });
  }
  const ND_AUTO_MS = 24 * 3600 * 1000;
  let ndAuto = null;
  let ndAutoOff = null;
  function ndAutoRun(stay, other) {
    const query = extractQuery(stay);
    if (!query) return false;
    const key = queryKey(query);
    const again = key === lastComparedKey;
    ndAuto = { key, ci: stay.ci, co: stay.co, adults: query.adults, other: !!other };
    ndKey = key;
    if (!again) { tele('nodates_auto'); noAnswer = null; dismissedKey = null; }
    start(query);
    return true;
  }
  function ndAutoTop(el) {
    try {
      if (!el || !ndAuto || lastComparedKey !== ndAuto.key) return;
      const body = el.querySelector('.ub-body');
      if (!body || body.querySelector(':scope > .ub-nd-auto')) return;
      const line = document.createElement('p');
      line.className = 'ub-nd-auto';
      const say = document.createElement('span');
      say.className = 'ub-nd-auto-text';
      say.textContent = tidyText(T(ndAuto.other ? 'ndAutoLast' : 'ndAuto', stayDates(ndAuto.ci, ndAuto.co), P('nAdults', ndAuto.adults)));
      const change = document.createElement('button');
      change.type = 'button';
      change.className = 'ub-nd-change';
      change.textContent = T('ndChange');
      change.addEventListener('click', ndAutoChange);
      line.append(say, change);
      body.insertBefore(line, body.firstChild);
    } catch { }
  }
  function ndAutoChange() {
    tele('nodates_auto_change');
    ndAutoOff = location.pathname;
    ndAuto = null; ndKey = null;
    gen++; started = false; inflight = null; lastComparedKey = null; noAnswer = null; dismissedKey = null;
    toolbarBase();
    renderNoDates({ auto: false });
  }
  function renderNoDates(nd = {}) {
    const myGen = gen;
    const name = getHotelName(FORCE);
    lastStay((last, here) => {
      if (myGen !== gen || started) return;
      if ((here || last) && nd.auto !== false && ndAutoOff !== location.pathname && ndAutoRun(here || last, !here)) return;
      const el = ensureBanner();
      const body = el.querySelector('.ub-body');
      const today = todayLocal();
      const party = adultsOf(pageAdultsRaw()) || (last && last.adults) || 2;
      const opts = Array.from({ length: ND_MAX_ADULTS }, (_, i) => i + 1)
        .map((n) => html`<option value="${n}"${n === Math.min(party, ND_MAX_ADULTS) ? { selected: true } : ''}>${n}</option>`);
      setMarkup(body, html`
        <p class="ub-headline ub-quiet">${H('noDates')}</p>
        <div class="ub-nd">
          <p class="ub-nd-lead">${H('ndLead')}</p>
          <div class="ub-nd-dates">
            <label class="ub-nd-field"><span class="ub-nd-lbl">${H('ndIn')}</span><input class="ub-nd-date ub-nd-in" type="date" min="${today}"></label>
            <label class="ub-nd-field"><span class="ub-nd-lbl">${H('ndOut')}</span><input class="ub-nd-date ub-nd-out" type="date" min="${isoPlus(today, 1)}"></label>
          </div>
          <div class="ub-nd-row">
            <label class="ub-nd-field ub-nd-party"><span class="ub-nd-lbl">${H('adultsLabel')}</span><select class="ub-nd-adults">${opts}</select></label>
            <button class="ub-nd-go ub-nd-typed" type="button">${H('ndGo')}</button>
          </div>
          <p class="ub-nd-err" role="alert"></p>
        </div>`);
      tidyGaps(body);
      tele('nodates_shown');
      const known = !FORCE && isKnownHotelDetailUrl() && !jsonLdHotelName();
      if (known) tele('nodates_known');
      tele(`nodates_site:${cardSite()}`);
      const err = body.querySelector('.ub-nd-err');
      const inEl = body.querySelector('.ub-nd-in'), outEl = body.querySelector('.ub-nd-out');
      inEl.addEventListener('change', () => { if (ISO_DAY.test(inEl.value)) outEl.min = isoPlus(inEl.value, 1); err.textContent = ''; });
      outEl.addEventListener('change', () => { err.textContent = ''; });
      const go = (stay) => {
        if (myGen !== gen || started) return;
        const query = extractQuery(stay);
        if (!query) { err.textContent = T('ndErrName'); return; }
        tele('nodates_check_typed');
        if (known) tele('nodates_known_check');
        ndKey = queryKey(query);
        noAnswer = null; lastComparedKey = null; dismissedKey = null;
        setMarkup(body, checkingBody());
        start(query);
      };
      body.querySelector('.ub-nd-typed').addEventListener('click', () => {
        const ci = inEl.value, co = outEl.value, now = todayLocal();
        const adults = parseInt(body.querySelector('.ub-nd-adults').value, 10) || 2;
        const msg = !ISO_DAY.test(ci) || !ISO_DAY.test(co) ? T('ndErrDates')
          : ci < now ? T('ndErrPast')
            : co <= ci ? T('ndErrOrder')
              : Math.round((Date.parse(co + 'T00:00:00Z') - Date.parse(ci + 'T00:00:00Z')) / 86400000) > ND_MAX_NIGHTS ? T('ndErrLong', String(ND_MAX_NIGHTS))
                : '';
        if (msg) { err.textContent = msg; return; }
        go({ ci, co, adults: Math.min(Math.max(adults, 1), ND_MAX_ADULTS) });
      });
    }, name);
  }
  function welcomeTry() {
    return /[?&]ubtry=1(&|$)/.test(location.search) || /^#(?:[^#]*&)?ubtry=1(&|$)/.test(location.hash);
  }
  function onHotelDetected() {
    if (FORCE && !getHotelName(false)) { runCompare(); return; }
    storageGet('onboarded', (seen) => {
      if (seen) { runCompare(); return; }
      storageSet('onboarded', '1');
      if (welcomeTry()) { tele('onb_skip_try'); runCompare(); return; }
      introFor = 'pending';
      tele('onb_shown');
      runCompare();
    });
  }
  function detect(extra = false) {
    if (gateRead && !gateOff()) afterPressLook();
    if (started) return false;
    if (!gateRead || gateOff()) return false;
    if (maybeConfirmOffer(FORCE)) return;
    if (isVetoedSurface() || isBookingNonDetail() || isAgodaNonDetail() || isPurchaseStepUrl() || isHotelListPage() || isBookingHomePage()) {
      if (FORCE) { tele('toolbar_nohotel'); renderNoHotel(noHotelMessage(), false); }
      else maybeListTip();
      return;
    }
    const name = getHotelName(FORCE);
    if (name) {
      const { ci, co, hold, zero } = detectDates();
      if (FORCE || (!hold && (jsonLdHotelName() || isKnownHotelDetailUrl() || (ci && co)))) { extraLooksStop(); stopRetry(); onHotelDetected(); return true; }
      if (zero) copyGen = gen;
    } else if (nameCopy || notHotel) {
      const d = detectDates();
      if (FORCE || (!d.hold && (jsonLdHotelName() || isKnownHotelDetailUrl() || (d.ci && d.co)))) copyGen = gen;
    }
    if (extra) return false;
    headWatchStart();
    expLook();
    if (++nameAttempts < (FORCE ? 3 : 8)) { retryIn1s(detect); return false; }
    extraLooksStop();
    if (copyGen === gen) { copyGen = -1; tele('name_refused'); }
    if (FORCE) { tele('toolbar_nohotel'); renderNoHotel(noHotelMessage(), nameCopy); }
    return false;
  }
  function againWay() { return 'choose'; }
  const AGAIN_KEYS = {
    noHotel: { click: 'noHotelClick', choose: 'noHotelChoose', android: 'noHotelAndroid' },
    noStay: { click: 'noStayClick', choose: 'noStayChoose', android: 'noStayAndroid' },
  };
  const againText = (kind) => T(AGAIN_KEYS[kind][againWay()] || AGAIN_KEYS[kind].click);
  function noHotelMessage() {
    const site = bookingSite();
    return site ? T('noHotelSite', site) : againText('noHotel');
  }
  function noStayMessage() {
    return bookingSite() ? noHotelMessage() : againText('noStay');
  }
  const TBX_BK_LANG = { de: 'de', es: 'es', fr: 'fr', it: 'it', ja: 'ja', ko: 'ko', nl: 'nl', pl: 'pl', 'pt-BR': 'pt-br', 'pt-PT': 'pt-pt',
    sv: 'sv', tr: 'tr', id: 'id', vi: 'vi', 'zh-CN': 'zh-cn', 'zh-TW': 'zh-tw' };
  function tbxHere() {
    try {
      const h = String(location.hostname || '').toLowerCase();
      if (/(^|\.)underbook\.co$/.test(h)) return false;
      if (BOOKING_SITES.some(([re]) => re.test(h))) return false;
      return !enginePage() && !isPurchaseStepUrl();
    } catch { return false; }
  }
  function tbxUrl(site, place, ci, co) {
    const qs = (o) => Object.keys(o).map((k) => `${k}=${encodeURIComponent(o[k])}`).join('&');
    if (site === 'expedia') return `https://www.expedia.com/Hotel-Search?${qs({ destination: place, startDate: ci, endDate: co, adults: 2, rooms: 1 })}`;
    const lang = TBX_BK_LANG[cardLang()];
    return `https://www.booking.com/searchresults.html?${qs({ ss: place, checkin: ci, checkout: co, group_adults: 2, no_rooms: 1, group_children: 0 })}${lang ? `&lang=${lang}` : ''}`;
  }
  function renderNoHotel(message, pageCopy) {
    renderTerminal(message);
    if (pageCopy || !tbxHere()) return;
    const myGen = gen;
    lastStay((last) => {
      const el = document.getElementById('underbook-banner');
      const body = el && el.querySelector('.ub-body');
      if (myGen !== gen || !body || body.querySelector('.ub-tbx')) return;
      const today = todayLocal();
      const pre = last && last.ci >= today ? last : null;
      const box = document.createElement('div');
      box.className = 'ub-nd ub-tbx';
      setMarkup(box, html`
          <p class="ub-tbx-head">${H('tbxHead')}</p>
          <p class="ub-nd-lead">${H('tbxWhat')}</p>
          <label class="ub-nd-field"><span class="ub-nd-lbl">${H('tbxPlace')}</span><input class="ub-tbx-place" type="text" maxlength="120" autocomplete="off" enterkeyhint="search" placeholder="${T('tbxPlaceHint')}"></label>
          <div class="ub-nd-dates">
            <label class="ub-nd-field"><span class="ub-nd-lbl">${H('ndIn')}</span><input class="ub-nd-date ub-tbx-in" type="date" min="${today}"${pre ? { value: txt(pre.ci) } : ''}></label>
            <label class="ub-nd-field"><span class="ub-nd-lbl">${H('ndOut')}</span><input class="ub-nd-date ub-tbx-out" type="date" min="${isoPlus(pre ? pre.ci : today, 1)}"${pre ? { value: txt(pre.co) } : ''}></label>
          </div>
          ${pre ? html`<p class="ub-nd-why ub-tbx-why">${H('ndWhy')}</p>` : ''}
          <div class="ub-tbx-go">
            <a class="ub-nd-go ub-tbx-site" data-site="booking" href="https://www.booking.com/" target="_blank" rel="noopener noreferrer">${H('tbxBooking')}</a>
            <a class="ub-nd-go ub-secondary ub-tbx-site" data-site="expedia" href="https://www.expedia.com/" target="_blank" rel="noopener noreferrer">${H('tbxExpedia')}</a>
          </div>
          <p class="ub-nd-why ub-tbx-note">${H('tbxNote')}</p>
          <p class="ub-nd-err" role="alert"></p>`);
      body.appendChild(box);
      tidyGaps(body);
      tele('toolbar_box');
      const place = box.querySelector('.ub-tbx-place'), inEl = box.querySelector('.ub-tbx-in'), outEl = box.querySelector('.ub-tbx-out');
      const err = box.querySelector('.ub-nd-err');
      const links = box.querySelectorAll('.ub-tbx-site');
      const placeOf = () => String(place.value || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      const update = () => {
        const p = placeOf(), ci = inEl.value, co = outEl.value;
        const good = p && ISO_DAY.test(ci) && ISO_DAY.test(co) && co > ci;
        links.forEach((a) => { const s = a.getAttribute('data-site'); a.href = good ? tbxUrl(s, p, ci, co) : (s === 'expedia' ? 'https://www.expedia.com/' : 'https://www.booking.com/'); });
      };
      inEl.addEventListener('change', () => {
        err.textContent = '';
        if (ISO_DAY.test(inEl.value)) {
          outEl.min = isoPlus(inEl.value, 1);
          if (!ISO_DAY.test(outEl.value) || outEl.value <= inEl.value) outEl.value = isoPlus(inEl.value, 1);
        }
        update();
      });
      outEl.addEventListener('change', () => { err.textContent = ''; update(); });
      place.addEventListener('input', () => { err.textContent = ''; update(); });
      update();
      let sent = false;
      links.forEach((a) => a.addEventListener('click', (e) => {
        const p = placeOf(), ci = inEl.value, co = outEl.value, now = todayLocal();
        const msg = !p ? T('tbxErrPlace')
          : !ISO_DAY.test(ci) || !ISO_DAY.test(co) ? T('ndErrDates')
            : ci < now ? T('ndErrPast')
              : co <= ci ? T('ndErrOrder')
                : Math.round((Date.parse(co + 'T00:00:00Z') - Date.parse(ci + 'T00:00:00Z')) / 86400000) > ND_MAX_NIGHTS ? T('ndErrLong', String(ND_MAX_NIGHTS))
                  : '';
        if (msg) {
          e.preventDefault();
          err.textContent = msg;
          try { (!p ? place : !ISO_DAY.test(ci) || ci < now ? inEl : outEl).focus(); } catch { }
          return;
        }
        err.textContent = '';
        a.href = tbxUrl(a.getAttribute('data-site'), p, ci, co);
        if (!sent) { sent = true; tele('toolbar_trip'); }
      }));
      [place, inEl, outEl].forEach((f) => f.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' || e.isComposing) return;
        e.preventDefault();
        box.querySelector('.ub-tbx-site[data-site="booking"]').click();
      }));
    });
  }
  let gatePause = null;
  let gateSites = [];
  let gateOffSeen = false;
  let gateRead = false;
  let booted = false;
  function siteKey() {
    try { return String(location.hostname || '').toLowerCase().replace(/\.$/, '').replace(/^www\./, ''); } catch { return ''; }
  }
  function siteList(v) {
    let a = v;
    if (typeof a === 'string') { try { a = JSON.parse(a); } catch { a = []; } }
    return Array.isArray(a) ? a.filter((h) => typeof h === 'string' && /^[a-z0-9.-]{1,253}$/.test(h)).slice(0, 200) : [];
  }
  function pauseOf(v) {
    let p = v;
    if (typeof p === 'string') { try { p = JSON.parse(p); } catch { p = null; } }
    return p && typeof p === 'object' ? p : null;
  }
  const siteCovers = (h, s) => h === s || h.endsWith(`.${s}`);
  function siteIsOff() { const h = siteKey(); return !!h && gateSites.some((s) => siteCovers(h, s)); }
  function pausedNow() {
    const p = gatePause;
    return !!p && (!(Number(p.until) > 0) || Number(p.until) > Date.now());
  }
  function gateOff() { return pausedNow() || siteIsOff(); }
  function pauseEnd() {
    const u = Number(gatePause && gatePause.until);
    if (!(u > 0)) return '';
    try { return new Date(u).toLocaleString(uiDateLocale(), { weekday: 'short', hour: 'numeric', minute: '2-digit' }); } catch { return new Date(u).toISOString(); }
  }
  function gateTitle() {
    if (pausedNow()) { const end = pauseEnd(); return end ? T('tbPausedUntil', end) : T('tbPaused'); }
    return T('tbSiteOff', siteKey());
  }
  function gateIcon() {
    if (pausedNow()) { if (tbSent) toolbar('paused', gateTitle()); return; }
    if (siteIsOff()) toolbar('siteoff', gateTitle());
  }
  function gateStop() {
    gen++; started = false; nameAttempts = 0; dateAttempts = 0; curWaits = 0; stopRetry(); extraLooksStop(); expLooks = 0;
    if (reRunTimer) { clearTimeout(reRunTimer); reRunTimer = null; }
    const b = document.getElementById('underbook-banner');
    if (b) { if (b.hasAttribute('data-ub-gate')) renderGate({ undo: b.getAttribute('data-ub-gate') === 'undo' }); else b.remove(); }
    const tip = document.getElementById('underbook-tip');
    if (tip) tip.remove();
    gateIcon();
  }
  function gateResume() {
    if (!booted) { boot(); return; }
    ubMaybeReRun('resume', 250);
  }
  function gateCheck() {
    const off = gateOff();
    if (off === gateOffSeen) { if (off) gateIcon(); return; }
    gateOffSeen = off;
    if (off) gateStop(); else gateResume();
  }
  function renderGate(o = {}) {
    const old = document.getElementById('underbook-banner');
    if (old && !old.hasAttribute('data-ub-gate')) old.remove();
    const el = ensureBanner();
    el.setAttribute('data-ub-gate', o.undo ? 'undo' : '1');
    el.querySelectorAll('.ub-intro, .ub-more, .ub-menu, .ub-usage').forEach((x) => x.remove());
    const paused = pausedNow(), host = siteKey(), end = pauseEnd();
    const body = el.querySelector('.ub-body');
    body.textContent = '';
    const p = document.createElement('p');
    p.className = 'ub-headline ub-quiet ub-gate-msg';
    p.setAttribute('role', 'status');
    p.textContent = tidyText(paused ? (end ? T('gatePausedUntil', end) : T('gatePaused')) : T('gateSiteOff', host));
    body.appendChild(p);
    const row = document.createElement('div');
    row.className = 'ub-gate-go';
    const btn = (cls, text, fn) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ub-nd-go ${cls}`;
      b.textContent = text;
      b.addEventListener('click', fn);
      row.appendChild(b);
    };
    if (o.undo && !paused) btn('ub-secondary ub-gate-undo', T('undo'), () => gateTurnOn({ undo: true }));
    else btn('ub-gate-on', paused ? T('gateResume') : T('gateSiteOn', host), () => gateTurnOn());
    btn('ub-secondary ub-gate-settings', T('menuSettings'), openSettingsPage);
    body.appendChild(row);
    gateIcon();
    return el;
  }
  function gateTurnOn(o = {}) {
    if (pausedNow()) { gatePause = null; storageSet('pause', null); }
    const host = siteKey();
    if (siteIsOff()) { gateSites = gateSites.filter((s) => !siteCovers(host, s)); storageSet('off_sites', gateSites); }
    gateOffSeen = false;
    const b = document.getElementById('underbook-banner');
    if (b) b.remove();
    if (o.undo) { dismissedKey = null; if (!booted) boot(); else ubMaybeReRun('undo', 0); return; }
    if (!booted) { FORCE = true; boot(); return; }
    window.__underbookRun();
  }
  function siteOffFromCard(el) {
    const host = siteKey();
    if (!host) return;
    cardCloseCounts(el);
    gateSites = [host, ...gateSites.filter((s) => s !== host)].slice(0, 200);
    storageSet('off_sites', gateSites);
    gateOffSeen = true;
    gateStop();
    renderGate({ undo: true });
  }
  function cardCloseCounts(el) {
    if (el.querySelector('.ub-intro') && !onbCloseSent) { onbCloseSent = true; tele('onb_close'); }
    cardClosed(el);
    tele('dismissed'); dismissedKey = lastComparedKey;
  }
  function openSettingsPage() {
    try {
      const p = chrome.runtime.sendMessage({ type: 'UNDERBOOK_OPTIONS' });
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch { }
  }
  function menuWire(el) {
    try {
      const btn = el.querySelector('.ub-more');
      if (!btn) return;
      btn.addEventListener('click', () => { if (el.querySelector('.ub-menu')) menuClose(el, false); else menuOpen(el); placeCard(el); });
    } catch { }
  }
  function menuOpen(el) {
    const head = el.querySelector('.ub-head'), btn = el.querySelector('.ub-more');
    if (!head || !btn || el.querySelector('.ub-menu')) return;
    const menu = document.createElement('div');
    menu.className = 'ub-menu';
    menu.id = 'underbook-menu';
    menu.setAttribute('role', 'group');
    menu.setAttribute('aria-label', T('menuMore'));
    const item = (act, text) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ub-menu-item';
      b.setAttribute('data-act', act);
      b.textContent = text;
      menu.appendChild(b);
    };
    const host = siteKey();
    if (host) item('off', T('menuSiteOff', host));
    item('settings', T('menuSettings'));
    menu.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); menuClose(el, true); } });
    menu.addEventListener('click', (e) => {
      const b = e.target && e.target.closest ? e.target.closest('.ub-menu-item') : null;
      if (!b) return;
      const act = b.getAttribute('data-act');
      menuClose(el, false);
      if (act === 'off') siteOffFromCard(el); else openSettingsPage();
    });
    head.insertAdjacentElement('afterend', menu);
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', 'underbook-menu');
    const f = menu.querySelector('.ub-menu-item');
    if (f) f.focus();
  }
  function menuClose(el, focus) {
    const menu = el && el.querySelector('.ub-menu'), btn = el && el.querySelector('.ub-more');
    if (!menu) return;
    menu.remove();
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-controls');
      if (focus) { try { btn.focus(); } catch { } }
    }
  }
  function langApply(lang, pack) {
    let v = '';
    try { v = String(chrome.runtime.getManifest().version || ''); } catch { v = ''; }
    const ok = !!lang && !!pack && typeof pack === 'object' && pack.l === lang && !!pack.m && typeof pack.m === 'object' && (!v || pack.v === v);
    langOvr = ok ? pack.m : null;
    cardLangSeen = null;
  }
  function gateLoad(cb) {
    storageGet('pause', (p) => {
      gatePause = pauseOf(p);
      if (gatePause && !pausedNow()) { gatePause = null; storageSet('pause', null); }
      storageGet('off_sites', (s) => {
        gateSites = siteList(s);
        storageGet('none_quiet', (q) => {
          quietLoad(q);
          storageGet('lang', (l) => {
            if (!l) { gateRead = true; cb(); return; }
            storageGet('lang_pack', (pk) => { langApply(l, pk); gateRead = true; cb(); });
          });
        });
      });
    });
  }
  function boot() {
    if (booted) return;
    booted = true;
    dailyPing();
    if (FORCE) tele('toolbar_run');
    toolbarBase();
    detect();
  }
  try {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((ch, area) => {
        if (area !== 'local' || !ch) return;
        if (ch.ub_lang || ch.ub_lang_pack) storageGet('lang', (l) => storageGet('lang_pack', (pk) => langApply(l, pk)));
        if (ch.ub_none_quiet) quietList = quietRead(ch.ub_none_quiet.newValue);
        if (!ch.ub_pause && !ch.ub_off_sites) return;
        if (ch.ub_pause) gatePause = pauseOf(ch.ub_pause.newValue);
        if (ch.ub_off_sites) gateSites = siteList(ch.ub_off_sites.newValue);
        if (gateRead) gateCheck();
      });
    }
  } catch { }
  try { window.__underbookGate = () => ({ paused: pausedNow(), siteOff: siteIsOff(), site: siteKey(), booted, lang: langOvr ? cardLang() : null }); } catch { }
  try { window.__underbookDetectLocale = detectLocale; window.__underbookNavLocale = navLocale; } catch { }
  try { window.__underbookTermsLine = (...a) => { const d = document.createElement('div'); addMarkup(d, termsLineHTML(...a)); return d.innerHTML; }; } catch { }
  try { window.__underbookPageCopy = pageCopyName; } catch { }
  try { window.__underbookListing = (s) => LISTING_INTL.test(String(s || '')); } catch { }
  try { window.__underbookNoHotelName = noHotelName; } catch { }
  try { window.__underbookNameHead = (s) => nameHead(s); window.__underbookTitleTail = (s) => cutTitleTail(s); window.__underbookCleanName = (s) => cleanHotelName(s); } catch { }
  try {
    window.__underbookRun = function () {
      if (!gateRead) { FORCE = true; return; }
      if (gateOff()) { smallPref = false; FORCE = true; renderGate(); return; }
      if (!booted) { FORCE = true; boot(); return; }
      gen++; started = false; nameAttempts = 0; dateAttempts = 0; curWaits = 0; FORCE = true; stopRetry(); extraLooksStop(); expLooks = 0;
      ndKey = null; ndAuto = null;
      dismissedKey = null;
      quietKey = null;
      smallPref = false;
      tele('toolbar_run');
      const b = document.getElementById('underbook-banner');
      if (b) b.remove();
      detect();
    };
  } catch { }
  let ubLastUrl = location.href;
  let ubLastTitle = (document.querySelector('meta[property="og:title"]') || {}).content || '';
  let ubLastStay = expediaStayKey();
  let reRunTimer = null;
  function ubMaybeReRun(reason, wait = 700) {
    gen++;
    started = false; nameAttempts = 0; dateAttempts = 0; curWaits = 0; FORCE = false; stopRetry(); extraLooksStop(); expLooks = 0;
    ndKey = null; ndAuto = null;
    const b = document.getElementById('underbook-banner');
    if (b) b.remove();
    toolbarBase();
    ulog('[Underbook] re-detect on', reason);
    if (reRunTimer) clearTimeout(reRunTimer);
    reRunTimer = setTimeout(() => { reRunTimer = null; detect(); }, wait);
  }
  const keyHotel = (k) => String(k || '').split('|').slice(0, -2).join('|');
  const newDatesOnly = (key) => key !== null && lastComparedKey !== null && key !== lastComparedKey && keyHotel(key) === keyHotel(lastComparedKey);
  function ubPollTick() {
    const ogt = (document.querySelector('meta[property="og:title"]') || {}).content || '';
    const urlChanged = location.href !== ubLastUrl;
    const titleChanged = ogt && ogt !== ubLastTitle;
    const stay = expediaStayKey();
    const stayChanged = stay !== ubLastStay;
    if (!urlChanged && !titleChanged && !stayChanged) return null;
    if (cfStarted && confirmSite()) { ubLastUrl = location.href; if (ogt) ubLastTitle = ogt; ubLastStay = stay; return null; }
    if (!urlChanged && !started && (headLook || expLookTimer)) { if (ogt) ubLastTitle = ogt; ubLastStay = stay; return null; }
    const key = resolvedKey();
    if (key !== null && key === lastComparedKey) {
      ubLastUrl = location.href; if (ogt) ubLastTitle = ogt; ubLastStay = stay;
      return null;
    }
    if (key === null && !urlChanged) return null;
    ubLastUrl = location.href; if (ogt) ubLastTitle = ogt; ubLastStay = stay;
    const why = urlChanged ? 'url-change' : titleChanged ? 'title-change' : 'dates-change';
    ubMaybeReRun(why, newDatesOnly(key) ? 250 : 700);
    return why;
  }
  try {
    setInterval(ubPollTick, 1200);
    window.addEventListener('popstate', () => { if (location.href !== ubLastUrl) { ubLastUrl = location.href; const k = resolvedKey(); if (k !== lastComparedKey) ubMaybeReRun('popstate', newDatesOnly(k) ? 250 : 700); } });
    if (window.navigation && typeof window.navigation.addEventListener === 'function') {
      window.navigation.addEventListener('currententrychange', () => { setTimeout(ubPollTick, 0); });
    }
  } catch { }
  try {
    window.__underbookPollTick = ubPollTick;
    window.__underbookLastKey = () => lastComparedKey;
  } catch { }
  gateLoad(() => {
    gateOffSeen = gateOff();
    if (!gateOffSeen) { boot(); return; }
    gateIcon();
    if (FORCE) renderGate();
  });
})();
