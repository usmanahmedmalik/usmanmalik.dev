"use strict";
const KEY = "station-shipping-demo-v1",
  LANG_KEY = "station-language",
  SESSION_KEY = "station-session",
  ATTENDANCE_SESSION_KEY = "station-attendance-session",
  LOCATION_KEY = "station-demo-location";
// Read prior demo records once without changing assignments or recorded times.
const LEGACY_KEYS = {
  [KEY]: "bonway-station-demo-v1",
  [LANG_KEY]: "bonway-language",
  [SESSION_KEY]: "bonway-session",
  [ATTENDANCE_SESSION_KEY]: "bonway-attendance-session",
  [LOCATION_KEY]: "bonway-demo-location",
};
const dictionary = {
  routeLabel: ["Route", "Rutt"],
  scrollWeek: ["Scroll sideways to see all five days.", "Bläddra i sidled för att se alla fem dagar."],
  plannedDays: ["days with planned work", "dagar med planerat arbete"],
  planner: ["Weekly planner", "Veckoplanering"],
  plannerSub: ["Plan the team by route, Monday to Friday. Select a staff row to edit it.", "Planera teamet per rutt, måndag till fredag. Välj en personalrad för att ändra den."],
  weekOf: ["Week starting", "Vecka som börjar"],
  previousWeek: ["Previous week", "Föregående vecka"],
  nextWeek: ["Next week", "Nästa vecka"],
  currentWeek: ["This week", "Denna vecka"],
  staffRow: ["Staff row", "Personalrad"],
  emptySlot: ["Unassigned", "Ej tilldelad"],
  editStaff: ["Edit staff", "Ändra personal"],
  planSaved: ["Weekly plan saved", "Veckoplaneringen sparades"],
  planConflict: ["This employee is already planned in another row on this date. Remove that assignment first.", "Medarbetaren är redan planerad på en annan rad detta datum. Ta bort den tilldelningen först."],
  planEditHelp: ["Select one or more employees. Leave all unchecked to keep this row empty.", "Välj en eller flera medarbetare. Avmarkera alla för att lämna raden tom."],
  planNote: ["Planning note", "Planeringsanteckning"],
  planNoteHint: ["Optional handover or change…", "Valfri överlämning eller ändring…"],
  useDay: ["Use for daily work", "Använd för dagens arbete"],
  activatePlan: ["Use this day’s plan?", "Använd denna dags planering?"],
  activateHelp: ["The four planned routes become the scanning assignments for the selected work date. Progress is kept separately for each work date. Other shipping areas keep their current assignments. Changes to the planner take effect in daily work when you apply the day again.", "De fyra planerade rutterna blir skanningstilldelningar för valt arbetsdatum. Status sparas separat för varje arbetsdatum. Övriga utlastningsområden behåller sina tilldelningar. Ändringar i planeringen börjar gälla när du använder dagen igen."],
  planApplied: ["Daily work updated from the plan", "Dagens arbete uppdaterades från planeringen"],
  workDate: ["Work date", "Arbetsdatum"],
  activeWork: ["Current daily work", "Aktuellt dagsarbete"],
  planSample: ["Fictional team · sample rota", "Fiktivt team · exempelschema"],
  planEmptyWeek: ["This week has no assignments yet. Select a row to start planning.", "Denna vecka har inga tilldelningar ännu. Välj en rad för att börja planera."],
  myPlan: ["My weekly plan", "Min veckoplanering"],
  planReadOnly: ["Your planned routes for the week. Your manager updates the plan.", "Dina planerade rutter under veckan. Din arbetsledare uppdaterar planeringen."],
  noPlannedWork: ["No planned route", "Ingen planerad rutt"],
  printPlan: ["Print week", "Skriv ut veckan"],
  planFill: ["staff rows filled", "personalrader bemannade"],
  planStatus: ["Planning and scanning are separate. Apply a day to update daily work.", "Planering och skanning är separata. Använd en dag för att uppdatera dagsarbetet."],

  teamMembersLabel: ["employees assigned", "medarbetare tilldelade"],
  assignRegion: ["Assign regions", "Tilldela regioner"],
  assignPeople: ["Assign employees", "Tilldela medarbetare"],
  assignmentHelp: [
    "Choose the shipping regions for this employee. Several employees can work in the same region.",
    "Välj utlastningsregioner för medarbetaren. Flera medarbetare kan arbeta i samma region.",
  ],
  sharedHelp: [
    "Each employee starts and finishes their own scanning. The region is finished when everyone assigned is done.",
    "Varje medarbetare startar och avslutar sin egen skanning. Regionen är klar när alla tilldelade medarbetare är färdiga.",
  ],
  assignmentsSaved: ["Assignments saved", "Tilldelningarna har sparats"],
  alreadyAssigned: ["Already assigned", "Redan tilldelad"],
  selectRegions: ["Select regions", "Välj regioner"],
  selectEmployees: ["Select employees", "Välj medarbetare"],
  searchExisting: ["Search shipping regions…", "Sök utlastningsregioner…"],
  assignmentStatus: ["Employee progress", "Medarbetarnas status"],
  overallStatus: ["Overall status", "Samlad status"],
  yourStatus: ["Your status", "Din status"],
  noAssignments: [
    "No employees assigned yet",
    "Inga medarbetare tilldelade ännu",
  ],
  completedBy: ["finished", "klara"],
  activityUnassigned: [
    "removed a region assignment",
    "tog bort en regiontilldelning",
  ],
  regionPulse: ["Region status", "Regionstatus"],
  regionPulseSub: [
    "Each shipping region is counted once.",
    "Varje utlastningsregion räknas en gång.",
  ],
  awaitingPickup: ["Not started", "Ej påbörjad"],
  finished: ["Finished", "Slutförda"],
  chartHint: [
    "Select a status or employee bar to see the matching regions.",
    "Välj en status eller medarbetarens stapel för att se motsvarande regioner.",
  ],
  totalRegions: ["Shipping regions", "Utlastningsregioner"],
  teamProgress: ["Progress by employee", "Status per medarbetare"],
  teamProgressSub: [
    "Not started, scanning or finished — for each employee.",
    "Ej påbörjad, skannar eller klar — för varje medarbetare.",
  ],
  sharedChartHelp: [
    "Each assigned region is counted separately for each employee here.",
    "Här räknas varje tilldelad region separat för varje medarbetare.",
  ],
  assignmentsLabel: ["assignments", "tilldelningar"],
  viewMatching: ["View matching regions", "Visa matchande regioner"],
  waitingHelp: [
    "Not started includes unassigned regions and assigned regions where scanning has not begun.",
    "Ej påbörjad omfattar regioner som inte tilldelats och tilldelade regioner där skanningen inte har börjat.",
  ],
  unassignedRegions: ["Unassigned regions", "Ej tilldelade regioner"],
  employeeStatus: ["Employee status", "Medarbetarens status"],
  employeeFilterHelp: [
    "Statuses below show this employee’s scanning progress for each region.",
    "Statusarna nedan visar medarbetarens skanningsstatus för varje region.",
  ],
  regionFilterHelp: [
    "Overall status is finished when every assigned employee has finished scanning.",
    "Den samlade statusen är klar när alla tilldelade medarbetare är färdiga med skanningen.",
  ],
  clearFilters: ["Clear filters", "Rensa filter"],
  backOverview: ["Back to overview", "Tillbaka till översikten"],
  premisesCheck: ["Premises check", "Områdeskontroll"],
  simulated: ["SIMULATED", "SIMULERAT"],
  insidePremises: ["Inside premises", "Inom området"],
  outsidePremises: ["Outside premises", "Utanför området"],
  gateInside: [
    "At the Jönköping shipping station",
    "Vid utlastningsstationen i Jönköping",
  ],
  gateOutside: ["Away from the company premises", "Utanför företagets område"],
  gateHelp: [
    "Employees can sign in only when “Inside premises” is selected. Managers can sign in from anywhere.",
    "Medarbetare kan bara logga in när ”Inom området” är valt. Arbetsledare kan logga in var som helst.",
  ],
  gateSimulation: [
    "Demo switch only. No GPS or real location is used.",
    "Endast en demoväxel. Ingen GPS eller verklig plats används.",
  ],
  outsideDenied: [
    "Sign-in blocked: you are outside the company premises. Select “Inside premises” and try again.",
    "Inloggningen blockerades: du är utanför företagets område. Välj ”Inom området” och försök igen.",
  ],
  attendanceHistory: ["Attendance & history", "Närvaro och historik"],
  attendanceSub: [
    "Sign-ins, sign-outs and the work behind every shift.",
    "Inloggningar, utloggningar och arbetet under varje pass.",
  ],
  attendance: ["Attendance", "Närvaro"],
  employeeActivity: ["Region activity", "Regionaktivitet"],
  blockedAttempts: ["Blocked sign-ins", "Blockerade inloggningar"],
  history: ["History", "Historik"],
  currentRegions: ["Assigned regions", "Tilldelade regioner"],
  signInTime: ["Sign-in", "Inloggning"],
  signOutTime: ["Sign-out", "Utloggning"],
  sessionDuration: ["Session duration", "Sessionens längd"],
  openSession: ["No sign-out recorded", "Utloggning saknas"],
  sessionClosed: ["Signed out", "Utloggad"],
  sessionOpen: ["Open session", "Öppen session"],
  openSessions: ["Open sessions", "Öppna sessioner"],
  signedInAt: ["Signed in at", "Inloggad"],
  premisesPassed: [
    "Premises check passed at sign-in",
    "Områdeskontrollen godkändes vid inloggning",
  ],
  signOutHelp: [
    "Use Sign out to record your departure. Closing the tab does not record a sign-out.",
    "Använd Logga ut för att registrera din utloggning. Att stänga fliken registrerar ingen utloggning.",
  ],
  attendanceNote: [
    "Premises checks are simulated. Session duration includes breaks and is not a payroll record. A missing sign-out remains open until explicitly signed out.",
    "Områdeskontrollerna är simulerade. Sessionens längd inkluderar raster och är inget löneunderlag. En session förblir öppen tills användaren uttryckligen loggar ut.",
  ],
  sampleRecord: ["Sample", "Exempel"],
  liveDemoRecord: ["Demo event", "Demohändelse"],
  recordSource: ["Record", "Post"],
  last7: ["Last 7 days", "Senaste 7 dagarna"],
  last30: ["Last 30 days", "Senaste 30 dagarna"],
  allHistory: ["All history", "All historik"],
  dateRange: ["Date range", "Datumintervall"],
  recordedSessions: ["Recorded sessions", "Registrerade sessioner"],
  closedSessionTime: ["Closed-session time", "Tid i avslutade sessioner"],
  completedHistory: ["Finished scanning runs", "Avslutade skanningspass"],
  regionEvent: ["Activity", "Aktivitet"],
  eventTime: ["Time", "Tid"],
  performedBy: ["Recorded by", "Registrerat av"],
  sessionDetails: ["Session details", "Sessionsdetaljer"],
  sessionRegions: [
    "Region activity during this session",
    "Regionaktivitet under sessionen",
  ],
  sessionRegionsHelp: [
    "Scanning starts, completions and handover notes recorded during this station session.",
    "Skanningsstarter, avslut och överlämningsanteckningar registrerade under detta stationspass.",
  ],
  noHistory: ["No records in this period", "Inga poster under perioden"],
  noHistoryHelp: [
    "Choose a wider date range or try an employee sign-in.",
    "Välj ett längre datumintervall eller prova en medarbetarinloggning.",
  ],
  noSessionRegions: [
    "No region activity was recorded during this session.",
    "Ingen regionaktivitet registrerades under denna session.",
  ],
  showMore: ["Show more", "Visa fler"],
  blockedReason: ["Reason", "Orsak"],
  outsideReason: ["Outside company premises", "Utanför företagets område"],
  manualSignOut: ["Signed out by employee", "Utloggad av medarbetaren"],
  accountSwitch: ["Switched accounts", "Bytte konto"],
  endReason: ["Session ended", "Sessionen avslutades"],
  stillOpen: [
    "Sign-out not yet recorded",
    "Utloggning har ännu inte registrerats",
  ],
  secondsShort: ["s", "s"],
  hoursShort: ["h", "tim"],
  minutesShort: ["m", "min"],
  viewHistory: ["View history", "Visa historik"],
  attendanceToday: ["sign-ins today", "inloggningar idag"],
  historySeedHelp: [
    "Sample station shifts and region scanning from the previous seven working days. New demo actions are recorded as you explore.",
    "Exempel på stationspass och regionskanning från de sju senaste arbetsdagarna. Nya demohändelser registreras när du utforskar appen.",
  ],
  viewRecord: ["View session", "Visa session"],
  sessionLogoutSaved: [
    "Signed out. Your sign-out time has been recorded.",
    "Utloggad. Din utloggningstid har registrerats.",
  ],
  ongoing: ["Ongoing", "Pågående"],
  historyDateLabel: ["Date", "Datum"],
  brand: ["JÖNKÖPING STATION", "JÖNKÖPINGSSTATIONEN"],
  operations: ["Regional shipping", "Regional utlastning"],
  overview: ["Overview", "Översikt"],
  regions: ["Regions", "Regioner"],
  team: ["Team", "Medarbetare"],
  settings: ["Demo settings", "Demoinställningar"],
  workspace: ["WORKSPACE", "ARBETSPLATS"],
  manager: ["Manager", "Arbetsledare"],
  employee: ["Employee", "Medarbetare"],
  driver: ["Driver", "Chaufför"],
  warehouse: ["Warehouse operator", "Lagerarbetare"],
  demo: ["DEMO WORKSPACE", "DEMOMILJÖ"],
  switchAccount: ["Switch account", "Byt konto"],
  signOut: ["Sign out", "Logga ut"],
  close: ["Close", "Stäng"],
  menu: ["Open menu", "Öppna meny"],
  welcome: ["Good to have you here,", "Välkommen,"],
  overviewSub: [
    "Follow regional shipping at the Jönköping station.",
    "Följ den regionala utlastningen vid stationen i Jönköping.",
  ],
  allRegions: ["Shipping regions", "Utlastningsregioner"],
  activeRegions: ["Regions to finish", "Regioner att slutföra"],
  inProgress: ["In progress", "Pågående"],
  open: ["Not started", "Ej påbörjad"],
  progress: ["In progress", "Pågående"],
  scanning: ["Scanning", "Skannar"],
  done: ["Finished", "Klar"],
  completed: ["Finished", "Klara"],
  availableTeam: ["Team members", "Medarbetare"],
  acrossTeam: ["Across your team", "I hela teamet"],
  sessionOnly: ["Session only", "Endast denna session"],
  onTheRoad: ["Regional processing is under way", "Regionhantering pågår"],
  ofTotal: ["of all regions", "av alla regioner"],
  activeMembers: ["Employees in this department", "Medarbetare på avdelningen"],
  regionOverview: ["Region overview", "Regionöversikt"],
  regionSub: [
    "One station. A clear view of every assignment.",
    "En station. Tydlig överblick över varje tilldelning.",
  ],
  viewAll: ["View all", "Visa alla"],
  search: ["Search regions or area codes…", "Sök regioner eller områdeskoder…"],
  allStatuses: ["All statuses", "Alla statusar"],
  allEmployees: ["All employees", "Alla medarbetare"],
  unassigned: ["Unassigned", "Ej tilldelad"],
  region: ["Region", "Region"],
  status: ["Status", "Status"],
  assignee: ["Assigned to", "Tilldelad"],
  due: ["Due", "Deadline"],
  showing: ["Showing", "Visar"],
  of: ["of", "av"],
  localSaved: ["Saved in this browser", "Sparat i den här webbläsaren"],
  hub: ["Jönköping station", "Jönköpingsstationen"],
  hubSub: ["Jönköping shipping station", "Utlastningsstation Jönköping"],
  schematic: [
    "SHIPPING AREAS · SCHEMATIC",
    "UTLASTNINGSOMRÅDEN · SCHEMATISK BILD",
  ],
  hubAddress: [
    "Shipping to Göteborg, Falköping, Jönköping, Höglandet and Värnamo.",
    "Utlastning till Göteborg, Falköping, Jönköping, Höglandet och Värnamo.",
  ],
  workload: ["Team workload", "Arbetsbelastning"],
  workloadSub: [
    "Active region assignments per person",
    "Aktiva regiontilldelningar per person",
  ],
  active: ["active", "aktiva"],
  recentActivity: ["Recent activity", "Senaste aktivitet"],
  noActivity: [
    "No activity yet. Your next move starts here.",
    "Ingen aktivitet ännu. Nästa steg börjar här.",
  ],
  activityAssigned: ["assigned a region", "tilldelade en region"],
  activityProgress: ["started scanning", "startade skanningen"],
  activityDone: ["finished scanning", "avslutade skanningen"],
  activityOpen: ["reopened a region", "öppnade en region igen"],
  activityNote: ["added a station note", "lade till en stationsanteckning"],
  activityEmployee: ["added a team member", "lade till en medarbetare"],
  today: ["Today", "Idag"],
  tomorrow: ["Tomorrow", "Imorgon"],
  yesterday: ["Yesterday", "Igår"],
  list: ["List view", "Listvy"],
  board: ["Board view", "Tavelvy"],
  noRegions: ["No matching regions", "Inga matchande regioner"],
  noRegionsSub: [
    "Choose another status or employee.",
    "Välj en annan status eller medarbetare.",
  ],
  noMine: ["No regions waiting", "Inga väntande regioner"],
  noMineSub: [
    "Your manager assigns your shipping regions. Finished regions are shown in the Finished tab.",
    "Din arbetsledare tilldelar dina utlastningsregioner. Avslutade regioner visas under Klara.",
  ],
  teamSub: [
    "The people handling regional shipping in Jönköping.",
    "Medarbetarna som hanterar regional utlastning i Jönköping.",
  ],
  addEmployee: ["Add employee", "Lägg till medarbetare"],
  viewEmployee: ["View employee", "Visa medarbetare"],
  viewRegions: ["View regions", "Visa regioner"],
  backTeam: ["Back to team", "Tillbaka till teamet"],
  assignedRegions: ["Assigned regions", "Tilldelade regioner"],
  employeeRegions: ["My regions", "Mina regioner"],
  myDay: ["My station", "Min station"],
  myDaySub: [
    "See your regions, start scanning and mark each one as done.",
    "Se dina regioner, starta skanningen och markera varje region som klar.",
  ],
  myAssigned: ["My assigned regions", "Mina tilldelade regioner"],
  markDone: ["Mark as done", "Markera som klar"],
  viewDetails: ["View details", "Visa detaljer"],
  description: ["Instructions", "Instruktioner"],
  save: ["Save changes", "Spara ändringar"],
  cancel: ["Cancel", "Avbryt"],
  statusUpdated: [
    "Scanning status updated",
    "Skanningsstatusen har uppdaterats",
  ],
  name: ["Full name", "Fullständigt namn"],
  email: ["Email", "E-post"],
  phone: ["Phone (optional)", "Telefon (valfritt)"],
  job: ["Role", "Befattning"],
  password: ["Demo password", "Demolösenord"],
  passwordHelp: [
    "At least 6 characters. Used only for this browser demo.",
    "Minst 6 tecken. Används bara i denna webbläsardemo.",
  ],
  employeeSaved: ["Employee added", "Medarbetaren har lagts till"],
  duplicateEmail: [
    "An account with this email already exists.",
    "Ett konto med denna e-post finns redan.",
  ],
  notes: ["Station notes & handover", "Stationsanteckningar och överlämning"],
  notePlaceholder: [
    "Add a handover note for this region…",
    "Lägg till en överlämningsanteckning för regionen…",
  ],
  addNote: ["Add note", "Lägg till anteckning"],
  noNotes: ["No station notes yet.", "Inga stationsanteckningar ännu."],
  noteSaved: ["Note added", "Anteckningen har lagts till"],
  regionActivity: ["Region history", "Regionhistorik"],
  created: ["Created", "Skapad"],
  dueAt: ["Due", "Deadline"],
  updateStatus: ["Update status", "Uppdatera status"],
  loginTitle: ["Ready for your station?", "Redo för ditt pass?"],
  loginSub: [
    "Choose a fictional demo account to explore the station workflow.",
    "Välj ett fiktivt demokonto för att utforska arbetsflödet på stationen.",
  ],
  heroTitle: [
    "Your station.<br>Your regions.<br><span>Ready to scan.</span>",
    "Din station.<br>Dina regioner.<br><span>Redo att skanna.</span>",
  ],
  heroSub: [
    "A focused workspace for the Jönköping shipping team. Region assignments, scanning progress and shift history in one place.",
    "En samlad arbetsplats för utlastningsteamet i Jönköping. Regiontilldelning, skanningsstatus och passhistorik på ett ställe.",
  ],
  heroFooter: [
    "Jönköping station · Weekly route planning",
    "Jönköpingsstationen · Veckoplanering",
  ],
  orSignIn: ["OR SIGN IN WITH EMAIL", "ELLER LOGGA IN MED E-POST"],
  signIn: ["Sign in", "Logga in"],
  demoNoteTitle: [
    "A concept demo for the Jönköping team.",
    "En konceptdemo för Jönköpingsteamet.",
  ],
  demoNote: [
    "Fictional employees and activity. Changes stay in this browser. Sign-in and premises checks are simulated.",
    "Fiktiva medarbetare och händelser. Ändringar sparas i denna webbläsare. Inloggning och områdeskontroll är simulerade.",
  ],
  defaultPassword: ["All sample accounts use", "Alla exempelkonton använder"],
  loginError: [
    "Email or password is incorrect.",
    "Fel e-postadress eller lösenord.",
  ],
  accountAdded: ["Demo login created", "Demoinloggning skapad"],
  credentialsHelp: [
    "The new employee can sign in on this browser with:",
    "Den nya medarbetaren kan logga in i den här webbläsaren med:",
  ],
  continue: ["Continue", "Fortsätt"],
  settingsSub: [
    "A fresh start, whenever you need it.",
    "En nystart när du behöver det.",
  ],
  language: ["Language", "Språk"],
  languageHelp: [
    "Switch the interface between English and Swedish.",
    "Växla gränssnittet mellan engelska och svenska.",
  ],
  resetTitle: ["Reset demo data", "Återställ demodata"],
  resetHelp: [
    "Restore the five regions, demo assignments, sample employees and station history.",
    "Återställ de fem regionerna, demotilldelningarna, exempelmedarbetarna och stationshistoriken.",
  ],
  reset: ["Reset demo", "Återställ demo"],
  resetConfirm: ["Start fresh?", "Börja om?"],
  resetExplanation: [
    "Your demo assignments, station notes and history will be replaced with fresh station sample data.",
    "Dina demotilldelningar, stationsanteckningar och historik ersätts med nya exempeldata för stationen.",
  ],
  resetDone: [
    "Demo reset. Ready for a fresh start.",
    "Demon har återställts. Redo för en nystart.",
  ],
  storageTitle: ["Browser storage", "Webbläsarlagring"],
  storageHelp: [
    "Region assignments, scanning status and history are shared between tabs in this browser only.",
    "Regiontilldelningar, skanningsstatus och historik delas bara mellan flikar i denna webbläsare.",
  ],
  storageError: [
    "Browser storage is unavailable or full. Changes are kept only until this page reloads.",
    "Webbläsarlagringen är otillgänglig eller full. Ändringar sparas bara tills sidan laddas om.",
  ],
  invalidData: [
    "Stored demo data could not be read. A fresh demo has been loaded.",
    "Sparade demodata kunde inte läsas. En ny demo har laddats.",
  ],
  footer: [
    "Jönköping · Regional shipping demo.",
    "Jönköping · Demo för regional utlastning.",
  ],
  demoOnly: ["Demo only", "Endast demo"],
  doneMessage: [
    "Region finished. Thank you for your work.",
    "Regionen är klar. Tack för ditt arbete.",
  ],
  allDone: ["completed", "slutförda"],
  noEmployees: ["No employees yet", "Inga medarbetare ännu"],
  phoneMissing: ["Phone not provided", "Telefon saknas"],
  permissionsChanged: [
    "Your region assignments have changed. Please open the region again.",
    "Dina regiontilldelningar har ändrats. Öppna regionen igen.",
  ],
  openRegion: ["Open region", "Öppna region"],
  regionCount: ["regions", "regioner"],
  requiredFields: [
    "Please complete the required fields.",
    "Fyll i de obligatoriska fälten.",
  ],
  showPassword: [
    "All sample logins: Demo2026!",
    "Alla exempelinloggningar: Demo2026!",
  ],
  localTime: ["All times in Stockholm", "Alla tider avser Stockholm"],
  route: ["Route", "Rutt"],
  employeeOverview: ["Employee overview", "Medarbetaröversikt"],
  stationName: ["Jönköping shipping station", "Utlastningsstation Jönköping"],
  stationOperator: ["Station operator", "Terminalmedarbetare"],
  startScanning: ["Start scanning", "Starta skanning"],
  reopenRegion: ["Reopen region", "Öppna regionen igen"],
  scanStarted: ["Scanning started", "Skanning startad"],
  scanFinished: ["Finished at", "Klar klockan"],
  finishedShift: ["Scanning work completed", "Skanningsarbetet är klart"],
  readyStart: ["Ready to start scanning", "Redo att börja skanna"],
  assignmentRemoveHelp: [
    "Uncheck a region to remove it from this employee. Other employees’ assignments and progress are kept.",
    "Avmarkera en region för att ta bort den från medarbetaren. Övriga medarbetares tilldelningar och status behålls.",
  ],
  saveAssignments: ["Save assignments", "Spara tilldelningar"],
};
let storageFailure = false,
  invalidStored = false;
function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    storageFailure = true;
    return null;
  }
}
let lang =
  (readStorage(LANG_KEY) ?? readStorage(LEGACY_KEYS[LANG_KEY])) === "sv"
    ? "sv"
    : "en";
const t = (k) => dictionary[k]?.[lang === "sv" ? 1 : 0] ?? k;
const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const locale = () => (lang === "sv" ? "sv-SE" : "en-GB");
const localText = (v) =>
  typeof v === "object" && v !== null ? (v[lang] ?? v.en ?? "") : (v ?? "");
function day(offset = 0) {
  const s = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const d = new Date(s + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}
function stockholmNow() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(new Date())
    .replace(",", "");
}
const pair = (en, sv) => ({ en, sv });

const PLAN_ROUTES = [
  { id: "region-falkoping", name: "Falköping 1", code: "FKP-1" },
  { id: "region-falkoping-2", name: "Falköping 2", code: "FKP-2" },
  { id: "region-jonkoping", name: "Jönköping 1", code: "JKG-1" },
  { id: "region-goteborg", name: "Göteborg 1", code: "GBG-1" },
];
function shiftDate(date, count) {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + count);
  return d.toISOString().slice(0, 10);
}
function mondayOf(date = day()) {
  return shiftDate(date, -((new Date(date + "T12:00:00Z").getUTCDay() + 6) % 7));
}
function validPlanDate(date) {
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date + "T12:00:00Z")) &&
    new Date(date + "T12:00:00Z").toISOString().slice(0, 10) === date;
}
function addPlanningData(data) {
  if (data.planning) return data;
  const names = ["Emma Berg", "Oscar Holm", "Maja Svensson", "Noah Ek", "Elsa Lund", "Hugo Dahl", "Alice Nyström"];
  names.forEach((name, i) => {
    const id = "plan-emp-" + i;
    if (!data.people.some(p => p.id === id)) data.people.push({
      id, name, email: name.split(" ")[0].toLowerCase() + ".plan@station.demo",
      password: "Demo2026!", role: "employee", job: "stationOperator", phone: "",
      color: ["blue", "purple", ""][i % 3],
    });
  });
  const crew = data.people.filter(p => p.role === "employee");
  const cells = [];
  const week = mondayOf();
  for (let d = 0; d < 5; d++) PLAN_ROUTES.forEach((route, r) => {
    for (let row = 0; row < 2; row++) cells.push({
      date: shiftDate(week, d), routeId: route.id, row,
      employeeIds: [crew[(r * 2 + row + d) % crew.length].id], note: "",
    });
  });
  data.planning = { cells, activeDate: null, runs: {} };
  return data;
}
function validPlanning(data) {
  const p = data.planning;
  if (!p || !Array.isArray(p.cells) || !p.runs || typeof p.runs !== "object" || Array.isArray(p.runs) ||
      !(p.activeDate === null || validPlanDate(p.activeDate))) return false;
  const keys = new Set(), occupied = new Set();
  return p.cells.every(c => {
    if (!validPlanDate(c.date) || !PLAN_ROUTES.some(r => r.id === c.routeId) ||
        ![0, 1].includes(c.row) || !Array.isArray(c.employeeIds) || typeof c.note !== "string") return false;
    const key = `${c.date}/${c.routeId}/${c.row}`;
    if (keys.has(key)) return false;
    keys.add(key);
    return c.employeeIds.every(id => {
      const employeeKey = c.date + "/" + id;
      if (!data.people.some(p => p.id === id && p.role === "employee") || occupied.has(employeeKey)) return false;
      occupied.add(employeeKey);
      return true;
    });
  }) && Object.entries(p.runs).every(([date, routes]) => validPlanDate(date) && Array.isArray(routes) && routes.every(r =>
    PLAN_ROUTES.some(route => route.id === r.id) && Array.isArray(r.assignments) && r.assignments.every(a =>
      data.people.some(p => p.id === a.employeeId && p.role === "employee") &&
      ["open", "progress", "done"].includes(a.status) &&
      (a.startedAt === null || Number.isFinite(Date.parse(a.startedAt))) &&
      (a.completedAt === null || Number.isFinite(Date.parse(a.completedAt)))
    )
  ));
}

function seed() {
  const people = [
    {
      id: "manager",
      name: "Sofia Lindberg",
      email: "sofia@station.demo",
      password: "Demo2026!",
      role: "manager",
      job: "manager",
      phone: "+46 70 555 01 01",
      color: "",
    },
    {
      id: "emp-1",
      name: "Erik Andersson",
      email: "erik@station.demo",
      password: "Demo2026!",
      role: "employee",
      job: "stationOperator",
      phone: "+46 70 555 01 02",
      color: "blue",
    },
    {
      id: "emp-2",
      name: "Lina Karlsson",
      email: "lina@station.demo",
      password: "Demo2026!",
      role: "employee",
      job: "stationOperator",
      phone: "+46 70 555 01 03",
      color: "",
    },
    {
      id: "emp-3",
      name: "Amir Nilsson",
      email: "amir@station.demo",
      password: "Demo2026!",
      role: "employee",
      job: "stationOperator",
      phone: "+46 70 555 01 04",
      color: "purple",
    },
  ];
  const now = Date.now(),
    ago = (n) => new Date(now - n * 60000).toISOString();
  const assignment = (employeeId, status, start = null, finish = null) => ({
    employeeId,
    status,
    startedAt: start,
    completedAt: finish,
  });
  const raw = [
    [
      "region-goteborg",
      "Göteborg",
      "GBG",
      [assignment("emp-1", "progress", ago(32))],
    ],
    [
      "region-falkoping",
      "Falköping",
      "FKP",
      [assignment("emp-2", "done", ago(105), ago(28))],
    ],
    ["region-jonkoping", "Jönköping", "JKG", [assignment("emp-2", "open")]],
    ["region-hoglandet", "Höglandet", "HGL", [assignment("emp-3", "open")]],
    ["region-varnamo", "Värnamo", "VMO", []],
  ];
  const regions = raw.map(([id, name, code, assignments]) => ({
    id,
    name,
    title: name,
    code,
    ref: "REG-" + code,
    description: pair(
      `Process the shipments for ${name} at the Jönköping shipping station. Start scanning when you begin and mark the region as done when your work is finished.`,
      `Hantera försändelserna till ${name} vid utlastningsstationen i Jönköping. Starta skanningen när du börjar och markera regionen som klar när ditt arbete är färdigt.`,
    ),
    assignments,
    status: assignments.length ? assignments[0].status : "open",
    notes: [],
  }));
  const activity = [
    {
      id: "seed-a1",
      regionId: "region-falkoping",
      kind: "activityDone",
      userId: "emp-2",
      targetId: "emp-2",
      at: ago(28),
    },
    {
      id: "seed-a2",
      regionId: "region-goteborg",
      kind: "activityProgress",
      userId: "emp-1",
      targetId: "emp-1",
      at: ago(32),
    },
    {
      id: "seed-a3",
      regionId: "region-hoglandet",
      kind: "activityAssigned",
      userId: "manager",
      targetId: "emp-3",
      at: ago(55),
    },
  ];
  return addPlanningData({
    version: 1,
    concept: "regional-station",
    people,
    regions,
    activity,
    ...makeDemoHistory(people, regions),
  });
}

function stockholmTimestamp(date, time) {
  const offset =
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Stockholm",
      timeZoneName: "longOffset",
    })
      .formatToParts(new Date(date + "T12:00:00Z"))
      .find((p) => p.type === "timeZoneName")
      .value.replace("GMT", "") || "+00:00";
  return new Date(`${date}T${time}:00${offset}`).toISOString();
}
function makeDemoHistory(people, regions) {
  const attendance = [],
    accessAttempts = [],
    employeeEvents = [],
    staff = people.filter((p) => p.role === "employee"),
    workdays = [];
  for (let offset = 1; workdays.length < 7; offset++) {
    const date = day(-offset),
      weekday = new Date(date + "T12:00:00Z").getUTCDay();
    if (weekday !== 0 && weekday !== 6) workdays.push(date);
  }
  workdays.forEach((date, d) =>
    staff.forEach((p, i) => {
      const sessionId = `sample-session-${date}-${p.id}`,
        loginAt = stockholmTimestamp(date, ["07:02", "06:55", "07:14"][i % 3]),
        logoutAt = stockholmTimestamp(date, ["15:48", "15:35", "16:08"][i % 3]);
      attendance.push({
        id: sessionId,
        employeeId: p.id,
        loginAt,
        logoutAt,
        premises: "inside",
        sample: true,
        endReason: "manual",
      });
      [0, 1].forEach((n) => {
        const region = regions[(d + i + n) % regions.length];
        for (const [kind, time] of [
          ["activityProgress", n ? "12:30" : "08:05"],
          ["activityDone", n ? "14:40" : "10:20"],
        ])
          employeeEvents.push({
            id: `sample-event-${date}-${p.id}-${n}-${kind}`,
            employeeId: p.id,
            actorId: p.id,
            kind,
            regionId: region.id,
            regionTitle: region.title,
            regionRef: region.ref,
            at: stockholmTimestamp(date, time),
            sample: true,
            sessionId,
          });
      });
    }),
  );
  if (staff.length)
    accessAttempts.push({
      id: "sample-blocked",
      employeeId: staff[staff.length - 1].id,
      at: stockholmTimestamp(workdays[0], "06:42"),
      reason: "outside",
      sample: true,
    });
  return { attendance, accessAttempts, employeeEvents };
}

function validState(s) {
  const catalogue = [
    "region-goteborg",
    "region-falkoping",
    "region-jonkoping",
    "region-hoglandet",
    "region-varnamo",
  ];
  return (
    s?.version === 1 &&
    s.concept === "regional-station" &&
    Array.isArray(s.people) &&
    s.people.some((p) => p.id === "manager" && p.role === "manager") &&
    s.people.every(
      (p) =>
        typeof p.id === "string" &&
        typeof p.name === "string" &&
        typeof p.email === "string" &&
        typeof p.password === "string" &&
        ["manager", "employee"].includes(p.role),
    ) &&
    Array.isArray(s.regions) &&
    [5, 6].includes(s.regions.length) &&
    new Set(s.regions.map(r => r.id)).size === s.regions.length &&
    s.regions.every(r => catalogue.includes(r.id) || r.id === "region-falkoping-2") &&
    validPlanning(s) &&
    catalogue.every((id) => s.regions.some((r) => r.id === id)) &&
    s.regions.every(
      (r) =>
        typeof r.title === "string" &&
        typeof r.code === "string" &&
        Array.isArray(r.notes) &&
        Array.isArray(r.assignments) &&
        new Set(r.assignments.map((a) => a.employeeId)).size ===
          r.assignments.length &&
        r.assignments.every(
          (a) =>
            s.people.some(
              (p) => p.id === a.employeeId && p.role === "employee",
            ) &&
            ["open", "progress", "done"].includes(a.status) &&
            (a.startedAt === null ||
              Number.isFinite(Date.parse(a.startedAt))) &&
            (a.completedAt === null ||
              Number.isFinite(Date.parse(a.completedAt))),
        ),
    ) &&
    Array.isArray(s.activity) &&
    Array.isArray(s.attendance) &&
    s.attendance.every(
      (x) =>
        typeof x.id === "string" &&
        typeof x.employeeId === "string" &&
        Number.isFinite(Date.parse(x.loginAt)) &&
        (x.logoutAt === null ||
          (Number.isFinite(Date.parse(x.logoutAt)) && x.logoutAt >= x.loginAt)),
    ) &&
    Array.isArray(s.accessAttempts) &&
    s.accessAttempts.every(
      (x) =>
        typeof x.employeeId === "string" && Number.isFinite(Date.parse(x.at)),
    ) &&
    Array.isArray(s.employeeEvents) &&
    s.employeeEvents.every(
      (x) =>
        typeof x.employeeId === "string" &&
        Number.isFinite(Date.parse(x.at)) &&
        typeof x.kind === "string",
    )
  );
}

function loadState() {
  try {
    const raw = readStorage(KEY) ?? readStorage(LEGACY_KEYS[KEY]);
    if (raw) {
      const s = migrateState(JSON.parse(raw));
      if (validState(s)) {
        for (const x of s.regions) refreshRegionStatus(x);
        return s;
      }
      invalidStored = true;
    }
  } catch {
    invalidStored = true;
  }
  return seed();
}
function migrateState(data) {
  if (data?.concept === "bonway-station" && Array.isArray(data.people)) {
    data.concept = "regional-station";
    for (const person of data.people) {
      if (typeof person.email === "string")
        person.email = person.email.replace(/@bonway\.demo$/i, "@station.demo");
    }
  }
  if (data?.concept === "regional-station" && Array.isArray(data.regions)) {
    for (const region of data.regions) {
      if (typeof region.ref === "string")
        region.ref = region.ref.replace(/^BW-/, "REG-");
    }
  }
  if (data?.concept === "regional-station" && Array.isArray(data.people)) addPlanningData(data);
  return data;
}

function assignmentFor(region, employeeId = session) {
  return region.assignments.find((a) => a.employeeId === employeeId);
}
function regionsFor(employeeId) {
  return state.regions
    .filter((r) => assignmentFor(r, employeeId))
    .map((r) => ({
      ...r,
      status: assignmentFor(r, employeeId).status,
      startedAt: assignmentFor(r, employeeId).startedAt,
      completedAt: assignmentFor(r, employeeId).completedAt,
    }));
}

function unassignedRegions() {
  return state.regions.filter((x) => x.assignments.length === 0);
}
function refreshRegionStatus(region) {
  const a = region.assignments;
  region.status =
    !a.length || a.every((x) => x.status === "open")
      ? "open"
      : a.every((x) => x.status === "done")
        ? "done"
        : "progress";
}
function assignRegionToEmployee(regionId, targetId) {
  if (!isManager()) return false;
  const region = getRegion(regionId);
  if (
    !region ||
    !employees().some((p) => p.id === targetId) ||
    assignmentFor(region, targetId)
  )
    return false;
  region.assignments.push({
    employeeId: targetId,
    status: "open",
    startedAt: null,
    completedAt: null,
  });
  refreshRegionStatus(region);
  addActivity("activityAssigned", regionId, { targetId });
  return true;
}
function setEmployeeRegions(targetId, ids) {
  if (!isManager() || !employees().some((p) => p.id === targetId)) return false;
  const selected = new Set(ids.filter((id) => getRegion(id)));
  for (const region of state.regions) {
    if (assignmentFor(region, targetId) && !selected.has(region.id)) {
      region.assignments = region.assignments.filter(
        (a) => a.employeeId !== targetId,
      );
      addActivity("activityUnassigned", region.id, { targetId });
    } else if (selected.has(region.id))
      assignRegionToEmployee(region.id, targetId);
    refreshRegionStatus(region);
  }
  return true;
}

function readSession() {
  try {
    return readTabValue(SESSION_KEY);
  } catch {
    return null;
  }
}
function setSession(value) {
  try {
    if (value === null) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, value);
    sessionStorage.removeItem(LEGACY_KEYS[SESSION_KEY]);
  } catch {}
}
function readTabValue(key) {
  try {
    return (
      sessionStorage.getItem(key) ??
      (LEGACY_KEYS[key] ? sessionStorage.getItem(LEGACY_KEYS[key]) : null)
    );
  } catch {
    return null;
  }
}
function setTabValue(key, value) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
    if (LEGACY_KEYS[key]) sessionStorage.removeItem(LEGACY_KEYS[key]);
  } catch {}
}
let premisesMode =
    readTabValue(LOCATION_KEY) === "outside" ? "outside" : "inside",
  loginFeedback = "",
  sessionAttendanceId = readTabValue(ATTENDANCE_SESSION_KEY),
  historyFilters = { employee: "", range: "7" },
  historyType = "attendance",
  historyLimit = 20,
  employeeManagerTab = "regions";
let planWeek = mondayOf(), planDay = mondayOf();
let state = loadState(),
  session = readSession(),
  page = "overview",
  employeeId = null,
  filters = { search: "", status: "", assignee: "" },
  view = "list",
  employeeTab = "mine",
  mobileOpen = false;
const user = () => state.people.find((p) => p.id === session);
const isManager = () => user()?.role === "manager";
const employees = () => state.people.filter((p) => p.role === "employee");
const getRegion = (id) => state.regions.find((x) => x.id === id);
const uid = () =>
  globalThis.crypto?.randomUUID?.() ??
  "id-" + Date.now() + "-" + Math.random().toString(36).slice(2);
function save(silent = false) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    storageFailure = true;
    if (!silent) toast(t("storageError"));
    return false;
  }
}
function setStorage(k, v) {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch {
    storageFailure = true;
  }
}
save(true);
const paths = {
  scan: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M7 7v10m4-10v10m3-10v10m3-10v10"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  regions:
    '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 10l1 1 2-2m2 2h2m-7 5 1 1 2-2m2 2h2"/>',
  team: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v3"/>',
  settings:
    '<path d="m9 3 1-1h4l1 3 3 1 3 3-1 3 1 3-3 3-3 1-1 3h-4l-1-3-3-1-3-3 1-3-1-3 3-3 3-1z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-11 4h4"/>',
  truck:
    '<path d="M3 6h11v12H3zM14 10h4l3 4v4h-7M7 18a2 2 0 1 1-4 0m16 0a2 2 0 1 1-4 0"/>',
  logout: '<path d="M10 4H5v16h5m5-12 4 4-4 4m-5-4h9"/>',
  switch: '<path d="M3 7h17l-4-4M21 17H4l4 4M20 7l-4 4M4 17l4-4"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  flag: '<path d="M5 22V3c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  board:
    '<rect x="3" y="3" width="5" height="16" rx="1"/><rect x="10" y="3" width="5" height="11" rx="1"/><rect x="17" y="3" width="5" height="13" rx="1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  phone: '<path d="M7 3H3c-1 10 8 19 18 18v-4l-5-2-2 2a14 14 0 0 1-7-7l2-2Z"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  edit: '<path d="m15 4 5 5M4 20l5-1L21 7l-4-4L5 15z"/>',
  note: '<path d="M4 3h16v14l-5 4H4zM8 7h8M8 11h8m-8 4h4"/>',
  box: '<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7 4l10 6"/>',
  shield: '<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6zM8 12l3 3 5-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  refresh: '<path d="M20 8a9 9 0 1 0 1 6M20 3v6h-6"/>',
};
const icon = (n) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n] ?? paths.regions}</svg>`;
const avatar = (p, large = false) =>
  `<span class="avatar ${esc(p?.color ?? "")} ${large ? "large" : ""}" aria-hidden="true">${esc(
    (p?.name ?? "?")
      .split(" ")
      .map((x) => x[0])
      .slice(0, 2)
      .join(""),
  )}</span>`;
const brand = () =>
  `<div class="brand station-brand"><span class="brand-mark">${icon("box")}</span><div class="station-wordmark">Station<small>${t("brand")}</small></div></div>`;
const langs = () =>
  `<div class="lang" role="group" aria-label="${t("language")}"><button data-action="lang" data-id="en" class="${lang === "en" ? "selected" : ""}" aria-pressed="${lang === "en"}">EN</button><button data-action="lang" data-id="sv" class="${lang === "sv" ? "selected" : ""}" aria-pressed="${lang === "sv"}">SV</button></div>`;
const button = (label, action, ico = "", cls = "", id = "") =>
  `<button class="${cls}" data-action="${action}"${id ? ` data-id="${esc(id)}"` : ""}>${ico ? icon(ico) : ""}${t(label)}</button>`;
function dateLabel(d) {
  if (d === day()) return t("today");
  if (d === day(1)) return t("tomorrow");
  if (d === day(-1)) return t("yesterday");
  return new Intl.DateTimeFormat(locale(), {
    day: "numeric",
    month: "short",
  }).format(new Date(d + "T12:00:00Z"));
}
const badge = (x, personal = false) =>
  `<span class="badge ${esc(x.status)}">${t(personal && x.status === "progress" ? "scanning" : x.status)}</span>`;
function person(id) {
  const p = state.people.find((p) => p.id === id);
  return p
    ? `<span class="person">${avatar(p)}${isManager() ? `<button data-action="employee" data-id="${esc(p.id)}">${esc(p.name.split(" ")[0])}</button>` : esc(p.name.split(" ")[0])}</span>`
    : `<span class="muted small">${t("unassigned")}</span>`;
}
function regionPeople(x) {
  return x.assignments.length
    ? `<div class="region-people">${x.assignments.map((a) => person(a.employeeId)).join("")}</div>`
    : `<span class="muted small">${t("unassigned")}</span>`;
}
function assignmentProgress(x) {
  if (!x.assignments.length) return "";
  return `<span class="assignment-progress">${x.assignments.filter((a) => a.status === "done").length}/${x.assignments.length} ${t("completedBy")}</span>`;
}
function timeAgo(at) {
  const mins = Math.max(
    0,
    Math.floor((Date.now() - new Date(at).getTime()) / 60000),
  );
  return new Intl.RelativeTimeFormat(locale(), { numeric: "auto" }).format(
    mins < 60
      ? -mins
      : mins < 1440
        ? -Math.floor(mins / 60)
        : -Math.floor(mins / 1440),
    mins < 60 ? "minute" : mins < 1440 ? "hour" : "day",
  );
}
function activityRows(items) {
  return (
    items
      .map((a) => {
        const p = state.people.find((p) => p.id === a.userId);
        const region = getRegion(a.regionId);
        return `<div class="activity-row"><span class="activity-icon">${icon(a.kind === "activityDone" ? "check" : a.kind === "activityNote" ? "note" : a.kind === "activityEmployee" ? "team" : "truck")}</span><div><p><strong>${esc(p?.name.split(" ")[0] ?? "")}</strong> ${t(a.kind)}${a.targetId && a.userId !== a.targetId ? ` · ${esc(state.people.find((p) => p.id === a.targetId)?.name ?? "")}` : ""}${region ? ` · <button class="region-title" data-action="detail" data-id="${esc(region.id)}" style="font-size:12px;font-weight:400">${esc(region.ref)}</button>` : ""}</p><small title="${esc(new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Stockholm" }).format(new Date(a.at)))}">${timeAgo(a.at)}</small></div></div>`;
      })
      .join("") || `<div class="empty">${t("noActivity")}</div>`
  );
}
function addActivity(kind, regionId = "", extra = {}) {
  state.activity.unshift({
    id: uid(),
    kind,
    regionId,
    userId: session,
    at: new Date().toISOString(),
    ...extra,
  });
  state.activity = state.activity.slice(0, 250);
  const employeeId =
    extra.targetId || (user()?.role === "employee" ? session : "");
  const x = getRegion(regionId);
  if (
    x &&
    employees().some((p) => p.id === employeeId) &&
    [
      "activityAssigned",
      "activityUnassigned",
      "activityClaimed",
      "activityProgress",
      "activityDone",
      "activityOpen",
      "activityNote",
    ].includes(kind)
  ) {
    const open = state.attendance.find(
      (a) =>
        a.id === sessionAttendanceId &&
        a.employeeId === employeeId &&
        !a.logoutAt,
    );
    state.employeeEvents.unshift({
      id: uid(),
      employeeId,
      actorId: session,
      kind,
      regionId,
      regionTitle: structuredCloneText(x.title),
      regionRef: x.ref,
      workDate: state.planning.activeDate,
      at: state.activity[0].at,
      sample: false,
      sessionId: open?.id ?? null,
    });
  }
}
function structuredCloneText(value) {
  return typeof value === "object" && value !== null ? { ...value } : value;
}
function mapSvg() {
  return `<svg viewBox="0 0 460 230" role="img" aria-label="${t("schematic")}"><rect width="460" height="230" fill="#f2f6f9"/><g stroke="#d9e2ea" stroke-width="1" fill="none"><path d="M0 45h460M0 100h460M0 155h460M0 210h460M60 0v230M130 0v230M200 0v230M270 0v230M340 0v230M410 0v230"/></g><g stroke="#245f89" stroke-width="2" stroke-dasharray="5 5" fill="none"><path d="M234 116 70 92M234 116 190 38M234 116 379 94M234 116 252 193"/></g><g fill="#245f89" stroke="white" stroke-width="3"><circle cx="70" cy="92" r="7"/><circle cx="190" cy="38" r="7"/><circle cx="379" cy="94" r="7"/><circle cx="252" cy="193" r="7"/><circle cx="234" cy="116" r="12"/></g><g font-family="system-ui" font-size="12" fill="#526d82"><text x="28" y="74">Göteborg</text><text x="158" y="23">Falköping</text><text x="343" y="78">Höglandet</text><text x="222" y="219">Värnamo</text><text x="247" y="139" font-weight="700">Jönköping</text></g></svg>`;
}

function login() {
  return `<div class="login"><section class="login-hero">${brand()}<h1>${t("heroTitle")}</h1><p>${t("heroSub")}</p><div class="login-visual">${mapSvg()}</div><div class="hero-footer">${icon("pin")}${t("heroFooter")}</div></section><main class="login-content"><div class="login-top"><span class="demo-pill">${t("demo")}</span>${langs()}</div><h2>${t("loginTitle")}</h2><p>${t("loginSub")}</p>${premisesGate()}<div id="access-error" class="access-feedback" role="alert">${loginFeedback ? t("outsideDenied") : ""}</div><div class="login-accounts">${state.people.map((p) => `<button class="account-option" data-action="login-as" data-id="${esc(p.id)}">${avatar(p)}<span><strong>${esc(p.name)}</strong><small>${esc(p.email)}</small></span><span class="account-role">${t(p.role)}</span></button>`).join("")}</div><div class="divider">${t("orSignIn")}</div><form id="login-form" class="login-form"><div class="form-grid"><div class="field"><label for="login-email">${t("email")}</label><input type="email" id="login-email" name="email" autocomplete="username" required placeholder="sofia@station.demo"></div><div class="field"><label for="login-password">${t("password")}</label><input type="password" id="login-password" name="password" autocomplete="current-password" required placeholder="Demo2026!"></div></div><div id="login-error" class="error" role="alert"></div><button class="primary" type="submit">${t("signIn")}</button><p class="muted tiny" style="margin:12px 0 0">${t("defaultPassword")} <strong>Demo2026!</strong></p></form><div class="demo-notice"><strong>${t("demoNoteTitle")}</strong><br>${t("demoNote")}</div></main></div>`;
}
function navItem(id, ico, label, count = "") {
  return `<button data-action="navigate" data-id="${id}" class="${page === id || (id === "team" && page === "employee") ? "active" : ""}" ${page === id ? 'aria-current="page"' : ""}>${icon(ico)}${t(label)}${count !== "" ? `<span class="nav-count">${count}</span>` : ""}</button>`;
}
function shell() {
  const u = user(),
    manager = isManager();
  const current =
    page === "employee"
      ? "employeeOverview"
      : page === "overview"
        ? manager
          ? "overview"
          : "myDay"
        : page === "regions"
          ? manager
            ? "regions"
            : "employeeRegions"
          : page;
  return `<div class="shell"><aside class="sidebar ${mobileOpen ? "mobile-open" : ""}">${button("close", "toggle-menu", "close", "ghost close-mobile")}${brand()}<p class="nav-label">${t("workspace")}</p><nav class="nav">${navItem("overview", "grid", manager ? "overview" : "myDay")}${navItem("planner", "calendar", "planner")}${navItem("regions", "regions", manager ? "regions" : "employeeRegions", manager ? state.regions.length : regionsFor(session).filter((x) => x.status !== "done").length)}${manager ? navItem("team", "team", "team") + navItem("history", "clock", "attendanceHistory") : ""}${navItem("settings", "settings", "settings")}</nav><div class="side-bottom"><div class="hub-card"><div class="eyebrow">${t("hubSub")}</div><strong>${t("hub")}</strong><div class="small">${t("localTime")}</div></div><div class="side-profile">${avatar(u)}<div><strong>${esc(u.name)}</strong><small>${t(u.role)}</small></div><button class="ghost icon-button" data-action="logout" title="${t("signOut")}" aria-label="${t("signOut")}">${icon("logout")}</button></div></div></aside><div class="main"><header class="topbar"><button class="ghost icon-button mobile-menu" data-action="toggle-menu" aria-label="${t("menu")}" aria-expanded="${mobileOpen}">${icon("menu")}</button><div class="breadcrumb"><span>${t("operations")}</span><span>${icon("chevron")}</span><strong>${t(current)}</strong></div><div class="top-actions"><span class="demo-pill">${t("demo")}</span>${langs()}${button("switchAccount", "switch-account", "switch", "ghost")}</div></header>${storageFailure ? `<div class="storage-warning" role="alert">${t("storageError")}</div>` : ""}<main class="content">${manager ? "" : employeeSessionBanner()}${page === "overview" ? (manager ? managerDashboard() : employeeDashboard()) : page === "planner" ? plannerPage() : page === "regions" ? (manager ? managerRegions() : employeeDashboard()) : page === "team" ? teamPage() : page === "employee" ? employeePage() : page === "history" && manager ? historyPage() : settingsPage()}<footer class="footer"><span>${t("footer")}</span><span>${icon("shield")}${t(storageFailure ? "sessionOnly" : "localSaved")}</span></footer></main></div></div>`;
}
function pageHeading(title, sub, actions = "") {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="heading-actions">${actions}</div></div>`;
}
function stats(regions, forTeam = true) {
  const counts = regionCounts(regions),
    specs = forTeam
      ? [
          [
            "activeRegions",
            regions.length - counts.done,
            "regions",
            `${counts.open} ${t("awaitingPickup").toLowerCase()}`,
          ],
          ["inProgress", counts.progress, "scan", t("onTheRoad")],
          [
            "completed",
            counts.done,
            "check",
            `${regions.length ? Math.round((counts.done / regions.length) * 100) : 0}% ${t("ofTotal")}`,
          ],
          ["availableTeam", employees().length, "team", t("activeMembers")],
        ]
      : [
          ["assignedRegions", regions.length, "pin", t("stationName")],
          ["scanning", counts.progress, "scan", t("onTheRoad")],
          ["completed", counts.done, "check", t("finishedShift")],
          ["awaitingPickup", counts.open, "clock", t("readyStart")],
        ];
  const clickable = isManager() && page === "overview";
  return `<div class="stats">${specs
    .map((spec, i) => {
      const tag = clickable ? "button" : "div",
        action =
          i === 3
            ? 'data-action="navigate" data-id="team"'
            : `data-action="dashboard-filter" data-status="${["active", "progress", "done"][i]}"`;
      return `<${tag} class="stat ${clickable ? "metric-button" : ""}" ${clickable ? action : ""}><span class="stat-label">${t(spec[0])}${icon(spec[2])}</span><span class="stat-number">${String(spec[1]).padStart(2, "0")}</span><span class="stat-foot">${spec[3]}</span></${tag}>`;
    })
    .join("")}</div>`;
}

function regionCounts(regions) {
  return Object.fromEntries(
    ["open", "progress", "done"].map((status) => [
      status,
      regions.filter((x) => x.status === status).length,
    ]),
  );
}
function chartStatusLabel(status, personal = false) {
  return t(
    status === "open"
      ? "awaitingPickup"
      : status === "done"
        ? "finished"
        : personal
          ? "scanning"
          : "inProgress",
  );
}
function chartFilterAttrs(status = "", employee = "") {
  return `data-action="dashboard-filter" data-status="${esc(status)}"${employee ? ` data-employee="${esc(employee)}"` : ""}`;
}
function dashboardCharts() {
  const statuses = ["open", "progress", "done"],
    counts = regionCounts(state.regions),
    total = state.regions.length;
  const colors = { open: "#a4a5b4", progress: "#245f89", done: "#38795e" };
  let offset = 0;
  const arcs = statuses
    .map((status) => {
      const share = total ? (counts[status] / total) * 100 : 0;
      if (!share) return "";
      const start = offset;
      offset += share;
      const label = `${chartStatusLabel(status)}: ${counts[status]}. ${t("viewMatching")}`;
      return `<circle class="donut-segment" cx="110" cy="110" r="80" pathLength="100" fill="none" stroke="${colors[status]}" stroke-width="25" stroke-dasharray="${share === 100 ? 100 : Math.max(share - 1, 0.05)} 100" stroke-dashoffset="${-start}" transform="rotate(-90 110 110)" role="button" tabindex="0" aria-label="${esc(label)}" ${chartFilterAttrs(status)}><title>${esc(label)}</title></circle>`;
    })
    .join("");
  const maxAssignments = Math.max(
    1,
    ...employees().map((p) => regionsFor(p.id).length),
  );
  const rows = employees()
    .map((p) => {
      const regions = regionsFor(p.id),
        c = regionCounts(regions);
      return `<div class="team-chart-row"><div class="team-chart-person">${avatar(p)}<button class="region-title" data-action="employee" data-id="${esc(p.id)}">${esc(p.name)}</button><span>${regions.length}</span></div><div class="team-chart-track"><div class="team-chart-stack" style="width:${(regions.length / maxAssignments) * 100}%">${statuses
        .filter((status) => c[status] > 0)
        .map(
          (status) =>
            `<button class="team-chart-segment chart-${status}" style="width:${(c[status] / regions.length) * 100}%" ${chartFilterAttrs(status, p.id)} aria-label="${esc(p.name)} · ${esc(chartStatusLabel(status, true))}: ${c[status]}. ${t("viewMatching")}" title="${esc(chartStatusLabel(status, true))}: ${c[status]}">${c[status]}</button>`,
        )
        .join("")}</div></div></div>`;
    })
    .join("");
  return `<div class="dashboard-charts"><section class="panel status-chart-panel" aria-labelledby="region-pulse-title"><div class="panel-head"><div><h2 id="region-pulse-title">${t("regionPulse")}</h2><p class="muted">${t("regionPulseSub")}</p></div>${button("viewAll", "navigate", "", "ghost", "regions")}</div><div class="status-chart-content"><div class="donut-wrap"><svg viewBox="0 0 220 220" class="status-donut" role="group" aria-label="${t("regionPulse")}"><circle cx="110" cy="110" r="80" fill="none" stroke="#edf1ef" stroke-width="25"/>${arcs}</svg><button class="donut-total" ${chartFilterAttrs()} aria-label="${t("allRegions")}: ${total}"><strong>${total}</strong><span>${t("totalRegions")}</span></button></div><div class="chart-legend">${statuses.map((status) => `<button class="chart-legend-row" ${chartFilterAttrs(status)} aria-label="${esc(chartStatusLabel(status))}: ${counts[status]}. ${t("viewMatching")}"><span class="chart-swatch chart-${status}" aria-hidden="true"></span><span class="chart-legend-label">${chartStatusLabel(status)}</span><strong>${counts[status]}</strong><small>${total ? Math.round((counts[status] / total) * 100) : 0}%</small></button>`).join("")}<p class="chart-explanation">${t("waitingHelp")}</p></div></div><div class="chart-quick-filters"><button ${chartFilterAttrs("open")}>${icon("clock")}<span>${t("awaitingPickup")}</span><strong>${state.regions.filter((x) => x.status === "open").length}</strong></button><button ${chartFilterAttrs("", "unassigned")}>${icon("box")}<span>${t("unassignedRegions")}</span><strong>${unassignedRegions().length}</strong></button></div><p class="chart-footnote">${t("chartHint")}</p></section><section class="panel team-chart-panel" aria-labelledby="team-progress-title"><div class="panel-head"><div><h2 id="team-progress-title">${t("teamProgress")}</h2><p class="muted">${t("teamProgressSub")}</p></div><span class="chart-assignment-total">${state.regions.reduce((n, x) => n + x.assignments.length, 0)} ${t("assignmentsLabel")}</span></div><div class="team-chart-legend">${statuses.map((status) => `<span><i class="chart-swatch chart-${status}" aria-hidden="true"></i>${chartStatusLabel(status, true)}</span>`).join("")}</div><div class="team-chart-rows">${rows || `<p class="muted small">${t("noEmployees")}</p>`}</div><p class="chart-footnote">${t("sharedChartHelp")}</p></section></div>`;
}
function openRegionBreakdown(status = "", employee = "") {
  if (!isManager()) return;
  page = "regions";
  view = "list";
  mobileOpen = false;
  filters = {
    search: "",
    status: ["open", "progress", "done", "active"].includes(status)
      ? status
      : "",
    assignee:
      employee === "unassigned" || employees().some((p) => p.id === employee)
        ? employee
        : "",
  };
  closeModal();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function planCell(date, routeId, row) {
  return state.planning.cells.find(c => c.date === date && c.routeId === routeId && c.row === row) ??
    { date, routeId, row, employeeIds: [], note: "" };
}
function setPlanCell(date, routeId, row, ids, note = "") {
  if (!isManager() || !validPlanDate(date) || !PLAN_ROUTES.some(r => r.id === routeId) || ![0, 1].includes(row)) return false;
  const selected = [...new Set(ids)];
  if (!selected.every(id => employees().some(p => p.id === id))) return false;
  if (state.planning.cells.some(c => c.date === date && (c.routeId !== routeId || c.row !== row) && c.employeeIds.some(id => selected.includes(id)))) return false;
  const cell = { date, routeId, row, employeeIds: selected, note: note.slice(0, 500) };
  state.planning.cells = state.planning.cells.filter(c => !(c.date === date && c.routeId === routeId && c.row === row));
  if (selected.length || cell.note) state.planning.cells.push(cell);
  return true;
}
function planDateLabel(date, weekday = false) {
  return new Intl.DateTimeFormat(locale(), { timeZone: "UTC", ...(weekday ? { weekday: "long" } : { day: "numeric", month: "short", year: "numeric" }) }).format(new Date(date + "T12:00:00Z"));
}
function planningWorkBanner() {
  return state.planning.activeDate ? `<div class="work-date-banner">${icon("calendar")}<span>${t("activeWork")} <strong>${planDateLabel(state.planning.activeDate)}</strong></span>${button("planner", "navigate", "", "ghost", "planner")}</div>` : "";
}
function plannerPage() {
  const manager = isManager();
  const days = Array.from({ length: 5 }, (_, i) => shiftDate(planWeek, i));
  const cells = state.planning.cells.filter(c => days.includes(c.date));
  const filled = cells.filter(c => c.employeeIds.length).length;
  const toolbar = `<div class="planner-toolbar"><div class="week-controls">${button("previousWeek", "plan-prev", "chevron", "ghost")}
    <div class="field"><label for="plan-week">${t("weekOf")}</label><input type="date" id="plan-week" value="${planWeek}"></div>
    ${button("nextWeek", "plan-next", "chevron", "ghost")}${button("currentWeek", "plan-current", "", "ghost")}</div>
    <div class="planner-summary"><strong>${manager ? filled + "/40" : days.filter(date => cells.some(c => c.date === date && c.employeeIds.includes(session))).length + "/5"}</strong> ${t(manager ? "planFill" : "plannedDays")}</div></div>`;
  const board = manager ? `<section class="panel planner-panel"><p class="planner-scroll-hint">${t("scrollWeek")}</p><div class="planner-scroll" tabindex="0" role="region" aria-label="${t("planner")}"><table class="planner-table"><thead><tr><th scope="col">${t("routeLabel")}</th>${days.map(date => `<th scope="col" class="${date === day() ? "is-today" : ""}"><span>${planDateLabel(date, true)}</span><small>${planDateLabel(date)}</small></th>`).join("")}</tr></thead><tbody>${PLAN_ROUTES.map(route => [0, 1].map(row => `<tr>${row === 0 ? `<th scope="rowgroup" rowspan="2"><span class="route-code">${route.code}</span><strong>${route.name}</strong></th>` : ""}${days.map(date => {
    const c = planCell(date, route.id, row);
    return `<td class="${date === day() ? "is-today" : ""}"><button class="plan-cell ${c.employeeIds.length ? "filled" : "vacant"}" data-action="plan-edit" data-date="${date}" data-route="${route.id}" data-row="${row}" aria-label="${esc(route.name + ", " + planDateLabel(date) + ", " + t("staffRow") + " " + (row + 1))}"><span class="plan-row-label">${t("staffRow")} ${row + 1}</span>${c.employeeIds.map(id => `<span class="plan-person">${esc(state.people.find(p => p.id === id)?.name ?? "")}</span>`).join("") || `<span class="plan-vacancy">${icon("plus")}${t("emptySlot")}</span>`}${c.note ? `<small class="plan-cell-note">${esc(c.note)}</small>` : ""}</button></td>`;
  }).join("")}</tr>`).join("")).join("")}</tbody></table></div><div class="table-footer"><span>${t("planSample")}</span><span>${t("localSaved")}</span></div></section>` :
  `<div class="personal-plan">${days.map(date => {
    const mine = cells.filter(c => c.date === date && c.employeeIds.includes(session));
    return `<section class="panel personal-plan-day"><div><h2>${planDateLabel(date, true)}</h2><p class="muted small">${planDateLabel(date)}</p></div>${mine.map(c => `<div class="personal-plan-route"><strong>${PLAN_ROUTES.find(r => r.id === c.routeId).name}</strong><span>${t("staffRow")} ${c.row + 1}</span>${c.note ? `<p>${esc(c.note)}</p>` : ""}</div>`).join("") || `<p class="muted">${t("noPlannedWork")}</p>`}</section>`;
  }).join("")}</div>`;
  return `${pageHeading(t(manager ? "planner" : "myPlan"), t(manager ? "plannerSub" : "planReadOnly"), manager ? button("printPlan", "plan-print", "", "ghost") : "")}${toolbar}${board}${manager ? `<div class="planner-apply panel"><div><h2>${t("activeWork")}</h2><p>${t("planStatus")}</p>${state.planning.activeDate ? `<strong>${t("workDate")}: ${planDateLabel(state.planning.activeDate)}</strong>` : ""}</div><div class="planner-apply-controls"><div class="field"><label for="plan-day">${t("workDate")}</label><select id="plan-day">${days.map(date => `<option value="${date}" ${planDay === date ? "selected" : ""}>${planDateLabel(date, true)} · ${planDateLabel(date)}</option>`).join("")}</select></div>${button("useDay", "plan-apply", "check", "primary")}</div></div>${!filled ? `<p class="muted">${t("planEmptyWeek")}</p>` : ""}` : ""}`;
}
function editPlanCell(date, routeId, row) {
  if (!isManager() || !validPlanDate(date) || ![0, 1].includes(row)) return;
  const route = PLAN_ROUTES.find(r => r.id === routeId);
  if (!route) return;
  const c = planCell(date, routeId, row);
  const unavailable = new Set(state.planning.cells.filter(x => x.date === date && (x.routeId !== routeId || x.row !== row)).flatMap(x => x.employeeIds));
  showModal(t("editStaff"), `<form id="plan-cell-form" data-date="${date}" data-route="${routeId}" data-row="${row}"><div class="modal-body"><h3>${route.name} · ${t("staffRow")} ${row + 1}</h3><p class="muted">${planDateLabel(date, true)} · ${planDateLabel(date)}</p><p class="small">${t("planEditHelp")}</p><div class="assignment-options">${employees().map(p => `<label class="assignment-option ${unavailable.has(p.id) ? "plan-unavailable" : ""}"><input type="checkbox" name="employeeIds" value="${esc(p.id)}" ${c.employeeIds.includes(p.id) ? "checked" : ""} ${unavailable.has(p.id) ? "disabled" : ""}>${avatar(p)}<span><strong>${esc(p.name)}</strong><small>${unavailable.has(p.id) ? t("alreadyAssigned") : t(p.job)}</small></span></label>`).join("")}</div><div class="field plan-note-field"><label for="plan-note">${t("planNote")}</label><textarea id="plan-note" name="note" maxlength="500" placeholder="${t("planNoteHint")}">${esc(c.note)}</textarea></div><p id="plan-error" class="error" role="alert"></p></div><div class="modal-footer">${button("cancel", "close")}<button type="submit" class="primary">${t("save")}</button></div></form>`, "", "plan-cell");
}
function applyPlanDay(date) {
  if (!isManager() || !validPlanDate(date)) return false;
  const planning = state.planning;
  // Capture the outgoing day's operational state, including manual changes.
  const snapshot = () => state.regions.filter(r => PLAN_ROUTES.some(route => route.id === r.id)).map(r => ({ id: r.id, assignments: r.assignments.map(a => ({ ...a })) }));
  if (planning.activeDate) planning.runs[planning.activeDate] = snapshot();
  const prior = planning.runs[date] ?? [];
  for (const route of PLAN_ROUTES) {
    let region = getRegion(route.id);
    if (!region) {
      region = { id: route.id, name: route.name, title: route.name, code: route.code, ref: "REG-" + route.code,
        description: pair(`Process shipments for ${route.name}.`, `Hantera försändelser till ${route.name}.`), assignments: [], status: "open", notes: [] };
      state.regions.push(region);
    }
    region.name = region.title = route.name;
    region.code = route.code;
    region.ref = "REG-" + route.code;
    const previous = prior.find(r => r.id === route.id)?.assignments ?? [];
    const ids = [...new Set([0, 1].flatMap(row => planCell(date, route.id, row).employeeIds))];
    region.assignments = ids.map(employeeId => {
      const kept = previous.find(a => a.employeeId === employeeId);
      return kept ? { ...kept } : { employeeId, status: "open", startedAt: null, completedAt: null };
    });
    refreshRegionStatus(region);
  }
  planning.activeDate = date;
  planning.runs[date] = snapshot();
  save();
  return true;
}
function plannerAction(action, b) {
  if (action === "plan-prev" || action === "plan-next" || action === "plan-current") {
    planWeek = action === "plan-current" ? mondayOf() : shiftDate(planWeek, action === "plan-prev" ? -7 : 7);
    planDay = planWeek; render(); return true;
  }
  if (!isManager()) return false;
  if (action === "plan-edit") { editPlanCell(b.dataset.date, b.dataset.route, Number(b.dataset.row)); return true; }
  if (action === "plan-print") { window.print(); return true; }
  if (action === "plan-apply") {
    showModal(t("activatePlan"), `<div class="modal-body"><h3>${planDateLabel(planDay, true)} · ${planDateLabel(planDay)}</h3><p>${t("activateHelp")}</p></div>`, `${button("cancel", "close")}${button("useDay", "plan-apply-confirm", "check", "primary", planDay)}`, "plan-apply"); return true;
  }
  if (action === "plan-apply-confirm") {
    if (applyPlanDay(b.dataset.id)) { closeModal(); render(); toast(t("planApplied")); } return true;
  }
  return false;
}

function managerDashboard() {
  return `${pageHeading(`${t("welcome")} ${esc(user().name.split(" ")[0])}.`, t("overviewSub"), button("planner", "navigate", "calendar", "primary", "planner"))}<div class="date-label" style="margin-top:-13px;margin-bottom:23px">${icon("calendar")}${historyDate(new Date().toISOString())} · ${t("stationName")}</div>${planningWorkBanner()}${attendanceTeaser()}${dashboardCharts()}<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h2>${t("regionOverview")}</h2><p class="muted">${t("regionSub")}</p></div>${button("viewAll", "navigate", "", "ghost", "regions")}</div>${regionTable(sortRegions(state.regions))}<div class="table-footer"><span>${state.regions.length} ${t("regionCount")}</span><span>${t("localTime")}</span></div></section><div class="section-stack"><section class="panel"><div class="panel-head"><h2>${t("stationName")}</h2>${icon("pin")}</div><div class="mini-map">${mapSvg()}<span class="map-overlay">${t("schematic")}</span></div><div class="hub-info"><strong>${t("hubSub")}</strong><p>${t("hubAddress")}</p><div class="hub-numbers"><div><strong>${String(state.regions.length).padStart(2, "0")}</strong><small>${t("regions")}</small></div><div><strong>${unassignedRegions().length.toString().padStart(2, "0")}</strong><small>${t("unassigned")}</small></div></div></div></section><section class="panel"><div class="panel-head"><h2>${t("recentActivity")}</h2></div>${activityRows(state.activity.slice(0, 5))}</section></div></div>`;
}

function sortRegions(items) {
  const rank = { progress: 0, open: 1, done: 2 };
  return [...items].sort(
    (a, b) =>
      rank[a.status] - rank[b.status] ||
      state.regions.findIndex((r) => r.id === a.id) -
        state.regions.findIndex((r) => r.id === b.id),
  );
}

function regionTable(items, employeeContext = "") {
  if (!items.length) return empty("noRegions", "noRegionsSub");
  return `<div class="table-wrap"><table class="region-table"><thead><tr><th>${t("region")}</th><th>${t(employeeContext ? "employeeStatus" : "overallStatus")}</th><th>${t("assignee")}</th><th>${t("scanStarted")}</th><th>${t("scanFinished")}</th></tr></thead><tbody>${items
    .map((r) => {
      const a = employeeContext ? assignmentFor(r, employeeContext) : null,
        start =
          a?.startedAt ??
          r.assignments
            .map((a) => a.startedAt)
            .filter(Boolean)
            .sort()[0],
        end = a
          ? a.completedAt
          : r.status === "done"
            ? r.assignments
                .map((a) => a.completedAt)
                .filter(Boolean)
                .sort()
                .at(-1)
            : null;
      return `<tr><td><button class="region-title" data-action="detail" data-id="${esc(r.id)}">${esc(r.name)}</button><div class="region-meta"><span class="id-label">${esc(r.ref)}</span>${t("stationName")}</div></td><td>${badge(r, Boolean(employeeContext))}${employeeContext ? "" : assignmentProgress(r)}</td><td>${regionPeople(r)}</td><td class="clock-value">${start ? clockLabel(start) : "—"}</td><td class="clock-value">${end ? clockLabel(end) : "—"}</td></tr>`;
    })
    .join("")}</tbody></table></div>`;
}

function empty(title, sub) {
  return `<div class="empty">${icon("box")}<h3>${t(title)}</h3>${t(sub)}</div>`;
}
function filteredRegions(base = state.regions) {
  const employee = employees().find((p) => p.id === filters.assignee);
  const candidates = employee
    ? base
        .filter((r) => assignmentFor(r, employee.id))
        .map((r) => ({ ...r, status: assignmentFor(r, employee.id).status }))
    : base;
  return sortRegions(
    candidates.filter(
      (r) =>
        (!filters.status ||
          (filters.status === "active"
            ? r.status !== "done"
            : r.status === filters.status)) &&
        (!filters.assignee ||
          (filters.assignee === "unassigned"
            ? r.assignments.length === 0
            : Boolean(assignmentFor(r, filters.assignee)))) &&
        (!filters.search ||
          [r.name, r.code, r.ref]
            .join(" ")
            .toLocaleLowerCase(locale())
            .includes(filters.search.toLocaleLowerCase(locale()))),
    ),
  );
}

function options(values, selected, blank = "") {
  return `${blank ? `<option value="">${t(blank)}</option>` : ""}${values.map(([v, label]) => `<option value="${esc(v)}" ${v === selected ? "selected" : ""}>${esc(label)}</option>`).join("")}`;
}
function regionToolbar() {
  return `<div class="toolbar"><div class="search">${icon("search")}<input id="region-search" type="search" aria-label="${t("search")}" placeholder="${t("search")}" value="${esc(filters.search)}"></div><select data-filter="status" aria-label="${t("status")}">${options([["active", t("activeRegions")], ...["open", "progress", "done"].map((s) => [s, t(s)])], filters.status, "allStatuses")}</select><select data-filter="assignee" aria-label="${t("assignee")}">${options([["unassigned", t("unassigned")], ...employees().map((p) => [p.id, p.name])], filters.assignee, "allEmployees")}</select><div class="view-toggle">${["list", "board"].map((v) => `<button class="${view === v ? "active" : ""}" data-action="view" data-id="${v}" aria-label="${t(v)}" aria-pressed="${view === v}">${icon(v)}</button>`).join("")}</div></div>`;
}

function regionCard(r, employeeMode = false, employeeContext = "") {
  const own = assignmentFor(r),
    display = employeeMode && own ? { ...r, status: own.status } : r;
  return `<article class="region-card shipping-region-card"><div class="region-card-top"><span class="region-code">${esc(r.code)}</span>${badge(display, employeeMode || Boolean(employeeContext))}</div><button class="region-title" data-action="detail" data-id="${esc(r.id)}">${esc(r.name)}</button><p class="region-station">${icon("pin")}${t("stationName")}</p>${employeeMode ? `<div class="region-timing"><span>${t("scanStarted")}<strong>${own?.startedAt ? clockLabel(own.startedAt) : "—"}</strong></span><span>${t("scanFinished")}<strong>${own?.completedAt ? clockLabel(own.completedAt) : "—"}</strong></span></div>` : `<div class="region-card-crew">${regionPeople(r)}</div>${employeeContext ? "" : assignmentProgress(r)}`}${employeeMode ? (own?.status === "open" ? button("startScanning", "start", "scan", "primary", r.id) : own?.status === "progress" ? button("markDone", "finish", "check", "primary", r.id) : button("viewDetails", "detail", "", "", r.id)) : button("viewDetails", "detail", "", "", r.id)}</article>`;
}

function regionBoard(items, employeeContext = "") {
  return `<div class="board">${["open", "progress", "done"]
    .map(
      (s) =>
        `<section class="board-column"><div class="board-heading"><span class="badge ${s}">${t(s)}</span><span class="muted">${items.filter((x) => x.status === s).length}</span></div>${
          items
            .filter((x) => x.status === s)
            .map((x) => regionCard(x, false, employeeContext))
            .join("") ||
          `<p class="tiny muted" style="padding:12px 0">${t("noRegions")}</p>`
        }</section>`,
    )
    .join("")}</div>`;
}
function managerRegions() {
  const items = filteredRegions(),
    employee = employees().find((p) => p.id === filters.assignee),
    selected = Boolean(filters.status || filters.assignee || filters.search);
  return `${pageHeading(t("allRegions"), t("regionSub"), button("assignRegion", "assign-regions", "plus", "primary"))}<section class="panel"><div class="panel-head"><h2>${t("regionOverview")} <span class="muted small">(5)</span></h2>${button("backOverview", "navigate", "", "ghost", "overview")}</div>${regionToolbar()}${selected ? `<div class="filter-context"><div><strong>${employee ? esc(employee.name) : filters.assignee === "unassigned" ? t("unassignedRegions") : t("acrossTeam")}${filters.status ? " · " + t(filters.status === "active" ? "activeRegions" : filters.status) : ""} (${items.length})</strong><p>${t(employee ? "employeeFilterHelp" : "regionFilterHelp")}</p></div>${button("clearFilters", "clear-filters", "close", "ghost")}</div>` : ""}${view === "board" ? regionBoard(items, employee?.id ?? "") : regionTable(items, employee?.id ?? "")}<div class="table-footer"><span>${t("showing")} ${items.length} ${t("of")} 5 ${t("regionCount")}</span><span>${t("localTime")}</span></div></section>`;
}

function teamPage() {
  return `${pageHeading(t("team"), t("teamSub"), button("addEmployee", "add-employee", "plus", "primary"))}<div class="employee-grid">${employees()
    .map((p) => {
      const regions = regionsFor(p.id);
      return `<article class="panel employee-card"><div class="employee-card-top">${avatar(p, true)}<span class="demo-pill">${t(p.job)}</span></div><h2>${esc(p.name)}</h2><p>${t("stationName")}</p><div class="employee-contact"><span>${icon("mail")}${esc(p.email)}</span><span>${icon("phone")}${esc(p.phone) || t("phoneMissing")}</span></div><div class="employee-stats"><div><strong>${regions.length}</strong><small>${t("assignedRegions")}</small></div><div><strong>${regions.filter((r) => r.status === "progress").length}</strong><small>${t("inProgress")}</small></div><div><strong>${regions.filter((r) => r.status === "done").length}</strong><small>${t("completed")}</small></div></div>${button("viewEmployee", "employee", "", "", p.id)}${button("assignRegion", "assign-regions", "plus", "ghost", p.id)}</article>`;
    })
    .join("")}</div>`;
}

function employeePage() {
  const p = employees().find((p) => p.id === employeeId);
  if (!p) return teamPage();
  const regions = regionsFor(p.id);
  return `${pageHeading(t("employeeOverview"), t("teamSub"), button("backTeam", "navigate", "", "", "team"))}<section class="panel employee-banner">${avatar(p, true)}<div><h2>${esc(p.name)}</h2><p>${t(p.job)} · ${esc(p.email)}${p.phone ? " · " + esc(p.phone) : ""}</p></div>${button("assignRegion", "assign-regions", "plus", "primary", p.id)}</section><div class="tabs" role="group" aria-label="${t("employeeOverview")}">${[
    ["regions", "currentRegions"],
    ["history", "history"],
  ]
    .map(
      ([id, label]) =>
        `<button data-action="employee-manager-tab" data-id="${id}" class="${employeeManagerTab === id ? "active" : ""}" aria-pressed="${employeeManagerTab === id}">${icon(id === "history" ? "clock" : "regions")}${t(label)}</button>`,
    )
    .join(
      "",
    )}</div>${employeeManagerTab === "history" ? historyContent(p.id) : `${stats(regions, false)}<section class="panel"><div class="panel-head"><h2>${t("assignedRegions")} <span class="muted small">(${regions.length})</span></h2>${button("viewHistory", "employee-history", "clock", "ghost", p.id)}</div>${regionTable(sortRegions(regions), p.id)}</section>`}`;
}
function employeeDashboard() {
  const mine = regionsFor(session),
    items = mine.filter((r) =>
      employeeTab === "done" ? r.status === "done" : r.status !== "done",
    );
  return `${pageHeading(t("myDay"), `${t("welcome")} ${esc(user().name.split(" ")[0])}. ${t("myDaySub")}`)}${planningWorkBanner()}<div class="tabs" role="group" aria-label="${t("regions")}">${[
    ["mine", "myAssigned", mine.filter((r) => r.status !== "done").length],
    ["done", "completed", mine.filter((r) => r.status === "done").length],
  ]
    .map(
      ([id, label, count]) =>
        `<button class="${employeeTab === id ? "active" : ""}" data-action="employee-tab" data-id="${id}" aria-pressed="${employeeTab === id}">${t(label)} (${count})</button>`,
    )
    .join("")}</div>${
    items.length
      ? `<div class="employee-region-grid">${sortRegions(items)
          .map((r) => regionCard(r, true))
          .join("")}</div>`
      : empty("noMine", "noMineSub")
  }`;
}

function premisesGate() {
  const inside = premisesMode === "inside";
  return `<section class="premises-gate ${inside ? "inside" : "outside"}" aria-labelledby="premises-gate-title"><div class="gate-heading"><strong id="premises-gate-title">${icon("shield")}${t("premisesCheck")}</strong><span>${t("simulated")}</span></div><div class="premises-options" role="group" aria-label="${t("premisesCheck")}">${["inside", "outside"].map((mode) => `<button type="button" class="${premisesMode === mode ? "selected" : ""}" data-action="premises-mode" data-id="${mode}" aria-pressed="${premisesMode === mode}">${icon(mode === "inside" ? "pin" : "logout")}${t(mode === "inside" ? "insidePremises" : "outsidePremises")}</button>`).join("")}</div><div class="gate-result">${icon(inside ? "check" : "close")}<strong>${t(inside ? "gateInside" : "gateOutside")}</strong></div><p>${t("gateHelp")}</p><small>${t("gateSimulation")}</small></section>`;
}
function clockLabel(at) {
  return new Intl.DateTimeFormat(locale(), {
    timeZone: "Europe/Stockholm",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(at));
}
function historyDate(at) {
  return new Intl.DateTimeFormat(locale(), {
    timeZone: "Europe/Stockholm",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(at));
}
function stockholmDate(at) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(at));
}
function durationLabel(ms) {
  if (ms < 60000)
    return `${Math.max(0, Math.floor(ms / 1000))} ${t("secondsShort")}`;
  const minutes = Math.max(0, Math.floor(ms / 60000));
  return `${Math.floor(minutes / 60)} ${t("hoursShort")} ${minutes % 60} ${t("minutesShort")}`;
}
function sourceTag(record) {
  return `<span class="record-tag ${record.sample ? "sample" : "live"}">${t(record.sample ? "sampleRecord" : "liveDemoRecord")}</span>`;
}
function employeeSessionBanner() {
  const record = currentAttendance();
  if (!record) return "";
  return `<section class="employee-session-banner"><span class="session-check">${icon("shield")}</span><div><strong>${t("signedInAt")} ${clockLabel(record.loginAt)}</strong><span>${t("premisesPassed")} · ${t("simulated")}</span><p>${t("signOutHelp")}</p></div>${button("signOut", "logout", "logout", "")}</section>`;
}
function attendanceTeaser() {
  const open = state.attendance.filter((x) => !x.logoutAt).length,
    today = state.attendance.filter(
      (x) => stockholmDate(x.loginAt) === day(),
    ).length;
  return `<section class="attendance-teaser"><span class="session-check">${icon("clock")}</span><div><strong>${t("openSessions")}: ${open}</strong><span>${today} ${t("attendanceToday")} · ${t("simulated")}</span></div>${button("attendanceHistory", "navigate", "", "ghost", "history")}</section>`;
}
function historyData(employeeId = "") {
  const id = employeeId || historyFilters.employee,
    cutoff =
      historyFilters.range === "7"
        ? day(-6)
        : historyFilters.range === "30"
          ? day(-29)
          : "";
  const matches = (x, at) =>
    (!id || x.employeeId === id) && (!cutoff || stockholmDate(at) >= cutoff);
  return {
    sessions: state.attendance
      .filter((x) => matches(x, x.loginAt))
      .sort((a, b) => b.loginAt.localeCompare(a.loginAt)),
    events: state.employeeEvents
      .filter((x) => matches(x, x.at))
      .sort((a, b) => b.at.localeCompare(a.at)),
    blocked: state.accessAttempts
      .filter((x) => matches(x, x.at))
      .sort((a, b) => b.at.localeCompare(a.at)),
  };
}
function historyStats(data) {
  const closedTime = data.sessions.reduce(
    (ms, x) =>
      ms + (x.logoutAt ? new Date(x.logoutAt) - new Date(x.loginAt) : 0),
    0,
  );
  const values = [
    ["recordedSessions", data.sessions.length, "calendar"],
    ["openSessions", data.sessions.filter((x) => !x.logoutAt).length, "clock"],
    ["closedSessionTime", durationLabel(closedTime), "logout"],
    [
      "completedHistory",
      data.events.filter((x) => x.kind === "activityDone").length,
      "check",
    ],
  ];
  return `<div class="stats history-stats">${values.map(([label, value, ico]) => `<div class="stat"><span class="stat-label">${t(label)}${icon(ico)}</span><span class="stat-number">${esc(value)}</span></div>`).join("")}</div>`;
}
function historyPerson(id) {
  const p = employees().find((p) => p.id === id);
  return p
    ? `<button class="history-person" data-action="employee-history" data-id="${esc(id)}">${avatar(p)}<span>${esc(p.name)}</span></button>`
    : "—";
}
function attendanceTable(records) {
  if (!records.length) return empty("noHistory", "noHistoryHelp");
  return `<div class="table-wrap"><table class="history-table"><thead><tr><th>${t("employee")}</th><th>${t("historyDateLabel")}</th><th>${t("signInTime")}</th><th>${t("signOutTime")}</th><th>${t("sessionDuration")}</th><th>${t("recordSource")}</th><th>${t("viewRecord")}</th></tr></thead><tbody>${records.map((x) => `<tr><td>${historyPerson(x.employeeId)}</td><td class="history-date">${historyDate(x.loginAt)}</td><td><span class="clock-value">${clockLabel(x.loginAt)}</span><small class="history-secondary">${t("premisesPassed")}</small></td><td>${x.logoutAt ? `<span class="clock-value">${clockLabel(x.logoutAt)}</span>${stockholmDate(x.logoutAt) !== stockholmDate(x.loginAt) ? `<small class="history-secondary">${historyDate(x.logoutAt)}</small>` : ""}` : `<span class="open-session-label">${t("sessionOpen")}</span><small class="history-secondary">${t("openSession")}</small>`}</td><td><span class="clock-value">${durationLabel(new Date(x.logoutAt ?? Date.now()) - new Date(x.loginAt))}</span>${!x.logoutAt ? `<small class="history-secondary">${t("ongoing")}</small>` : ""}</td><td>${sourceTag(x)}</td><td>${button("viewRecord", "session-detail", "", "ghost", x.id)}</td></tr>`).join("")}</tbody></table></div>`;
}
function employeeEventsTable(records, emptyMessage = true) {
  if (!records.length)
    return emptyMessage
      ? empty("noHistory", "noHistoryHelp")
      : `<p class="muted small">${t("noSessionRegions")}</p>`;
  return `<div class="table-wrap"><table class="history-table event-history-table"><thead><tr><th>${t("eventTime")}</th><th>${t("employee")}</th><th>${t("regionEvent")}</th><th>${t("region")}</th><th>${t("recordSource")}</th></tr></thead><tbody>${records
    .map((x) => {
      const actor = state.people.find((p) => p.id === x.actorId);
      return `<tr><td class="history-date">${historyDate(x.at)}<small class="history-secondary clock-value">${clockLabel(x.at)}</small></td><td>${historyPerson(x.employeeId)}</td><td><span class="event-kind ${x.kind === "activityDone" ? "completed-event" : ""}">${icon(x.kind === "activityDone" ? "check" : x.kind === "activityNote" ? "note" : "regions")}${t(x.kind)}</span>${actor && x.actorId !== x.employeeId ? `<small class="history-secondary">${t("performedBy")}: ${esc(actor.name)}</small>` : ""}</td><td>${x.regionId && getRegion(x.regionId) ? `<button class="region-title" data-action="detail" data-id="${esc(x.regionId)}">${esc(localText(x.regionTitle))}</button>` : `<strong class="history-region-title">${esc(localText(x.regionTitle))}</strong>`}<small class="history-secondary">${esc(x.regionRef)}</small></td><td>${sourceTag(x)}</td></tr>`;
    })
    .join("")}</tbody></table></div>`;
}
function blockedAttemptsTable(records) {
  if (!records.length) return empty("noHistory", "noHistoryHelp");
  return `<div class="table-wrap"><table class="history-table"><thead><tr><th>${t("eventTime")}</th><th>${t("employee")}</th><th>${t("blockedReason")}</th><th>${t("recordSource")}</th></tr></thead><tbody>${records.map((x) => `<tr><td class="history-date">${historyDate(x.at)}<small class="history-secondary clock-value">${clockLabel(x.at)}</small></td><td>${historyPerson(x.employeeId)}</td><td><span class="blocked-reason">${icon("shield")}${t("outsideReason")}</span></td><td>${sourceTag(x)}</td></tr>`).join("")}</tbody></table></div>`;
}
function historyToolbar(employeeId = "") {
  return `<div class="history-toolbar">${
    !employeeId
      ? `<div class="history-filter"><label for="history-employee">${t("employee")}</label><select id="history-employee" data-history-filter="employee">${options(
          employees().map((p) => [p.id, p.name]),
          historyFilters.employee,
          "allEmployees",
        )}</select></div>`
      : ""
  }<div class="history-filter"><label for="history-range">${t("dateRange")}</label><select id="history-range" data-history-filter="range">${options(
    [
      ["7", t("last7")],
      ["30", t("last30")],
      ["all", t("allHistory")],
    ],
    historyFilters.range,
  )}</select></div><span>${icon("clock")}${t("localTime")}</span></div>`;
}
function historyContent(employeeId = "") {
  const data = historyData(employeeId),
    records =
      historyType === "activity"
        ? data.events
        : historyType === "blocked"
          ? data.blocked
          : data.sessions;
  return `${historyStats(data)}<section class="panel history-panel"><div class="panel-head"><div><h2>${t("attendanceHistory")}</h2><p class="muted">${t("historySeedHelp")}</p></div></div>${historyToolbar(employeeId)}<div class="tabs history-tabs" role="group" aria-label="${t("history")}">${[
    ["attendance", "attendance", data.sessions.length],
    ["activity", "employeeActivity", data.events.length],
    ["blocked", "blockedAttempts", data.blocked.length],
  ]
    .map(
      ([id, label, count]) =>
        `<button data-action="history-type" data-id="${id}" class="${historyType === id ? "active" : ""}" aria-pressed="${historyType === id}">${t(label)} <span class="muted">(${count})</span></button>`,
    )
    .join(
      "",
    )}</div>${historyType === "activity" ? employeeEventsTable(records.slice(0, historyLimit)) : historyType === "blocked" ? blockedAttemptsTable(records.slice(0, historyLimit)) : attendanceTable(records.slice(0, historyLimit))}<div class="table-footer"><span>${t("showing")} ${Math.min(records.length, historyLimit)} ${t("of")} ${records.length}</span>${records.length > historyLimit ? button("showMore", "history-more", "", "ghost") : ""}</div></section><p class="history-disclaimer">${icon("shield")}${t("attendanceNote")}</p>`;
}
function historyPage() {
  return `${pageHeading(t("attendanceHistory"), t("attendanceSub"))}${historyContent()}`;
}
function sessionDetail(id) {
  if (!isManager()) return;
  const record = state.attendance.find((x) => x.id === id);
  if (!record) return;
  const p = employees().find((p) => p.id === record.employeeId),
    end = record.logoutAt ?? new Date().toISOString();
  const events = state.employeeEvents
    .filter(
      (x) =>
        x.employeeId === record.employeeId &&
        x.at >= record.loginAt &&
        x.at <= end,
    )
    .sort((a, b) => a.at.localeCompare(b.at));
  showModal(
    t("sessionDetails"),
    `<div class="modal-body"><div class="session-modal-person">${avatar(p, true)}<div><h3>${esc(p?.name ?? "")}</h3><p>${historyDate(record.loginAt)} · ${sourceTag(record)}</p></div></div><dl class="detail-grid"><div><dt>${t("signInTime")}</dt><dd class="clock-value">${clockLabel(record.loginAt)}</dd></div><div><dt>${t("signOutTime")}</dt><dd class="clock-value">${record.logoutAt ? `${clockLabel(record.logoutAt)}${stockholmDate(record.logoutAt) !== stockholmDate(record.loginAt) ? " · " + historyDate(record.logoutAt) : ""}` : t("stillOpen")}</dd></div><div><dt>${t("sessionDuration")}</dt><dd>${durationLabel(new Date(end) - new Date(record.loginAt))}${!record.logoutAt ? " · " + t("ongoing") : ""}</dd></div><div><dt>${t("endReason")}</dt><dd>${t(!record.logoutAt ? "stillOpen" : record.endReason === "switch" ? "accountSwitch" : "manualSignOut")}</dd></div></dl><div class="session-verification">${icon("shield")}<span>${t("premisesPassed")}<small>${t("simulated")} · Jönköping</small></span></div><h3 style="margin-top:24px">${t("sessionRegions")} <span class="muted small">(${events.length})</span></h3><p class="muted small">${t("sessionRegionsHelp")}</p><div class="session-event-list">${events.map((x) => `<div class="session-event"><span class="session-event-icon ${x.kind === "activityDone" ? "done" : ""}">${icon(x.kind === "activityDone" ? "check" : "regions")}</span><div><strong>${esc(localText(x.regionTitle))}</strong><small>${t(x.kind)} · ${esc(x.regionRef)}${x.actorId !== record.employeeId ? " · " + esc(state.people.find((p) => p.id === x.actorId)?.name ?? "") : ""}</small></div><time>${clockLabel(x.at)}</time></div>`).join("") || `<p class="muted small">${t("noSessionRegions")}</p>`}</div></div>`,
    button("close", "close"),
    "session-detail",
    id,
  );
}

function settingsPage() {
  return `${pageHeading(t("settings"), t("settingsSub"))}<section class="panel settings-panel"><div class="settings-row"><div><strong>${t("language")}</strong><p>${t("languageHelp")}</p></div>${langs()}</div><div class="settings-row"><div><strong>${t("storageTitle")}</strong><p>${t("storageHelp")}</p><p>${t("demoNote")}</p></div></div>${isManager() ? `<div class="settings-row"><div><strong>${t("resetTitle")}</strong><p>${t("resetHelp")}</p></div>${button("reset", "reset", "refresh", "danger")}</div>` : ""}</section>`;
}
function render() {
  document.documentElement.lang = lang;
  document.title = `Station · ${t("operations")}`;
  document.getElementById("app").innerHTML = user()
    ? shell()
    : `${storageFailure ? `<div class="storage-warning">${t("storageError")}</div>` : ""}${login()}`;
}
let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 4200);
}
function clearToast() {
  clearTimeout(toastTimer);
  document.getElementById("toast").classList.remove("show");
}
const modal = document.getElementById("modal");
let modalState = null;
function closeModal() {
  modal.close();
  modalState = null;
  modal.innerHTML = "";
}
function showModal(title, body, footer = "", kind = "", id = "") {
  modalState = { kind, id };
  modal.innerHTML = `<div class="modal-header"><h2>${title}</h2><button class="ghost icon-button" data-action="close" aria-label="${t("close")}">${icon("close")}</button></div>${body}${footer ? `<div class="modal-footer">${footer}</div>` : ""}`;
  if (!modal.open) modal.showModal();
}
function field(
  name,
  label,
  value = "",
  type = "text",
  extra = "",
  required = false,
) {
  return `<div class="field"><label for="f-${name}">${t(label)}${required ? " *" : ""}</label><input id="f-${name}" name="${name}" type="${type}" value="${esc(value)}" ${required ? "required" : ""} ${extra}></div>`;
}
function employeeForm() {
  if (!isManager()) return;
  showModal(
    t("addEmployee"),
    `<form id="employee-form"><div class="modal-body">${field("name", "name", "", "text", 'maxlength="80" autocomplete="off"', true)}${field("email", "email", "", "email", 'maxlength="120" autocomplete="off"', true)}<div class="form-grid">${field("phone", "phone", "", "tel", 'maxlength="40"')}<div class="field"><label for="f-job">${t("job")}</label><select id="f-job" name="job">${options(
      ["stationOperator", "employee"].map((x) => [x, t(x)]),
      "stationOperator",
    )}</select></div></div>${field("password", "password", "Demo2026!", "text", 'minlength="6" maxlength="100" autocomplete="off"', true)}<p class="tiny muted">${t("passwordHelp")}</p><p class="error" id="employee-error" role="alert"></p></div><div class="modal-footer">${button("cancel", "close")}<button type="submit" class="primary">${t("addEmployee")}</button></div></form>`,
    "",
    "employee-form",
  );
}
function employeeAssignmentPicker(targetId = employees()[0]?.id) {
  if (!isManager()) return;
  const p = employees().find((p) => p.id === targetId);
  if (!p) {
    employeeForm();
    return;
  }
  showModal(
    t("assignRegion"),
    `<form id="employee-assignments-form" data-id="${esc(targetId)}"><div class="modal-body"><div class="field"><label for="assignment-employee">${t("employee")}</label><select id="assignment-employee" data-assignment-employee="true">${options(
      employees().map((p) => [p.id, p.name]),
      targetId,
    )}</select></div><p class="muted small">${t("assignmentHelp")}</p><div class="assignment-options">${state.regions
      .map((r) => {
        const a = assignmentFor(r, targetId);
        return `<label class="assignment-option"><input type="checkbox" name="regionIds" value="${esc(r.id)}" ${a ? "checked" : ""}><span><strong>${esc(r.name)}</strong><small>${esc(r.ref)} · ${a ? t("alreadyAssigned") + " · " + t(a.status) : r.assignments.length + " " + t("teamMembersLabel")}</small></span>${badge(r)}</label>`;
      })
      .join(
        "",
      )}</div><p class="muted tiny" style="margin:16px 0 0">${t("assignmentRemoveHelp")}</p></div><div class="modal-footer">${button("cancel", "close")}<button type="submit" class="primary">${t("saveAssignments")}</button></div></form>`,
    "",
    "employee-assignments",
    targetId,
  );
}

function regionAssignmentPicker(regionId) {
  if (!isManager()) return;
  const x = getRegion(regionId);
  if (!x) return;
  showModal(
    t("assignPeople"),
    `<form id="region-assignees-form" data-id="${esc(regionId)}"><div class="modal-body"><h3>${esc(localText(x.title))}</h3><p class="muted small">${t("sharedHelp")}</p><div class="assignment-options">${employees()
      .map(
        (p) =>
          `<label class="assignment-option"><input type="checkbox" name="employeeIds" value="${esc(p.id)}" ${assignmentFor(x, p.id) ? "checked" : ""}>${avatar(p)}<span><strong>${esc(p.name)}</strong><small>${t(p.job)}</small></span>${assignmentFor(x, p.id) ? badge(assignmentFor(x, p.id)) : ""}</label>`,
      )
      .join(
        "",
      )}</div></div><div class="modal-footer">${button("cancel", "detail", "", "", regionId)}<button type="submit" class="primary">${t("save")}</button></div></form>`,
    "",
    "region-assignees",
    regionId,
  );
}
function canSee(r) {
  return Boolean(user() && (isManager() || assignmentFor(r)));
}

function regionDetail(id) {
  const r = getRegion(id);
  if (!r || !canSee(r)) return;
  const own = assignmentFor(r),
    manager = isManager(),
    display = manager ? r : { ...r, status: own.status };
  const controls = (a) =>
    `<div class="region-assignment-controls">${a.status === "open" ? `<button class="primary" data-action="status" data-id="${esc(id)}" data-employee="${esc(a.employeeId)}" data-status="progress">${icon("scan")}${t("startScanning")}</button>` : a.status === "progress" ? `<button class="primary" data-action="status" data-id="${esc(id)}" data-employee="${esc(a.employeeId)}" data-status="done">${icon("check")}${t("markDone")}</button>` : manager ? `<button data-action="status" data-id="${esc(id)}" data-employee="${esc(a.employeeId)}" data-status="open">${icon("refresh")}${t("reopenRegion")}</button>` : `<span class="finished-message">${icon("check")}${t("doneMessage")}</span>`}</div>`;
  showModal(
    t("region"),
    `<div class="modal-body"><div class="detail-top"><span class="region-code">${esc(r.code)}</span>${badge(display, !manager)}</div><h3 class="detail-title">${esc(r.name)}</h3><p class="detail-description">${esc(localText(r.description))}</p><div class="station-detail">${icon("pin")}<span>${t("stationName")}<small>${t("hubSub")}</small></span></div>${manager ? `<div class="assignment-heading"><h3>${t("assignmentStatus")}</h3>${button("assignPeople", "assign-people", "team", "", id)}</div><p class="muted tiny">${t("sharedHelp")}</p>${r.assignments.map((a) => `<section class="assignment-person">${person(a.employeeId)}<div class="region-timing"><span>${t("scanStarted")}<strong>${a.startedAt ? clockLabel(a.startedAt) : "—"}</strong></span><span>${t("scanFinished")}<strong>${a.completedAt ? clockLabel(a.completedAt) : "—"}</strong></span></div>${badge(a, true)}${controls(a)}</section>`).join("") || `<p class="muted small">${t("noAssignments")}</p>`}` : `<div class="region-timing"><span>${t("scanStarted")}<strong>${own.startedAt ? clockLabel(own.startedAt) : "—"}</strong></span><span>${t("scanFinished")}<strong>${own.completedAt ? clockLabel(own.completedAt) : "—"}</strong></span></div>${controls(own)}`}<h3 style="margin-top:25px">${t("notes")}</h3><div class="note-list">${r.notes.map((n) => `<div class="note">${esc(localText(n.text))}<small>${esc(state.people.find((p) => p.id === n.userId)?.name ?? "")} · ${timeAgo(n.at)}</small></div>`).join("") || `<p class="muted small">${t("noNotes")}</p>`}</div><form id="note-form" data-id="${esc(id)}"><div class="field"><label for="region-note">${t("addNote")}</label><textarea id="region-note" name="note" required maxlength="1000" placeholder="${t("notePlaceholder")}"></textarea></div><button type="submit">${icon("note")}${t("addNote")}</button></form><h3 style="margin-top:26px">${t("regionActivity")}</h3>${activityRows(state.activity.filter((a) => a.regionId === id).slice(0, 8))}</div>`,
    button("close", "close"),
    "detail",
    id,
  );
}

function changeStatus(id, status, targetId = session) {
  const r = getRegion(id);
  if (!r || !user() || (!isManager() && targetId !== session)) return false;
  const a = assignmentFor(r, targetId);
  if (
    !a ||
    !["open", "progress", "done"].includes(status) ||
    a.status === status
  )
    return false;
  if (
    !isManager() &&
    !(
      (a.status === "open" && status === "progress") ||
      (a.status === "progress" && status === "done")
    )
  )
    return false;
  if (isManager() && status === "done" && a.status !== "progress") return false;
  const now = new Date().toISOString();
  a.status = status;
  if (status === "open") {
    a.startedAt = null;
    a.completedAt = null;
  } else if (status === "progress") {
    a.startedAt = now;
    a.completedAt = null;
  } else a.completedAt = now;
  addActivity(
    status === "done"
      ? "activityDone"
      : status === "progress"
        ? "activityProgress"
        : "activityOpen",
    id,
    { targetId },
  );
  refreshRegionStatus(r);
  save();
  render();
  if (modal.open) regionDetail(id);
  toast(t(status === "done" ? "doneMessage" : "statusUpdated"));
  return true;
}

function currentAttendance() {
  return state.attendance.find(
    (x) =>
      x.id === sessionAttendanceId && x.employeeId === session && !x.logoutAt,
  );
}
function endEmployeeSession(reason = "manual") {
  const record = currentAttendance();
  if (record) {
    record.logoutAt = new Date().toISOString();
    record.endReason = reason;
  }
  sessionAttendanceId = null;
  setTabValue(ATTENDANCE_SESSION_KEY, null);
  return Boolean(record);
}
function reconcileEmployeeSession() {
  if (user()?.role === "employee" && !currentAttendance()) {
    session = null;
    setSession(null);
    sessionAttendanceId = null;
    setTabValue(ATTENDANCE_SESSION_KEY, null);
  }
}
function loginAs(id) {
  const p = state.people.find((p) => p.id === id);
  if (!p) return false;
  if (p.role === "employee" && premisesMode === "outside") {
    state.accessAttempts.unshift({
      id: uid(),
      employeeId: p.id,
      at: new Date().toISOString(),
      reason: "outside",
      sample: false,
    });
    loginFeedback = "outside";
    save();
    render();
    toast(t("outsideDenied"));
    return false;
  }
  clearToast();
  if (session === id && (p.role === "manager" || currentAttendance())) {
    render();
    return true;
  }
  if (user()) endEmployeeSession("switch");
  session = id;
  page = "overview";
  employeeTab = "mine";
  employeeManagerTab = "regions";
  loginFeedback = "";
  filters = { search: "", status: "", assignee: "" };
  if (p.role === "employee") {
    const record = {
      id: uid(),
      employeeId: id,
      loginAt: new Date().toISOString(),
      logoutAt: null,
      premises: "inside",
      sample: false,
      endReason: null,
    };
    state.attendance.unshift(record);
    sessionAttendanceId = record.id;
    setTabValue(ATTENDANCE_SESSION_KEY, record.id);
  }
  setSession(id);
  save();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  return true;
}
function logoutSession(reason = "manual") {
  const recorded = endEmployeeSession(reason);
  session = null;
  setSession(null);
  loginFeedback = "";
  closeModal();
  save();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  if (recorded) toast(t("sessionLogoutSaved"));
}
function navigate(id) {
  if (!user()) return;
  if (["team", "employee", "history"].includes(id) && !isManager()) return;
  page = id;
  if (id === "history") {
    historyLimit = 20;
    historyType = "attendance";
  }
  mobileOpen = false;
  filters = { search: "", status: "", assignee: "" };
  closeModal();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}
function dispatch(event) {
  const b = event.target.closest("[data-action]");
  if (!b || b.disabled) return;
  const a = b.dataset.action,
    id = b.dataset.id;
  if (a === "lang") {
    lang = id === "sv" ? "sv" : "en";
    setStorage(LANG_KEY, lang);
    const m = modalState;
    render();
    if (m) {
      if (m.kind === "detail") regionDetail(m.id);
      else closeModal();
    }
    return;
  }
  if (a === "premises-mode" && !user()) {
    premisesMode = id === "outside" ? "outside" : "inside";
    setTabValue(LOCATION_KEY, premisesMode);
    loginFeedback = "";
    clearToast();
    render();
    return;
  }
  if (a === "login-as") {
    if (state.people.some((p) => p.id === id)) loginAs(id);
    return;
  }
  if (a === "close") {
    closeModal();
    return;
  }
  if (!user()) return;
  if (plannerAction(a, b)) return;
  if (a === "logout" || a === "switch-account") {
    logoutSession(a === "switch-account" ? "switch" : "manual");
    return;
  }
  if (a === "employee-manager-tab" && isManager()) {
    employeeManagerTab = id === "history" ? "history" : "regions";
    historyType = "attendance";
    historyLimit = 20;
    render();
    return;
  }
  if (a === "employee-history" && isManager()) {
    employeeId = id;
    employeeManagerTab = "history";
    historyType = "attendance";
    historyLimit = 20;
    navigate("employee");
    return;
  }
  if (a === "history-type" && isManager()) {
    historyType = ["attendance", "activity", "blocked"].includes(id)
      ? id
      : "attendance";
    historyLimit = 20;
    render();
    return;
  }
  if (a === "history-more" && isManager()) {
    historyLimit += 20;
    render();
    return;
  }
  if (a === "session-detail" && isManager()) {
    sessionDetail(id);
    return;
  }
  if (a === "toggle-menu") {
    mobileOpen = !mobileOpen;
    render();
    return;
  }
  if (a === "navigate") {
    navigate(id);
    return;
  }
  if (a === "dashboard-filter") {
    openRegionBreakdown(b.dataset.status, b.dataset.employee);
    return;
  }
  if (a === "clear-filters" && isManager()) {
    filters = { search: "", status: "", assignee: "" };
    render();
    return;
  }
  if (a === "assign-regions") {
    employeeAssignmentPicker(id);
    return;
  }
  if (a === "assign-people") {
    regionAssignmentPicker(id);
    return;
  }
  if (a === "detail") {
    regionDetail(id);
    return;
  }
  if (a === "add-employee") {
    employeeForm();
    return;
  }
  if (a === "employee" && isManager()) {
    employeeId = id;
    employeeManagerTab = "regions";
    navigate("employee");
    return;
  }
  if (a === "view") {
    view = id === "board" ? "board" : "list";
    render();
    return;
  }
  if (a === "employee-tab") {
    employeeTab = id === "done" ? "done" : "mine";
    render();
    return;
  }
  if (a === "start" || a === "finish" || a === "status") {
    changeStatus(
      id,
      a === "start" ? "progress" : a === "finish" ? "done" : b.dataset.status,
      b.dataset.employee,
    );
    return;
  }
  if (a === "reset" && isManager()) {
    showModal(
      t("resetConfirm"),
      `<div class="modal-body"><p class="muted small">${t("resetExplanation")}</p></div>`,
      `${button("cancel", "close")}${button("reset", "reset-confirm", "refresh", "danger")}`,
      "reset",
    );
    return;
  }
  if (a === "reset-confirm" && isManager()) {
    state = seed();
    save();
    closeModal();
    navigate("overview");
    toast(t("resetDone"));
  }
}
async function submit(event) {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  if (!form.reportValidity()) return;
  const f = new FormData(form),
    str = (k) => String(f.get(k) ?? "").trim();
  if (form.id === "login-form") {
    const p = state.people.find(
      (x) =>
        x.email.toLowerCase() === str("email").toLowerCase() &&
        x.password === String(f.get("password")),
    );
    if (p) loginAs(p.id);
    else document.getElementById("login-error").textContent = t("loginError");
    return;
  }
  if (!user()) return;
  if (form.id === "plan-cell-form" && isManager()) {
    const result = setPlanCell(form.dataset.date, form.dataset.route, Number(form.dataset.row), f.getAll("employeeIds").map(String), str("note"));
    if (!result) { document.getElementById("plan-error").textContent = t("planConflict"); return; }
    save(); closeModal(); render(); toast(t("planSaved")); return;
  }
  if (form.id === "employee-assignments-form" && isManager()) {
    setEmployeeRegions(form.dataset.id, f.getAll("regionIds").map(String));
    save();
    closeModal();
    render();
    toast(t("assignmentsSaved"));
    return;
  }
  if (form.id === "region-assignees-form" && isManager()) {
    const x = getRegion(form.dataset.id);
    if (!x) return;
    const ids = [...new Set(f.getAll("employeeIds").map(String))].filter((id) =>
      employees().some((p) => p.id === id),
    );
    const previous = x.assignments.map((a) => a.employeeId);
    x.assignments = x.assignments.filter((a) => ids.includes(a.employeeId));
    for (const id of previous.filter((id) => !ids.includes(id)))
      addActivity("activityUnassigned", x.id, { targetId: id });
    for (const id of ids) assignRegionToEmployee(x.id, id);
    refreshRegionStatus(x);
    save();
    render();
    regionDetail(x.id);
    toast(t("assignmentsSaved"));
    return;
  }
  if (form.id === "employee-form" && isManager()) {
    const email = str("email").toLowerCase();
    if (state.people.some((p) => p.email.toLowerCase() === email)) {
      document.getElementById("employee-error").textContent =
        t("duplicateEmail");
      return;
    }
    if (!str("name") || String(f.get("password")).length < 6) return;
    const p = {
      id: uid(),
      name: str("name"),
      email,
      password: String(f.get("password")),
      phone: str("phone"),
      role: "employee",
      job: ["stationOperator", "employee"].includes(str("job"))
        ? str("job")
        : "employee",
      color: ["blue", "", "purple"][employees().length % 3],
    };
    state.people.push(p);
    addActivity("activityEmployee");
    save();
    page = "team";
    render();
    showModal(
      t("accountAdded"),
      `<div class="modal-body"><p class="small muted">${t("credentialsHelp")}</p><div class="credential-box"><strong>${esc(p.name)}</strong><br>${t("email")}: ${esc(p.email)}<br>${t("password")}: ${esc(p.password)}</div></div>`,
      button("continue", "close", "", "primary"),
      "credentials",
    );
    toast(t("employeeSaved"));
    return;
  }
  if (form.id === "note-form") {
    const x = getRegion(form.dataset.id);
    if (!x || (!isManager() && !assignmentFor(x))) return;
    const note = str("note");
    if (!note) return;
    x.notes.push({
      id: uid(),
      text: note,
      userId: session,
      at: new Date().toISOString(),
    });
    addActivity("activityNote", x.id);
    save();
    render();
    regionDetail(x.id);
    toast(t("noteSaved"));
  }
}
document.getElementById("app").addEventListener("click", dispatch);
modal.addEventListener("click", dispatch);
document.addEventListener("submit", submit);
document.addEventListener("keydown", (event) => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.closest(".donut-segment")
  ) {
    event.preventDefault();
    dispatch(event);
  }
});
document.addEventListener("change", (event) => {
  if (event.target.id === "plan-week" && validPlanDate(event.target.value)) {
    planWeek = mondayOf(event.target.value); planDay = planWeek; render(); return;
  }
  if (event.target.id === "plan-day" && validPlanDate(event.target.value)) { planDay = event.target.value; render(); return; }
  if (event.target.dataset.assignmentEmployee && isManager()) {
    employeeAssignmentPicker(event.target.value);
    return;
  }
  const historyKey = event.target.dataset.historyFilter;
  if (historyKey && isManager() && Object.hasOwn(historyFilters, historyKey)) {
    historyFilters[historyKey] = event.target.value;
    historyLimit = 20;
    render();
    return;
  }

  const key = event.target.dataset.filter;
  if (key && Object.hasOwn(filters, key)) {
    filters[key] = event.target.value;
    render();
  }
});
document.addEventListener("input", (event) => {
  if (event.target.id === "assignment-search") {
    const query = event.target.value.toLocaleLowerCase(locale());
    for (const row of modal.querySelectorAll(".assignment-option"))
      row.hidden = !row.textContent.toLocaleLowerCase(locale()).includes(query);
    return;
  }
  if (event.target.id === "region-search") {
    const value = event.target.value,
      pos = event.target.selectionStart;
    filters.search = value;
    render();
    const el = document.getElementById("region-search");
    el.focus();
    el.setSelectionRange(pos, pos);
  }
});
modal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      closeModal();
  }
});
window.addEventListener("storage", (event) => {
  if (event.key === KEY) {
    try {
      const next = migrateState(JSON.parse(event.newValue));
      if (validState(next)) {
        state = next;
        reconcileEmployeeSession();
        closeModal();
        render();
      }
    } catch {}
  } else if (event.key === LANG_KEY) {
    lang = event.newValue === "sv" ? "sv" : "en";
    closeModal();
    render();
  }
});
reconcileEmployeeSession();
render();
if (invalidStored) toast(t("invalidData"));
