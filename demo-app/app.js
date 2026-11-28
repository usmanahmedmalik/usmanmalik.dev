"use strict";
const KEY = "vattern-logistics-demo-v1",
  LANG_KEY = "vattern-language",
  SESSION_KEY = "vattern-session",
  ATTENDANCE_SESSION_KEY = "vattern-attendance-session",
  LOCATION_KEY = "vattern-demo-location";
const dictionary = {
  teamMembersLabel: ["employees assigned", "medarbetare tilldelade"],
  assignTask: ["Assign task", "Tilldela uppgift"],
  assignPeople: ["Assign employees", "Tilldela medarbetare"],
  assignmentHelp: [
    "Select existing tasks to assign. A task can belong to several employees.",
    "Välj befintliga uppgifter att tilldela. En uppgift kan tilldelas flera medarbetare.",
  ],
  sharedHelp: [
    "Each employee has their own progress. The task is done when everyone has finished.",
    "Varje medarbetare har egen status. Uppgiften är klar när alla är färdiga.",
  ],
  assignmentsSaved: ["Assignments saved", "Tilldelningarna har sparats"],
  alreadyAssigned: ["Already assigned", "Redan tilldelad"],
  selectTasks: ["Select tasks", "Välj uppgifter"],
  selectEmployees: ["Select employees", "Välj medarbetare"],
  searchExisting: ["Search existing tasks…", "Sök befintliga uppgifter…"],
  assignmentStatus: ["Employee progress", "Medarbetarnas status"],
  overallStatus: ["Overall status", "Samlad status"],
  yourStatus: ["Your status", "Din status"],
  noAssignments: [
    "No employees assigned yet",
    "Inga medarbetare tilldelade ännu",
  ],
  completedBy: ["finished", "klara"],
  activityUnassigned: ["removed an assignment", "tog bort en tilldelning"],
  createFirst: [
    "Create shared tasks in All tasks first.",
    "Skapa gemensamma uppgifter under Alla uppgifter först.",
  ],
  taskPulse: ["Task pulse", "Uppgiftsstatus"],
  taskPulseSub: ["Every task, counted once.", "Varje uppgift räknas en gång."],
  awaitingPickup: ["Awaiting pickup", "Väntar på start"],
  finished: ["Finished", "Slutförda"],
  chartHint: [
    "Select a segment or status to explore the tasks.",
    "Välj ett segment eller en status för att se uppgifterna.",
  ],
  totalTasks: ["Total tasks", "Totalt antal uppgifter"],
  teamProgress: ["Progress by employee", "Status per medarbetare"],
  teamProgressSub: [
    "See who is moving work forward.",
    "Se hur arbetet går framåt i teamet.",
  ],
  sharedChartHelp: [
    "Shared tasks count once per assigned employee here.",
    "Här räknas gemensamma uppgifter en gång per tilldelad medarbetare.",
  ],
  assignmentsLabel: ["assignments", "tilldelningar"],
  viewMatching: ["View matching tasks", "Visa matchande uppgifter"],
  waitingHelp: [
    "Open tasks include assigned work that has not started and unassigned tasks.",
    "Öppna uppgifter omfattar tilldelat arbete som inte har påbörjats och uppgifter som inte har tilldelats.",
  ],
  overdueTasks: ["Overdue tasks", "Försenade uppgifter"],
  unassignedTasks: ["Unassigned tasks", "Ej tilldelade uppgifter"],
  employeeStatus: ["Employee status", "Medarbetarens status"],
  employeeFilterHelp: [
    "Statuses below show this employee’s own progress on shared tasks.",
    "Statusarna nedan visar medarbetarens egen status för gemensamma uppgifter.",
  ],
  taskFilterHelp: [
    "Statuses below show the overall progress of each shared task.",
    "Statusarna nedan visar den samlade statusen för varje gemensam uppgift.",
  ],
  clearFilters: ["Clear filters", "Rensa filter"],
  backOverview: ["Back to overview", "Tillbaka till översikten"],
  premisesCheck: ["Premises check", "Områdeskontroll"],
  simulated: ["SIMULATED", "SIMULERAT"],
  insidePremises: ["Inside premises", "Inom området"],
  outsidePremises: ["Outside premises", "Utanför området"],
  gateInside: ["At the Torsvik terminal", "Vid Torsviks terminal"],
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
  employeeActivity: ["Task activity", "Uppgiftsaktivitet"],
  blockedAttempts: ["Blocked sign-ins", "Blockerade inloggningar"],
  history: ["History", "Historik"],
  currentTasks: ["Current tasks", "Aktuella uppgifter"],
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
  completedHistory: [
    "Recorded task completions",
    "Registrerade slutförda uppgifter",
  ],
  taskEvent: ["Activity", "Aktivitet"],
  eventTime: ["Time", "Tid"],
  performedBy: ["Recorded by", "Registrerat av"],
  sessionDetails: ["Session details", "Sessionsdetaljer"],
  sessionTasks: [
    "Task activity during this session",
    "Uppgiftsaktivitet under sessionen",
  ],
  sessionTasksHelp: [
    "Recorded task events within this sign-in period. Historical examples are separate from today’s task list.",
    "Registrerade uppgiftshändelser under denna inloggning. Historiska exempel är separata från dagens uppgiftslista.",
  ],
  noHistory: ["No records in this period", "Inga poster under perioden"],
  noHistoryHelp: [
    "Choose a wider date range or try an employee sign-in.",
    "Välj ett längre datumintervall eller prova en medarbetarinloggning.",
  ],
  noSessionTasks: [
    "No task activity was recorded during this session.",
    "Ingen uppgiftsaktivitet registrerades under sessionen.",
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
    "Includes sample shifts and task events from the previous seven working days. New demo actions are recorded as you explore.",
    "Inkluderar exempelpass och uppgiftshändelser från de sju senaste arbetsdagarna. Nya demohändelser registreras när du utforskar appen.",
  ],
  viewRecord: ["View session", "Visa session"],
  sessionLogoutSaved: [
    "Signed out. Your sign-out time has been recorded.",
    "Utloggad. Din utloggningstid har registrerats.",
  ],
  ongoing: ["Ongoing", "Pågående"],
  historyDateLabel: ["Date", "Datum"],
  brand: ["LOGISTICS", "LOGISTIK"],
  operations: ["Operations", "Drift"],
  overview: ["Overview", "Översikt"],
  tasks: ["Tasks", "Uppgifter"],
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
    "A clear view of your team and the road ahead.",
    "En tydlig överblick över teamet och dagens uppdrag.",
  ],
  newTask: ["Create task", "Skapa uppgift"],
  allTasks: ["All tasks", "Alla uppgifter"],
  activeTasks: ["Active tasks", "Aktiva uppgifter"],
  inProgress: ["In progress", "Pågående"],
  open: ["Open", "Öppen"],
  progress: ["In progress", "Pågående"],
  done: ["Done", "Klar"],
  completed: ["Completed", "Slutförda"],
  availableTeam: ["Team members", "Medarbetare"],
  acrossTeam: ["Across your team", "I hela teamet"],
  needAttention: ["overdue", "försenade"],
  overdueLabel: ["overdue", "försenad"],
  sessionOnly: ["Session only", "Endast denna session"],
  noOverdue: ["Everything on schedule", "Allt enligt plan"],
  onTheRoad: ["Work is moving forward", "Arbetet går framåt"],
  readyPickup: ["ready to pick up", "redo att påbörja"],
  ofTotal: ["of all tasks", "av alla uppgifter"],
  activeMembers: ["Ready for the next assignment", "Redo för nästa uppdrag"],
  taskOverview: ["Task overview", "Uppgiftsöversikt"],
  taskSub: [
    "Keep every delivery moving, from pickup to handover.",
    "Håll varje leverans i rörelse, från hämtning till överlämning.",
  ],
  viewAll: ["View all", "Visa alla"],
  search: [
    "Search tasks, routes, or references…",
    "Sök uppgifter, rutter eller referenser…",
  ],
  allStatuses: ["All statuses", "Alla statusar"],
  allEmployees: ["All employees", "Alla medarbetare"],
  allPriorities: ["All priorities", "Alla prioriteter"],
  unassigned: ["Unassigned", "Ej tilldelad"],
  task: ["Task", "Uppgift"],
  status: ["Status", "Status"],
  assignee: ["Assigned to", "Tilldelad"],
  priority: ["Priority", "Prioritet"],
  due: ["Due", "Deadline"],
  high: ["High", "Hög"],
  normal: ["Normal", "Normal"],
  low: ["Low", "Låg"],
  showing: ["Showing", "Visar"],
  of: ["of", "av"],
  localSaved: ["Saved in this browser", "Sparat i den här webbläsaren"],
  hub: ["Your logistics hub", "Ert logistiknav"],
  hubSub: ["Jönköping · Sweden", "Jönköping · Sverige"],
  schematic: ["AREA OVERVIEW · ILLUSTRATION", "OMRÅDESÖVERSIKT · ILLUSTRATION"],
  hubAddress: [
    "Torsvik logistics area, Jönköping",
    "Torsviks logistikområde, Jönköping",
  ],
  localRoutes: ["Destinations", "Destinationer"],
  unclaimed: ["Available tasks", "Lediga uppgifter"],
  workload: ["Team workload", "Arbetsbelastning"],
  workloadSub: ["Active assignments per person", "Aktiva uppgifter per person"],
  active: ["active", "aktiva"],
  recentActivity: ["Recent activity", "Senaste aktivitet"],
  noActivity: [
    "No activity yet. Your next move starts here.",
    "Ingen aktivitet ännu. Nästa steg börjar här.",
  ],
  activityCreated: ["created a task", "skapade en uppgift"],
  activityAssigned: ["updated the assignment", "uppdaterade tilldelningen"],
  activityProgress: ["started a task", "påbörjade en uppgift"],
  activityDone: ["completed a task", "slutförde en uppgift"],
  activityOpen: ["reopened a task", "öppnade en uppgift igen"],
  activityClaimed: ["picked up a task", "tog en uppgift"],
  activityNote: ["added a note", "lade till en anteckning"],
  activityUpdated: ["updated a task", "uppdaterade en uppgift"],
  activityEmployee: ["added a team member", "lade till en medarbetare"],
  today: ["Today", "Idag"],
  tomorrow: ["Tomorrow", "Imorgon"],
  yesterday: ["Yesterday", "Igår"],
  list: ["List view", "Listvy"],
  board: ["Board view", "Tavelvy"],
  noTasks: ["No tasks here yet", "Inga uppgifter här ännu"],
  noTasksSub: [
    "Try a different filter or create a new task.",
    "Prova ett annat filter eller skapa en ny uppgift.",
  ],
  noMine: ["You’re all caught up", "Du är i fas"],
  noMineSub: [
    "Check available tasks or wait for your next assignment.",
    "Se lediga uppgifter eller invänta nästa uppdrag.",
  ],
  noAvailable: ["All tasks have an owner", "Alla uppgifter är tilldelade"],
  noAvailableSub: [
    "New unassigned tasks will appear here.",
    "Nya lediga uppgifter visas här.",
  ],
  teamSub: [
    "The people who keep things moving.",
    "Människorna som håller allt i rörelse.",
  ],
  addEmployee: ["Add employee", "Lägg till medarbetare"],
  viewEmployee: ["View employee", "Visa medarbetare"],
  viewTasks: ["View tasks", "Visa uppgifter"],
  backTeam: ["Back to team", "Tillbaka till teamet"],
  assignedTasks: ["Assigned tasks", "Tilldelade uppgifter"],
  employeeTasks: ["My tasks", "Mina uppgifter"],
  myDay: ["My workday", "Min arbetsdag"],
  myDaySub: [
    "Your assignments. Your next move. All in one place.",
    "Dina uppgifter och nästa steg. Allt på ett ställe.",
  ],
  myAssigned: ["My assignments", "Mina uppdrag"],
  available: ["Available to pick up", "Lediga att ta"],
  pickUp: ["Pick up task", "Ta uppgiften"],
  startTask: ["Start task", "Påbörja uppgift"],
  markDone: ["Mark as done", "Markera som klar"],
  viewDetails: ["View details", "Visa detaljer"],
  title: ["Task title", "Uppgiftens titel"],
  titlePlaceholder: [
    "e.g. Deliver pallets to Huskvarna",
    "t.ex. Leverera pallar till Huskvarna",
  ],
  description: ["Instructions", "Instruktioner"],
  descriptionPlaceholder: [
    "What does the employee need to know?",
    "Vad behöver medarbetaren veta?",
  ],
  pickup: ["Pickup / start location", "Hämtning / startplats"],
  destination: ["Delivery / end location", "Leverans / slutplats"],
  pickupPlaceholder: ["e.g. Torsvik terminal", "t.ex. Torsviks terminal"],
  destinationPlaceholder: [
    "e.g. Huskvarna distribution point",
    "t.ex. Utlämningsställe i Huskvarna",
  ],
  date: ["Due date", "Slutdatum"],
  time: ["Due time (Stockholm)", "Sluttid (Stockholm)"],
  cargo: ["Cargo / reference", "Last / referens"],
  cargoPlaceholder: [
    "e.g. 6 EUR pallets · REF-2401",
    "t.ex. 6 EUR-pallar · REF-2401",
  ],
  assignTo: ["Assign to", "Tilldela till"],
  save: ["Save changes", "Spara ändringar"],
  cancel: ["Cancel", "Avbryt"],
  editTask: ["Edit task", "Redigera uppgift"],
  deleteTask: ["Delete task", "Ta bort uppgift"],
  deleteConfirm: ["Delete this task?", "Ta bort uppgiften?"],
  deleteExplanation: [
    "This removes the task and its notes from this demo.",
    "Uppgiften och dess anteckningar tas bort från demon.",
  ],
  delete: ["Delete", "Ta bort"],
  taskSaved: ["Task saved", "Uppgiften har sparats"],
  taskDeleted: ["Task deleted", "Uppgiften har tagits bort"],
  statusUpdated: ["Status updated", "Statusen har uppdaterats"],
  claimed: [
    "Task picked up. It’s now in progress.",
    "Du har tagit uppgiften. Den är nu pågående.",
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
  notes: ["Notes & handover", "Anteckningar och överlämning"],
  notePlaceholder: [
    "Add an update for your team…",
    "Lägg till en uppdatering till teamet…",
  ],
  addNote: ["Add note", "Lägg till anteckning"],
  noNotes: [
    "No notes yet. Keep your team in the loop.",
    "Inga anteckningar ännu. Håll teamet uppdaterat.",
  ],
  noteSaved: ["Note added", "Anteckningen har lagts till"],
  taskActivity: ["Task history", "Uppgiftshistorik"],
  created: ["Created", "Skapad"],
  dueAt: ["Due", "Deadline"],
  updateStatus: ["Update status", "Uppdatera status"],
  loginTitle: ["A smoother day starts here.", "En smidigare dag börjar här."],
  loginSub: [
    "Choose a demo account to explore the workspace.",
    "Välj ett demokonto för att utforska arbetsplatsen.",
  ],
  heroTitle: [
    "Good people.<br>Goods in motion.<br><span>One clear view.</span>",
    "Rätt människor.<br>Gods i rörelse.<br><span>Full överblick.</span>",
  ],
  heroSub: [
    "The everyday workspace for the team behind every delivery. Built around Jönköping.",
    "Den dagliga arbetsplatsen för teamet bakom varje leverans. Med Jönköping i centrum.",
  ],
  heroFooter: [
    "Rooted in Jönköping. Ready for the day ahead.",
    "Med rötterna i Jönköping. Redo för nästa uppdrag.",
  ],
  orSignIn: ["OR SIGN IN WITH EMAIL", "ELLER LOGGA IN MED E-POST"],
  signIn: ["Sign in", "Logga in"],
  demoNoteTitle: [
    "A working demo, made to explore.",
    "En fungerande demo att utforska.",
  ],
  demoNote: [
    "Changes stay in this browser. Accounts are simulated, with no secure authentication or shared server. Use fictional data only.",
    "Ändringar sparas i den här webbläsaren. Kontona är simulerade, utan säker inloggning eller gemensam server. Använd bara fiktiva uppgifter.",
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
    "Restore the sample team and tasks. This removes your demo changes.",
    "Återställ exempelteamet och uppgifterna. Dina demoändringar tas bort.",
  ],
  reset: ["Reset demo", "Återställ demo"],
  resetConfirm: ["Start fresh?", "Börja om?"],
  resetExplanation: [
    "All tasks, employees and notes in this browser will be replaced with the original demo data.",
    "Alla uppgifter, medarbetare och anteckningar i den här webbläsaren ersätts med ursprungliga demodata.",
  ],
  resetDone: [
    "Demo reset. Ready for a fresh start.",
    "Demon har återställts. Redo för en nystart.",
  ],
  storageTitle: ["Browser storage", "Webbläsarlagring"],
  storageHelp: [
    "Accounts and tasks are shared between tabs in this browser only. Other devices have their own demo data.",
    "Konton och uppgifter delas bara mellan flikar i den här webbläsaren. Andra enheter har egna demodata.",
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
    "Vättern Logistics · Fictional company, real workflows.",
    "Vättern Logistik · Fiktivt företag, verkliga arbetsflöden.",
  ],
  demoOnly: ["Demo only", "Endast demo"],
  doneMessage: [
    "Nice work. Another delivery taken care of.",
    "Bra jobbat. Ännu en leverans avklarad.",
  ],
  allDone: ["completed", "slutförda"],
  noEmployees: ["No employees yet", "Inga medarbetare ännu"],
  phoneMissing: ["Phone not provided", "Telefon saknas"],
  permissionsChanged: [
    "This task has changed. Please open it again.",
    "Uppgiften har ändrats. Öppna den igen.",
  ],
  openTask: ["Open task", "Öppna uppgift"],
  taskCount: ["tasks", "uppgifter"],
  requiredFields: [
    "Please complete the required fields.",
    "Fyll i de obligatoriska fälten.",
  ],
  reopen: ["Reopen task", "Öppna uppgiften igen"],
  showPassword: [
    "All sample logins: Demo2026!",
    "Alla exempelinloggningar: Demo2026!",
  ],
  localTime: ["All times in Stockholm", "Alla tider avser Stockholm"],
  route: ["Route", "Rutt"],
  employeeOverview: ["Employee overview", "Medarbetaröversikt"],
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
let lang = readStorage(LANG_KEY) === "sv" ? "sv" : "en";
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
function seed() {
  const people = [
    {
      id: "manager",
      name: "Sofia Lindberg",
      email: "sofia@vattern.demo",
      password: "Demo2026!",
      role: "manager",
      job: "manager",
      phone: "+46 70 555 01 01",
      color: "",
    },
    {
      id: "emp-1",
      name: "Erik Andersson",
      email: "erik@vattern.demo",
      password: "Demo2026!",
      role: "employee",
      job: "driver",
      phone: "+46 70 555 01 02",
      color: "blue",
    },
    {
      id: "emp-2",
      name: "Lina Karlsson",
      email: "lina@vattern.demo",
      password: "Demo2026!",
      role: "employee",
      job: "warehouse",
      phone: "+46 70 555 01 03",
      color: "",
    },
    {
      id: "emp-3",
      name: "Amir Nilsson",
      email: "amir@vattern.demo",
      password: "Demo2026!",
      role: "employee",
      job: "driver",
      phone: "+46 70 555 01 04",
      color: "purple",
    },
  ];
  const raw = [
    [
      "Deliver pallets to Huskvarna",
      "Leverera pallar till Huskvarna",
      "Load 6 EUR pallets at the Torsvik terminal. Confirm the pallet count with the receiving team before unloading.",
      "Lasta 6 EUR-pallar vid Torsviks terminal. Bekräfta antalet pallar med mottagaren före lossning.",
      "Torsvik terminal",
      "Huskvarna distribution point",
      "Huskvarna utlämningsställe",
      "6 EUR pallets · VT-2401",
      "6 EUR-pallar · VT-2401",
      "emp-1",
      "progress",
      "high",
      0,
      "14:30",
    ],
    [
      "Prepare the Nässjö outbound shipment",
      "Förbered avgående gods till Nässjö",
      "Pick and scan 18 cartons. Wrap the outbound pallet and attach the shipping documents at bay 3.",
      "Plocka och skanna 18 kartonger. Plasta den avgående pallen och fäst frakthandlingarna vid port 3.",
      "Torsvik warehouse",
      "Torsvik · Loading bay 3",
      "Torsvik · Lastport 3",
      "18 cartons · VT-2402",
      "18 kartonger · VT-2402",
      "emp-2",
      "progress",
      "normal",
      0,
      "15:00",
    ],
    [
      "Collect returns from Jönköping city",
      "Hämta returer i Jönköpings centrum",
      "Collect 4 return crates from the city delivery point. Check the return labels and bring them to the terminal.",
      "Hämta 4 returlådor vid utlämningsstället i centrum. Kontrollera returetiketter och kör dem till terminalen.",
      "Jönköping city depot",
      "Torsvik terminal",
      "Torsviks terminal",
      "4 return crates · VT-2403",
      "4 returlådor · VT-2403",
      "emp-3",
      "open",
      "high",
      -1,
      "16:00",
    ],
    [
      "Morning delivery to Vaggeryd",
      "Morgonleverans till Vaggeryd",
      "Deliver the mixed pallet shipment to the Vaggeryd customer depot. Call the receiving contact on arrival.",
      "Leverera pallgodset till kunddepån i Vaggeryd. Ring mottagaren vid ankomst.",
      "Torsvik terminal",
      "Vaggeryd customer depot",
      "Vaggeryds kunddepå",
      "3 pallets · VT-2404",
      "3 pallar · VT-2404",
      "emp-1",
      "open",
      "normal",
      1,
      "09:00",
    ],
    [
      "Count stock in aisle B",
      "Inventera lagret i gång B",
      "Count pallet spaces B01–B12 and note any discrepancies. Leave the aisle clear for the afternoon shift.",
      "Räkna pallplatser B01–B12 och anteckna eventuella avvikelser. Lämna gången fri inför eftermiddagsskiftet.",
      "Torsvik warehouse",
      "Torsvik · Aisle B",
      "Torsvik · Gång B",
      "12 pallet spaces · VT-2405",
      "12 pallplatser · VT-2405",
      "emp-2",
      "open",
      "low",
      1,
      "11:00",
    ],
    [
      "Express parcel run to Bankeryd",
      "Expressleverans till Bankeryd",
      "Pick up the express shipment and deliver it to the Bankeryd service point. Record the handover in the task notes.",
      "Hämta expressförsändelsen och leverera till servicestället i Bankeryd. Anteckna överlämningen i uppgiften.",
      "Jönköping city depot",
      "Bankeryd service point",
      "Bankeryds serviceställe",
      "8 parcels · VT-2406",
      "8 paket · VT-2406",
      "",
      "open",
      "high",
      0,
      "16:30",
    ],
    [
      "Unload incoming freight from Göteborg",
      "Lossa inkommande gods från Göteborg",
      "Receive the inbound trailer at bay 2. Check for visible damage, scan the pallets and move them to staging.",
      "Ta emot den inkommande trailern vid port 2. Kontrollera synliga skador, skanna pallarna och flytta dem till uppställningsytan.",
      "Torsvik · Loading bay 2",
      "Torsvik staging area",
      "Torsviks uppställningsyta",
      "12 pallets · VT-2407",
      "12 pallar · VT-2407",
      "",
      "open",
      "normal",
      1,
      "08:00",
    ],
    [
      "Deliver spare parts to Nässjö",
      "Leverera reservdelar till Nässjö",
      "Deliver 2 sealed crates to the Nässjö workshop reception. Obtain a delivery confirmation.",
      "Leverera 2 förseglade lådor till verkstadsreceptionen i Nässjö. Be om en leveransbekräftelse.",
      "Torsvik terminal",
      "Nässjö workshop",
      "Nässjö verkstad",
      "2 crates · VT-2408",
      "2 lådor · VT-2408",
      "emp-3",
      "progress",
      "normal",
      0,
      "17:00",
    ],
    [
      "Complete the daily vehicle check",
      "Utför daglig fordonskontroll",
      "Check tyres, lights and loading equipment before the first route. Report any issue in the task notes.",
      "Kontrollera däck, belysning och lastutrustning före första rutten. Rapportera eventuella problem i anteckningarna.",
      "Torsvik vehicle yard",
      "Torsvik vehicle yard",
      "Torsviks fordonsgård",
      "Vehicle SE-104",
      "Fordon SE-104",
      "emp-1",
      "done",
      "normal",
      0,
      "07:00",
    ],
    [
      "Receive the morning goods at Torsvik",
      "Ta emot morgonens gods i Torsvik",
      "Verify the incoming shipment against the packing list. Goods are sorted and ready for onward distribution.",
      "Kontrollera det inkommande godset mot packlistan. Godset är sorterat och klart för vidare distribution.",
      "Torsvik · Loading bay 1",
      "Torsvik warehouse",
      "Torsviks lager",
      "24 cartons · VT-2410",
      "24 kartonger · VT-2410",
      "emp-2",
      "done",
      "normal",
      0,
      "08:30",
    ],
    [
      "Afternoon delivery to Habo",
      "Eftermiddagsleverans till Habo",
      "Deliver retail supplies to the Habo receiving point. Use the rear loading entrance.",
      "Leverera butiksmaterial till mottagningsstället i Habo. Använd lastintaget på baksidan.",
      "Torsvik terminal",
      "Habo receiving point",
      "Habo mottagningsställe",
      "5 cartons · VT-2411",
      "5 kartonger · VT-2411",
      "emp-3",
      "open",
      "low",
      1,
      "14:00",
    ],
    [
      "Sort and label recyclable packaging",
      "Sortera och märk återvinningsemballage",
      "Separate cardboard and reusable wrapping in the returns area. Label the reusable pallet stacks.",
      "Separera kartong och återanvändbart emballage i returområdet. Märk staplarna med återanvändbara pallar.",
      "Torsvik returns area",
      "Torsvik recycling point",
      "Torsviks återvinningsplats",
      "Returns area · VT-2412",
      "Returområde · VT-2412",
      "",
      "open",
      "low",
      2,
      "12:00",
    ],
  ];
  const now = Date.now();
  const tasks = raw.map((r, i) => ({
    id: "task-" + (i + 1),
    ref: "VT-" + (2401 + i),
    title: pair(r[0], r[1]),
    description: pair(r[2], r[3]),
    pickup: pair(
      r[4],
      r[4]
        .replace("warehouse", "lager")
        .replace("terminal", "terminal")
        .replace("Jönköping city depot", "Jönköpings stadsdepå")
        .replace("vehicle yard", "fordonsgård")
        .replace("Loading bay", "Lastport")
        .replace("returns area", "returområde"),
    ),
    destination: pair(r[5], r[6]),
    cargo: pair(r[7], r[8]),
    assignments: r[9] ? [{ employeeId: r[9], status: r[10] }] : [],
    status: r[10],
    priority: r[11],
    dueDate: day(r[12]),
    dueTime: r[13],
    createdAt: new Date(now - 86400000 + i * 60000).toISOString(),
    notes: [],
  }));
  tasks[0].assignments.push({ employeeId: "emp-3", status: "open" });
  tasks[1].assignments.push({ employeeId: "emp-1", status: "done" });
  tasks[8].notes = [
    {
      id: "note-seed",
      text: pair(
        "Vehicle check complete. No issues found.",
        "Fordonskontroll klar. Inga problem upptäckta.",
      ),
      userId: "emp-1",
      at: new Date(now - 120 * 60000).toISOString(),
    },
  ];
  const activity = [
    {
      id: "a1",
      taskId: "task-1",
      kind: "activityProgress",
      userId: "emp-1",
      at: new Date(now - 12 * 60000).toISOString(),
    },
    {
      id: "a2",
      taskId: "task-10",
      kind: "activityDone",
      userId: "emp-2",
      at: new Date(now - 28 * 60000).toISOString(),
    },
    {
      id: "a3",
      taskId: "task-8",
      kind: "activityProgress",
      userId: "emp-3",
      at: new Date(now - 43 * 60000).toISOString(),
    },
    {
      id: "a4",
      taskId: "task-6",
      kind: "activityCreated",
      userId: "manager",
      at: new Date(now - 65 * 60000).toISOString(),
    },
  ];
  return {
    version: 3,
    people,
    tasks,
    activity,
    ...makeDemoHistory(people, tasks),
  };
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
function makeDemoHistory(people, tasks) {
  const attendance = [],
    accessAttempts = [],
    employeeEvents = [],
    staff = people.filter((p) => p.role === "employee");
  const workdays = [];
  for (let offset = 1; workdays.length < 7; offset++) {
    const date = day(-offset),
      weekday = new Date(date + "T12:00:00Z").getUTCDay();
    if (weekday !== 0 && weekday !== 6) workdays.push(date);
  }
  workdays.forEach((date, d) =>
    staff.forEach((p, i) => {
      const recordId = `sample-session-${date}-${p.id}`;
      const loginAt = stockholmTimestamp(
          date,
          ["07:02", "06:55", "07:14"][i % 3],
        ),
        logoutAt = stockholmTimestamp(date, ["15:48", "15:35", "16:08"][i % 3]);
      attendance.push({
        id: recordId,
        employeeId: p.id,
        loginAt,
        logoutAt,
        premises: "inside",
        sample: true,
        endReason: "manual",
      });
      const related = tasks.filter((x) =>
        x.assignments?.some((a) => a.employeeId === p.id),
      );
      [0, 1].forEach((n) => {
        const task = related[(d + n) % Math.max(1, related.length)];
        if (!task) return;
        const ref = `H-${date.replaceAll("-", "")}-${i + 1}${n + 1}`;
        for (const [kind, time] of [
          ["activityProgress", n ? "12:30" : "08:05"],
          ["activityDone", n ? "14:40" : "10:20"],
        ])
          employeeEvents.push({
            id: `sample-event-${date}-${p.id}-${n}-${kind}`,
            employeeId: p.id,
            actorId: p.id,
            kind,
            taskId: "",
            taskTitle: task.title,
            taskRef: ref,
            at: stockholmTimestamp(date, time),
            sample: true,
            sessionId: recordId,
          });
      });
    }),
  );
  if (staff.length)
    accessAttempts.push({
      id: "sample-access-blocked",
      employeeId: staff[staff.length - 1].id,
      at: stockholmTimestamp(workdays[0], "06:42"),
      reason: "outside",
      sample: true,
    });
  return { attendance, accessAttempts, employeeEvents };
}
function validState(s) {
  return (
    s?.version === 3 &&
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
    Array.isArray(s.tasks) &&
    s.tasks.every(
      (x) =>
        typeof x.id === "string" &&
        Array.isArray(x.assignments) &&
        new Set(x.assignments.map((a) => a.employeeId)).size ===
          x.assignments.length &&
        x.assignments.every(
          (a) =>
            s.people.some(
              (p) => p.id === a.employeeId && p.role === "employee",
            ) && ["open", "progress", "done"].includes(a.status),
        ) &&
        ["open", "progress", "done"].includes(x.status) &&
        ["low", "normal", "high"].includes(x.priority) &&
        typeof x.dueDate === "string" &&
        Array.isArray(x.notes),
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
    const raw = readStorage(KEY);
    if (raw) {
      const s = migrateState(JSON.parse(raw));
      if (validState(s)) {
        for (const x of s.tasks) refreshTaskStatus(x);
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
  if (data?.version === 1 && Array.isArray(data.tasks)) {
    for (const x of data.tasks) {
      x.assignments = x.assignee
        ? [{ employeeId: x.assignee, status: x.status }]
        : [];
      delete x.assignee;
    }
    data.version = 2;
  }
  if (
    data?.version === 2 &&
    Array.isArray(data.people) &&
    Array.isArray(data.tasks)
  ) {
    Object.assign(data, makeDemoHistory(data.people, data.tasks));
    data.version = 3;
  }
  return data;
}
function assignmentFor(task, employeeId = session) {
  return task.assignments.find((a) => a.employeeId === employeeId);
}
function tasksFor(employeeId) {
  return state.tasks
    .filter((x) => assignmentFor(x, employeeId))
    .map((x) => ({ ...x, status: assignmentFor(x, employeeId).status }));
}
function availableTasks() {
  return state.tasks.filter((x) => x.assignments.length === 0);
}
function refreshTaskStatus(task) {
  const a = task.assignments;
  task.status =
    !a.length || a.every((x) => x.status === "open")
      ? "open"
      : a.every((x) => x.status === "done")
        ? "done"
        : "progress";
}
function assignTaskToEmployee(taskId, targetId) {
  if (!isManager()) return false;
  const x = getTask(taskId);
  if (
    !x ||
    !employees().some((p) => p.id === targetId) ||
    assignmentFor(x, targetId)
  )
    return false;
  x.assignments.push({ employeeId: targetId, status: "open" });
  refreshTaskStatus(x);
  addActivity("activityAssigned", taskId, { targetId });
  return true;
}

function readSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}
function setSession(value) {
  try {
    if (value === null) sessionStorage.removeItem(SESSION_KEY);
    else sessionStorage.setItem(SESSION_KEY, value);
  } catch {}
}
function readTabValue(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function setTabValue(key, value) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, value);
  } catch {}
}
let premisesMode =
    readTabValue(LOCATION_KEY) === "outside" ? "outside" : "inside",
  loginFeedback = "",
  sessionAttendanceId = readTabValue(ATTENDANCE_SESSION_KEY),
  historyFilters = { employee: "", range: "7" },
  historyType = "attendance",
  historyLimit = 20,
  employeeManagerTab = "tasks";
let state = loadState(),
  session = readSession(),
  page = "overview",
  employeeId = null,
  filters = { search: "", status: "", assignee: "", priority: "" },
  view = "list",
  employeeTab = "mine",
  mobileOpen = false;
const user = () => state.people.find((p) => p.id === session);
const isManager = () => user()?.role === "manager";
const employees = () => state.people.filter((p) => p.role === "employee");
const getTask = (id) => state.tasks.find((x) => x.id === id);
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
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  tasks:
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
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n] ?? paths.tasks}</svg>`;
const avatar = (p, large = false) =>
  `<span class="avatar ${esc(p?.color ?? "")} ${large ? "large" : ""}" aria-hidden="true">${esc(
    (p?.name ?? "?")
      .split(" ")
      .map((x) => x[0])
      .slice(0, 2)
      .join(""),
  )}</span>`;
const brand = () =>
  `<div class="brand"><span class="brand-mark">V</span><div>vättern<small>${t("brand")}</small></div></div>`;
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
const overdue = (x) =>
  x.status !== "done" &&
  `${x.dueDate} ${x.dueTime || "23:59"}` < stockholmNow();
const badge = (x) =>
  `<span class="badge ${esc(x.status)}">${t(x.status)}</span>`;
const priority = (x) =>
  `<span class="priority ${esc(x.priority)}">${icon("flag")}${t(x.priority)}</span>`;
const due = (x) =>
  `<span class="due ${overdue(x) ? "overdue" : ""}">${dateLabel(x.dueDate)}<small>${esc(x.dueTime)}${overdue(x) ? " · " + t("overdueLabel") : ""}</small></span>`;
function person(id) {
  const p = state.people.find((p) => p.id === id);
  return p
    ? `<span class="person">${avatar(p)}${isManager() ? `<button data-action="employee" data-id="${esc(p.id)}">${esc(p.name.split(" ")[0])}</button>` : esc(p.name.split(" ")[0])}</span>`
    : `<span class="muted small">${t("unassigned")}</span>`;
}
function taskPeople(x) {
  return x.assignments.length
    ? `<div class="task-people">${x.assignments.map((a) => person(a.employeeId)).join("")}</div>`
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
        const task = getTask(a.taskId);
        return `<div class="activity-row"><span class="activity-icon">${icon(a.kind === "activityDone" ? "check" : a.kind === "activityNote" ? "note" : a.kind === "activityEmployee" ? "team" : "truck")}</span><div><p><strong>${esc(p?.name.split(" ")[0] ?? "")}</strong> ${t(a.kind)}${a.targetId && a.userId !== a.targetId ? ` · ${esc(state.people.find((p) => p.id === a.targetId)?.name ?? "")}` : ""}${task ? ` · <button class="task-title" data-action="detail" data-id="${esc(task.id)}" style="font-size:12px;font-weight:400">${esc(task.ref)}</button>` : ""}</p><small title="${esc(new Intl.DateTimeFormat(locale(), { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Stockholm" }).format(new Date(a.at)))}">${timeAgo(a.at)}</small></div></div>`;
      })
      .join("") || `<div class="empty">${t("noActivity")}</div>`
  );
}
function addActivity(kind, taskId = "", extra = {}) {
  state.activity.unshift({
    id: uid(),
    kind,
    taskId,
    userId: session,
    at: new Date().toISOString(),
    ...extra,
  });
  state.activity = state.activity.slice(0, 250);
  const employeeId =
    extra.targetId || (user()?.role === "employee" ? session : "");
  const x = getTask(taskId);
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
      taskId,
      taskTitle: structuredCloneText(x.title),
      taskRef: x.ref,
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
  return `<svg viewBox="0 0 390 190" role="img" aria-label="${t("schematic")}"><rect width="390" height="190" fill="#eff3ef"/><path d="M225-10c-13 31-5 59 8 86s5 51-6 71-9 37-6 53h140V-10Z" fill="#d8e9eb"/><path d="M222-10c-13 31-5 59 8 86s5 51-6 71-9 37-6 53" fill="none" stroke="#c1dcdf" stroke-width="2"/><g fill="none" stroke="#fff" stroke-width="5"><path d="M12 46 180 54 208 88 182 160 62 183M85-5l32 75-2 70 50 53M-5 119l97-15 118 18M170-5l-12 61 39 37 17 62 60 29"/></g><g fill="none" stroke="#d4dcd5" stroke-width="1"><path d="M12 46 180 54 208 88 182 160 62 183M85-5l32 75-2 70 50 53M-5 119l97-15 118 18M170-5l-12 61 39 37 17 62 60 29"/></g><path d="M185 155 193 120 208 88 196 64 213 39" stroke="#5c8f77" stroke-width="3" fill="none" stroke-dasharray="5 4"/><circle cx="185" cy="155" r="10" fill="#326a58" stroke="white" stroke-width="3"/><circle cx="208" cy="88" r="6" fill="#326a58" stroke="white" stroke-width="2"/><circle cx="213" cy="39" r="6" fill="#326a58" stroke="white" stroke-width="2"/><g font-family="system-ui" font-size="10" fill="#6a7e80"><text x="231" y="93">JÖNKÖPING</text><text x="230" y="37">Huskvarna</text><text x="197" y="159">Torsvik</text><text x="277" y="56" fill="#8fb2b8" font-style="italic">Vättern</text><text x="69" y="70">Bankeryd</text><text x="126" y="183" font-size="9">E4</text></g></svg>`;
}
function login() {
  return `<div class="login"><section class="login-hero">${brand()}<h1>${t("heroTitle")}</h1><p>${t("heroSub")}</p><div class="login-visual">${mapSvg()}</div><div class="hero-footer">${icon("pin")}${t("heroFooter")}</div></section><main class="login-content"><div class="login-top"><span class="demo-pill">${t("demo")}</span>${langs()}</div><h2>${t("loginTitle")}</h2><p>${t("loginSub")}</p>${premisesGate()}<div id="access-error" class="access-feedback" role="alert">${loginFeedback ? t("outsideDenied") : ""}</div><div class="login-accounts">${state.people.map((p) => `<button class="account-option" data-action="login-as" data-id="${esc(p.id)}">${avatar(p)}<span><strong>${esc(p.name)}</strong><small>${esc(p.email)}</small></span><span class="account-role">${t(p.role)}</span></button>`).join("")}</div><div class="divider">${t("orSignIn")}</div><form id="login-form" class="login-form"><div class="form-grid"><div class="field"><label for="login-email">${t("email")}</label><input type="email" id="login-email" name="email" autocomplete="username" required placeholder="sofia@vattern.demo"></div><div class="field"><label for="login-password">${t("password")}</label><input type="password" id="login-password" name="password" autocomplete="current-password" required placeholder="Demo2026!"></div></div><div id="login-error" class="error" role="alert"></div><button class="primary" type="submit">${t("signIn")}</button><p class="muted tiny" style="margin:12px 0 0">${t("defaultPassword")} <strong>Demo2026!</strong></p></form><div class="demo-notice"><strong>${t("demoNoteTitle")}</strong><br>${t("demoNote")}</div></main></div>`;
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
        : page === "tasks"
          ? manager
            ? "tasks"
            : "employeeTasks"
          : page;
  return `<div class="shell"><aside class="sidebar ${mobileOpen ? "mobile-open" : ""}">${button("close", "toggle-menu", "close", "ghost close-mobile")}${brand()}<p class="nav-label">${t("workspace")}</p><nav class="nav">${navItem("overview", "grid", manager ? "overview" : "myDay")}${navItem("tasks", "tasks", manager ? "tasks" : "employeeTasks", manager ? state.tasks.filter((x) => x.status !== "done").length : tasksFor(session).filter((x) => x.status !== "done").length)}${manager ? navItem("team", "team", "team") + navItem("history", "clock", "attendanceHistory") : ""}${navItem("settings", "settings", "settings")}</nav><div class="side-bottom"><div class="hub-card"><div class="eyebrow">${t("hubSub")}</div><strong>${t("hub")}</strong><div class="small">${t("localTime")}</div></div><div class="side-profile">${avatar(u)}<div><strong>${esc(u.name)}</strong><small>${t(u.role)}</small></div><button class="ghost icon-button" data-action="logout" title="${t("signOut")}" aria-label="${t("signOut")}">${icon("logout")}</button></div></div></aside><div class="main"><header class="topbar"><button class="ghost icon-button mobile-menu" data-action="toggle-menu" aria-label="${t("menu")}" aria-expanded="${mobileOpen}">${icon("menu")}</button><div class="breadcrumb"><span>${t("operations")}</span><span>${icon("chevron")}</span><strong>${t(current)}</strong></div><div class="top-actions"><span class="demo-pill">${t("demo")}</span>${langs()}${button("switchAccount", "switch-account", "switch", "ghost")}</div></header>${storageFailure ? `<div class="storage-warning" role="alert">${t("storageError")}</div>` : ""}<main class="content">${manager ? "" : employeeSessionBanner()}${page === "overview" ? (manager ? managerDashboard() : employeeDashboard()) : page === "tasks" ? (manager ? managerTasks() : employeeDashboard()) : page === "team" ? teamPage() : page === "employee" ? employeePage() : page === "history" && manager ? historyPage() : settingsPage()}<footer class="footer"><span>${t("footer")}</span><span>${icon("shield")}${t(storageFailure ? "sessionOnly" : "localSaved")}</span></footer></main></div></div>`;
}
function pageHeading(title, sub, actions = "") {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${sub}</p></div><div class="heading-actions">${actions}</div></div>`;
}
function stats(tasks, forTeam = true) {
  const active = tasks.filter((x) => x.status !== "done"),
    progress = tasks.filter((x) => x.status === "progress"),
    done = tasks.filter((x) => x.status === "done"),
    late = tasks.filter(overdue),
    available = availableTasks();
  const specs = [
    [
      "activeTasks",
      active.length,
      "tasks",
      late.length
        ? `<span class="red">${late.length} ${t("needAttention")}</span>`
        : t("noOverdue"),
    ],
    ["inProgress", progress.length, "truck", t("onTheRoad")],
    [
      "completed",
      done.length,
      "check",
      `${tasks.length ? Math.round((done.length / tasks.length) * 100) : 0}% ${t("ofTotal")}`,
    ],
    forTeam
      ? ["availableTeam", employees().length, "team", t("activeMembers")]
      : ["unclaimed", available.length, "box", t("readyPickup")],
  ];
  const clickable = isManager() && page === "overview";
  return `<div class="stats">${specs
    .map((s, i) => {
      const tag = clickable ? "button" : "div";
      const action =
        i === 3
          ? 'data-action="navigate" data-id="team"'
          : `data-action="dashboard-filter" data-status="${["active", "progress", "done"][i]}"`;
      return `<${tag} class="stat ${clickable ? "metric-button" : ""}" ${clickable ? action : ""}><span class="stat-label">${t(s[0])}${icon(s[2])}</span><span class="stat-number">${s[1].toString().padStart(2, "0")}</span><span class="stat-foot">${s[3]}</span></${tag}>`;
    })
    .join("")}</div>`;
}
function taskCounts(tasks) {
  return Object.fromEntries(
    ["open", "progress", "done"].map((status) => [
      status,
      tasks.filter((x) => x.status === status).length,
    ]),
  );
}
function chartStatusLabel(status) {
  return t(
    status === "open"
      ? "awaitingPickup"
      : status === "done"
        ? "finished"
        : "inProgress",
  );
}
function chartFilterAttrs(status = "", employee = "") {
  return `data-action="dashboard-filter" data-status="${esc(status)}"${employee ? ` data-employee="${esc(employee)}"` : ""}`;
}
function dashboardCharts() {
  const statuses = ["open", "progress", "done"],
    counts = taskCounts(state.tasks),
    total = state.tasks.length;
  const colors = { open: "#91a9b8", progress: "#d9aa43", done: "#38795e" };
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
    ...employees().map((p) => tasksFor(p.id).length),
  );
  const rows = employees()
    .map((p) => {
      const tasks = tasksFor(p.id),
        c = taskCounts(tasks);
      return `<div class="team-chart-row"><div class="team-chart-person">${avatar(p)}<button class="task-title" data-action="employee" data-id="${esc(p.id)}">${esc(p.name)}</button><span>${tasks.length}</span></div><div class="team-chart-track"><div class="team-chart-stack" style="width:${(tasks.length / maxAssignments) * 100}%">${statuses
        .filter((status) => c[status] > 0)
        .map(
          (status) =>
            `<button class="team-chart-segment chart-${status}" style="width:${(c[status] / tasks.length) * 100}%" ${chartFilterAttrs(status, p.id)} aria-label="${esc(p.name)} · ${esc(chartStatusLabel(status))}: ${c[status]}. ${t("viewMatching")}" title="${esc(chartStatusLabel(status))}: ${c[status]}">${c[status]}</button>`,
        )
        .join("")}</div></div></div>`;
    })
    .join("");
  return `<div class="dashboard-charts"><section class="panel status-chart-panel" aria-labelledby="task-pulse-title"><div class="panel-head"><div><h2 id="task-pulse-title">${t("taskPulse")}</h2><p class="muted">${t("taskPulseSub")}</p></div>${button("viewAll", "navigate", "", "ghost", "tasks")}</div><div class="status-chart-content"><div class="donut-wrap"><svg viewBox="0 0 220 220" class="status-donut" role="group" aria-label="${t("taskPulse")}"><circle cx="110" cy="110" r="80" fill="none" stroke="#edf1ef" stroke-width="25"/>${arcs}</svg><button class="donut-total" ${chartFilterAttrs()} aria-label="${t("allTasks")}: ${total}"><strong>${total}</strong><span>${t("totalTasks")}</span></button></div><div class="chart-legend">${statuses.map((status) => `<button class="chart-legend-row" ${chartFilterAttrs(status)} aria-label="${esc(chartStatusLabel(status))}: ${counts[status]}. ${t("viewMatching")}"><span class="chart-swatch chart-${status}" aria-hidden="true"></span><span class="chart-legend-label">${chartStatusLabel(status)}</span><strong>${counts[status]}</strong><small>${total ? Math.round((counts[status] / total) * 100) : 0}%</small></button>`).join("")}<p class="chart-explanation">${t("waitingHelp")}</p></div></div><div class="chart-quick-filters"><button ${chartFilterAttrs("overdue")}>${icon("clock")}<span>${t("overdueTasks")}</span><strong>${state.tasks.filter(overdue).length}</strong></button><button ${chartFilterAttrs("", "unassigned")}>${icon("box")}<span>${t("unassignedTasks")}</span><strong>${availableTasks().length}</strong></button></div><p class="chart-footnote">${t("chartHint")}</p></section><section class="panel team-chart-panel" aria-labelledby="team-progress-title"><div class="panel-head"><div><h2 id="team-progress-title">${t("teamProgress")}</h2><p class="muted">${t("teamProgressSub")}</p></div><span class="chart-assignment-total">${state.tasks.reduce((n, x) => n + x.assignments.length, 0)} ${t("assignmentsLabel")}</span></div><div class="team-chart-legend">${statuses.map((status) => `<span><i class="chart-swatch chart-${status}" aria-hidden="true"></i>${chartStatusLabel(status)}</span>`).join("")}</div><div class="team-chart-rows">${rows || `<p class="muted small">${t("noEmployees")}</p>`}</div><p class="chart-footnote">${t("sharedChartHelp")}</p></section></div>`;
}
function openTaskBreakdown(status = "", employee = "") {
  if (!isManager()) return;
  page = "tasks";
  view = "list";
  mobileOpen = false;
  filters = {
    search: "",
    status: ["open", "progress", "done", "active", "overdue"].includes(status)
      ? status
      : "",
    assignee:
      employee === "unassigned" || employees().some((p) => p.id === employee)
        ? employee
        : "",
    priority: "",
  };
  closeModal();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function managerDashboard() {
  return `${pageHeading(`${t("welcome")} ${esc(user().name.split(" ")[0])}.`, t("overviewSub"), button("newTask", "new-task", "plus", "primary"))}<div class="date-label" style="margin-top:-13px;margin-bottom:23px">${icon("calendar")}${new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Stockholm" }).format(new Date())} · Jönköping</div>${attendanceTeaser()}${stats(state.tasks)}${dashboardCharts()}<div class="dashboard-grid"><section class="panel"><div class="panel-head"><div><h2>${t("taskOverview")}</h2><p class="muted">${t("acrossTeam")} · ${t("localTime")}</p></div>${button("viewAll", "navigate", "", "ghost", "tasks")}</div>${taskTable(sortTasks(state.tasks).slice(0, 7))}<div class="table-footer"><span>${t("showing")} ${Math.min(7, state.tasks.length)} ${t("of")} ${state.tasks.length} ${t("taskCount")}</span><span>${t("localSaved")}</span></div></section><div class="section-stack"><section class="panel"><div class="panel-head"><h2>${t("hub")}</h2>${icon("pin")}</div><div class="mini-map">${mapSvg()}<span class="map-overlay">${t("schematic")}</span></div><div class="hub-info"><strong>${t("hubSub")}</strong><p>${t("hubAddress")}</p><div class="hub-numbers"><div><strong>${new Set(state.tasks.map((x) => (typeof x.destination === "object" ? x.destination.en : x.destination))).size.toString().padStart(2, "0")}</strong><small>${t("localRoutes")}</small></div><div><strong>${state.tasks
    .filter((x) => x.assignments.length === 0)
    .length.toString()
    .padStart(
      2,
      "0",
    )}</strong><small>${t("unclaimed")}</small></div></div></div></section><section class="panel"><div class="panel-head"><div><h2>${t("workload")}</h2><p class="muted">${t("workloadSub")}</p></div></div>${employees()
    .map((p) => {
      const all = tasksFor(p.id),
        active = all.filter((x) => x.status !== "done").length;
      return `<div class="workload-row">${avatar(p)}<div class="workload-body"><strong><button class="task-title" data-action="employee" data-id="${esc(p.id)}" style="font-size:12px">${esc(p.name)}</button></strong><div class="progress-track"><span style="width:${(active / Math.max(1, ...employees().map((p) => tasksFor(p.id).filter((x) => x.status !== "done").length))) * 100}%"></span></div></div><span class="workload-count">${active} ${t("active")}</span></div>`;
    })
    .join(
      "",
    )}</section><section class="panel"><div class="panel-head"><h2>${t("recentActivity")}</h2></div>${activityRows(state.activity.slice(0, 3))}</section></div></div>`;
}
function sortTasks(items) {
  const rank = { progress: 0, open: 1, done: 2 };
  return [...items].sort(
    (a, b) =>
      rank[a.status] - rank[b.status] ||
      a.dueDate.localeCompare(b.dueDate) ||
      (a.dueTime || "").localeCompare(b.dueTime || ""),
  );
}
function taskTable(items, employeeContext = "") {
  if (!items.length) return empty("noTasks", "noTasksSub");
  return `<div class="table-wrap"><table><thead><tr><th>${t("task")}</th><th>${t(employeeContext ? "employeeStatus" : "overallStatus")}</th><th>${t("assignee")}</th><th>${t("priority")}</th><th>${t("due")}</th></tr></thead><tbody>${items.map((x) => `<tr><td><button class="task-title" data-action="detail" data-id="${esc(x.id)}">${esc(localText(x.title))}</button><div class="task-meta"><span class="id-label">${esc(x.ref)}</span>${icon("pin")}${esc(localText(x.destination))}</div></td><td>${badge(x)}${employeeContext ? "" : assignmentProgress(x)}</td><td>${taskPeople(x)}</td><td>${priority(x)}</td><td>${due(x)}</td></tr>`).join("")}</tbody></table></div>`;
}
function empty(title, sub) {
  return `<div class="empty">${icon("box")}<h3>${t(title)}</h3>${t(sub)}</div>`;
}
function filteredTasks(base = state.tasks) {
  const employee = employees().find((p) => p.id === filters.assignee);
  const candidates = employee
    ? base
        .filter((x) => assignmentFor(x, employee.id))
        .map((x) => ({ ...x, status: assignmentFor(x, employee.id).status }))
    : base;
  return sortTasks(
    candidates.filter(
      (x) =>
        (!filters.status ||
          (filters.status === "active"
            ? x.status !== "done"
            : filters.status === "overdue"
              ? overdue(x)
              : x.status === filters.status)) &&
        (!filters.assignee ||
          (filters.assignee === "unassigned"
            ? x.assignments.length === 0
            : Boolean(assignmentFor(x, filters.assignee)))) &&
        (!filters.priority || x.priority === filters.priority) &&
        (!filters.search ||
          [
            localText(x.title),
            localText(x.description),
            localText(x.pickup),
            localText(x.destination),
            localText(x.cargo),
            x.ref,
          ]
            .join(" ")
            .toLocaleLowerCase(locale())
            .includes(filters.search.toLocaleLowerCase(locale()))),
    ),
  );
}
function options(values, selected, blank = "") {
  return `${blank ? `<option value="">${t(blank)}</option>` : ""}${values.map(([v, label]) => `<option value="${esc(v)}" ${v === selected ? "selected" : ""}>${esc(label)}</option>`).join("")}`;
}
function taskToolbar() {
  return `<div class="toolbar"><div class="search">${icon("search")}<input id="task-search" type="search" aria-label="${t("search")}" placeholder="${t("search")}" value="${esc(filters.search)}"></div><select data-filter="status" aria-label="${t("status")}">${options(
    [
      ["active", t("activeTasks")],
      ["overdue", t("overdueTasks")],
      ...["open", "progress", "done"].map((x) => [x, t(x)]),
    ],
    filters.status,
    "allStatuses",
  )}</select><select data-filter="assignee" aria-label="${t("assignee")}">${options([["unassigned", t("unassigned")], ...employees().map((p) => [p.id, p.name])], filters.assignee, "allEmployees")}</select><select data-filter="priority" aria-label="${t("priority")}">${options(
    ["high", "normal", "low"].map((x) => [x, t(x)]),
    filters.priority,
    "allPriorities",
  )}</select><div class="view-toggle">${["list", "board"].map((v) => `<button class="${view === v ? "active" : ""}" data-action="view" data-id="${v}" title="${t(v)}" aria-label="${t(v)}" aria-pressed="${view === v}">${icon(v)}</button>`).join("")}</div></div>`;
}
function taskCard(x, employeeMode = false, employeeContext = "") {
  const own = assignmentFor(x),
    claimable = x.assignments.length === 0;
  return `<article class="task-card"><div style="display:flex;justify-content:space-between;gap:8px">${badge(x)}${priority(x)}</div><button class="task-title" data-action="detail" data-id="${esc(x.id)}">${esc(localText(x.title))}</button><div class="task-meta">${icon("box")}${esc(localText(x.cargo)) || esc(x.ref)}</div><div class="task-meta" style="margin-top:13px;align-items:flex-start">${icon("pin")}<span>${esc(localText(x.pickup))}<br><span style="line-height:2">${esc(localText(x.destination))}</span></span></div><div class="card-end">${employeeMode ? `<span class="muted tiny">${t("dueAt")}</span>` : taskPeople(x)}${due(x)}</div>${!employeeMode ? (employeeContext ? "" : assignmentProgress(x)) : claimable ? button("pickUp", "claim", "plus", "primary", x.id) : own?.status === "open" ? button("startTask", "start", "truck", "primary", x.id) : own?.status === "progress" ? button("markDone", "finish", "check", "primary", x.id) : button("viewDetails", "detail", "", "", x.id)}</article>`;
}

function taskBoard(items, employeeContext = "") {
  return `<div class="board">${["open", "progress", "done"]
    .map(
      (s) =>
        `<section class="board-column"><div class="board-heading"><span class="badge ${s}">${t(s)}</span><span class="muted">${items.filter((x) => x.status === s).length}</span></div>${
          items
            .filter((x) => x.status === s)
            .map((x) => taskCard(x, false, employeeContext))
            .join("") ||
          `<p class="tiny muted" style="padding:12px 0">${t("noTasks")}</p>`
        }</section>`,
    )
    .join("")}</div>`;
}
function managerTasks() {
  const items = filteredTasks(),
    employee = employees().find((p) => p.id === filters.assignee);
  const selected = Boolean(
    filters.status || filters.assignee || filters.priority || filters.search,
  );
  return `${pageHeading(t("allTasks"), t("taskSub"), button("newTask", "new-task", "plus", "primary"))}<section class="panel"><div class="panel-head"><h2>${t("taskOverview")} <span class="muted small">(${state.tasks.length})</span></h2>${button("backOverview", "navigate", "", "ghost", "overview")}</div>${taskToolbar()}${selected ? `<div class="filter-context"><div><strong>${employee ? esc(employee.name) : filters.assignee === "unassigned" ? t("unassignedTasks") : t("acrossTeam")}${filters.status ? " · " + t(filters.status === "active" ? "activeTasks" : filters.status === "overdue" ? "overdueTasks" : filters.status) : ""} <span>(${items.length})</span></strong><p>${t(employee ? "employeeFilterHelp" : "taskFilterHelp")}</p></div>${button("clearFilters", "clear-filters", "close", "ghost")}</div>` : ""}${view === "board" ? taskBoard(items, employee?.id ?? "") : taskTable(items, employee?.id ?? "")}<div class="table-footer"><span>${t("showing")} ${items.length} ${t("of")} ${state.tasks.length} ${t("taskCount")}</span><span>${t("localTime")}</span></div></section>`;
}
function teamPage() {
  return `${pageHeading(t("team"), t("teamSub"), button("addEmployee", "add-employee", "plus", "primary"))}<div class="employee-grid">${employees()
    .map((p) => {
      const tasks = tasksFor(p.id);
      return `<article class="panel employee-card"><div class="employee-card-top">${avatar(p, true)}<span class="demo-pill">${t(p.job) || t("employee")}</span></div><h2>${esc(p.name)}</h2><p>${t("employee")} · Jönköping</p><div class="employee-contact"><span>${icon("mail")}${esc(p.email)}</span><span>${icon("phone")}${esc(p.phone) || t("phoneMissing")}</span></div><div class="employee-stats"><div><strong>${tasks.filter((x) => x.status !== "done").length}</strong><small>${t("activeTasks")}</small></div><div><strong>${tasks.filter((x) => x.status === "done").length}</strong><small>${t("completed")}</small></div><div><strong>${tasks.filter(overdue).length}</strong><small>${t("needAttention")}</small></div></div>${button("viewEmployee", "employee", "", "", p.id)}</article>`;
    })
    .join("")}</div>`;
}
function employeePage() {
  const p = employees().find((p) => p.id === employeeId);
  if (!p) return teamPage();
  const tasks = tasksFor(p.id);
  return `${pageHeading(t("employeeOverview"), t("teamSub"), button("backTeam", "navigate", "", "", "team"))}<section class="panel employee-banner">${avatar(p, true)}<div><h2>${esc(p.name)}</h2><p>${t(p.job)} · ${esc(p.email)}${p.phone ? " · " + esc(p.phone) : ""}</p></div>${button("assignTask", "assign-tasks", "plus", "primary", p.id)}</section><div class="tabs" role="group" aria-label="${t("employeeOverview")}">${[
    ["tasks", "currentTasks"],
    ["history", "history"],
  ]
    .map(
      ([id, label]) =>
        `<button data-action="employee-manager-tab" data-id="${id}" class="${employeeManagerTab === id ? "active" : ""}" aria-pressed="${employeeManagerTab === id}">${icon(id === "history" ? "clock" : "tasks")}${t(label)}</button>`,
    )
    .join(
      "",
    )}</div>${employeeManagerTab === "history" ? historyContent(p.id) : `${stats(tasks, false)}<section class="panel"><div class="panel-head"><h2>${t("assignedTasks")} <span class="muted small">(${tasks.length})</span></h2>${button("viewHistory", "employee-history", "clock", "ghost", p.id)}</div>${taskTable(sortTasks(tasks), p.id)}</section>`}`;
}
function employeeDashboard() {
  const mine = tasksFor(session),
    available = availableTasks();
  const items =
    employeeTab === "available"
      ? available
      : mine.filter((x) =>
          employeeTab === "done" ? x.status === "done" : x.status !== "done",
        );
  return `${pageHeading(t("myDay"), `${t("welcome")} ${esc(user().name.split(" ")[0])}. ${t("myDaySub")}`)}${stats(mine, false)}<div class="tabs" role="group" aria-label="${t("tasks")}">${[
    ["mine", "myAssigned", mine.filter((x) => x.status !== "done").length],
    ["available", "available", available.length],
    ["done", "completed", mine.filter((x) => x.status === "done").length],
  ]
    .map(
      ([v, l, c]) =>
        `<button class="${employeeTab === v ? "active" : ""}" data-action="employee-tab" data-id="${v}" aria-pressed="${employeeTab === v}">${t(l)} <span class="muted">(${c})</span></button>`,
    )
    .join("")}</div>${
    items.length
      ? `<div class="employee-task-grid">${sortTasks(items)
          .map((x) => taskCard(x, true))
          .join("")}</div>`
      : empty(
          employeeTab === "available" ? "noAvailable" : "noMine",
          employeeTab === "available" ? "noAvailableSub" : "noMineSub",
        )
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
      : `<p class="muted small">${t("noSessionTasks")}</p>`;
  return `<div class="table-wrap"><table class="history-table event-history-table"><thead><tr><th>${t("eventTime")}</th><th>${t("employee")}</th><th>${t("taskEvent")}</th><th>${t("task")}</th><th>${t("recordSource")}</th></tr></thead><tbody>${records
    .map((x) => {
      const actor = state.people.find((p) => p.id === x.actorId);
      return `<tr><td class="history-date">${historyDate(x.at)}<small class="history-secondary clock-value">${clockLabel(x.at)}</small></td><td>${historyPerson(x.employeeId)}</td><td><span class="event-kind ${x.kind === "activityDone" ? "completed-event" : ""}">${icon(x.kind === "activityDone" ? "check" : x.kind === "activityNote" ? "note" : "tasks")}${t(x.kind)}</span>${actor && x.actorId !== x.employeeId ? `<small class="history-secondary">${t("performedBy")}: ${esc(actor.name)}</small>` : ""}</td><td>${x.taskId && getTask(x.taskId) ? `<button class="task-title" data-action="detail" data-id="${esc(x.taskId)}">${esc(localText(x.taskTitle))}</button>` : `<strong class="history-task-title">${esc(localText(x.taskTitle))}</strong>`}<small class="history-secondary">${esc(x.taskRef)}</small></td><td>${sourceTag(x)}</td></tr>`;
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
    `<div class="modal-body"><div class="session-modal-person">${avatar(p, true)}<div><h3>${esc(p?.name ?? "")}</h3><p>${historyDate(record.loginAt)} · ${sourceTag(record)}</p></div></div><dl class="detail-grid"><div><dt>${t("signInTime")}</dt><dd class="clock-value">${clockLabel(record.loginAt)}</dd></div><div><dt>${t("signOutTime")}</dt><dd class="clock-value">${record.logoutAt ? `${clockLabel(record.logoutAt)}${stockholmDate(record.logoutAt) !== stockholmDate(record.loginAt) ? " · " + historyDate(record.logoutAt) : ""}` : t("stillOpen")}</dd></div><div><dt>${t("sessionDuration")}</dt><dd>${durationLabel(new Date(end) - new Date(record.loginAt))}${!record.logoutAt ? " · " + t("ongoing") : ""}</dd></div><div><dt>${t("endReason")}</dt><dd>${t(!record.logoutAt ? "stillOpen" : record.endReason === "switch" ? "accountSwitch" : "manualSignOut")}</dd></div></dl><div class="session-verification">${icon("shield")}<span>${t("premisesPassed")}<small>${t("simulated")} · Torsvik</small></span></div><h3 style="margin-top:24px">${t("sessionTasks")} <span class="muted small">(${events.length})</span></h3><p class="muted small">${t("sessionTasksHelp")}</p><div class="session-event-list">${events.map((x) => `<div class="session-event"><span class="session-event-icon ${x.kind === "activityDone" ? "done" : ""}">${icon(x.kind === "activityDone" ? "check" : "tasks")}</span><div><strong>${esc(localText(x.taskTitle))}</strong><small>${t(x.kind)} · ${esc(x.taskRef)}${x.actorId !== record.employeeId ? " · " + esc(state.people.find((p) => p.id === x.actorId)?.name ?? "") : ""}</small></div><time>${clockLabel(x.at)}</time></div>`).join("") || `<p class="muted small">${t("noSessionTasks")}</p>`}</div></div>`,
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
  document.title = `Vättern · ${t("operations")}`;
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
function taskForm(id = "") {
  if (!isManager()) return;
  const x = getTask(id);
  const value = (k) => (x ? localText(x[k]) : "");
  showModal(
    t(x ? "editTask" : "newTask"),
    `<form id="task-form" data-id="${esc(id)}"><div class="modal-body"><div class="form-grid"><div class="field full"><label for="f-title">${t("title")} *</label><input id="f-title" name="title" required maxlength="140" placeholder="${t("titlePlaceholder")}" value="${esc(value("title"))}"></div><div class="field full"><label for="f-description">${t("description")}</label><textarea id="f-description" name="description" maxlength="2000" placeholder="${t("descriptionPlaceholder")}">${esc(value("description"))}</textarea></div>${field("pickup", "pickup", value("pickup"), "text", `maxlength="160" placeholder="${t("pickupPlaceholder")}"`, true)}${field("destination", "destination", value("destination"), "text", `maxlength="160" placeholder="${t("destinationPlaceholder")}"`, true)}<div class="field"><label for="f-priority">${t("priority")}</label><select id="f-priority" name="priority">${options(
      ["high", "normal", "low"].map((x) => [x, t(x)]),
      x?.priority ?? "normal",
    )}</select></div>${field("dueDate", "date", x?.dueDate ?? day(), "date", "", true)}${field("dueTime", "time", x?.dueTime ?? "16:00", "time", "", true)}<div class="full">${field("cargo", "cargo", value("cargo"), "text", `maxlength="140" placeholder="${t("cargoPlaceholder")}"`)}</div></div><p class="muted tiny">* ${t("requiredFields")}</p></div><div class="modal-footer">${button("cancel", "close")}<button type="submit" class="primary">${t(x ? "save" : "newTask")}</button></div></form>`,
    "",
    "task-form",
    id,
  );
}
function employeeForm() {
  if (!isManager()) return;
  showModal(
    t("addEmployee"),
    `<form id="employee-form"><div class="modal-body">${field("name", "name", "", "text", 'maxlength="80" autocomplete="off"', true)}${field("email", "email", "", "email", 'maxlength="120" autocomplete="off"', true)}<div class="form-grid">${field("phone", "phone", "", "tel", 'maxlength="40"')}<div class="field"><label for="f-job">${t("job")}</label><select id="f-job" name="job">${options(
      ["driver", "warehouse", "employee"].map((x) => [x, t(x)]),
      "driver",
    )}</select></div></div>${field("password", "password", "Demo2026!", "text", 'minlength="6" maxlength="100" autocomplete="off"', true)}<p class="tiny muted">${t("passwordHelp")}</p><p class="error" id="employee-error" role="alert"></p></div><div class="modal-footer">${button("cancel", "close")}<button type="submit" class="primary">${t("addEmployee")}</button></div></form>`,
    "",
    "employee-form",
  );
}
function employeeAssignmentPicker(targetId) {
  if (!isManager()) return;
  const p = employees().find((p) => p.id === targetId);
  if (!p) return;
  showModal(
    t("assignTask"),
    `<form id="employee-assignments-form" data-id="${esc(targetId)}"><div class="modal-body"><h3>${esc(p.name)}</h3><p class="muted small">${t("assignmentHelp")}</p><div class="search" style="margin-bottom:16px">${icon("search")}<input id="assignment-search" type="search" aria-label="${t("searchExisting")}" placeholder="${t("searchExisting")}"></div><div class="assignment-options">${
      sortTasks(state.tasks)
        .map((x) => {
          const a = assignmentFor(x, targetId);
          return `<label class="assignment-option"><input type="checkbox" name="taskIds" value="${esc(x.id)}" ${a ? "checked disabled" : ""}><span><strong>${esc(localText(x.title))}</strong><small>${esc(x.ref)} · ${esc(localText(x.destination))}</small><small>${a ? t("alreadyAssigned") + " · " + t(a.status) : x.assignments.length + " " + t("teamMembersLabel")}</small></span>${badge(x)}</label>`;
        })
        .join("") || `<p class="muted small">${t("createFirst")}</p>`
    }</div><p class="tiny muted" style="margin:16px 0 0">${t("sharedHelp")}</p></div><div class="modal-footer">${button("cancel", "close")}<button class="primary" type="submit">${t("assignTask")}</button></div></form>`,
    "",
    "employee-assignments",
    targetId,
  );
}
function taskAssignmentPicker(taskId) {
  if (!isManager()) return;
  const x = getTask(taskId);
  if (!x) return;
  showModal(
    t("assignPeople"),
    `<form id="task-assignees-form" data-id="${esc(taskId)}"><div class="modal-body"><h3>${esc(localText(x.title))}</h3><p class="muted small">${t("sharedHelp")}</p><div class="assignment-options">${employees()
      .map(
        (p) =>
          `<label class="assignment-option"><input type="checkbox" name="employeeIds" value="${esc(p.id)}" ${assignmentFor(x, p.id) ? "checked" : ""}>${avatar(p)}<span><strong>${esc(p.name)}</strong><small>${t(p.job)}</small></span>${assignmentFor(x, p.id) ? badge(assignmentFor(x, p.id)) : ""}</label>`,
      )
      .join(
        "",
      )}</div></div><div class="modal-footer">${button("cancel", "detail", "", "", taskId)}<button type="submit" class="primary">${t("save")}</button></div></form>`,
    "",
    "task-assignees",
    taskId,
  );
}
function canSee(x) {
  return Boolean(
    user() && (isManager() || assignmentFor(x) || x.assignments.length === 0),
  );
}

function taskDetail(id) {
  const x = getTask(id);
  if (!x || !canSee(x)) return;
  const own = assignmentFor(x),
    canUpdate = isManager() || Boolean(own),
    display = isManager() ? x : { ...x, status: own?.status ?? x.status };
  const statusButtons = (a) =>
    `<div class="status-actions">${["open", "progress", "done"].map((s) => `<button class="${a.status === s ? "active" : ""}" data-action="status" data-id="${esc(x.id)}" data-employee="${esc(a.employeeId)}" data-status="${s}" aria-pressed="${a.status === s}">${icon(s === "done" ? "check" : s === "progress" ? "truck" : "clock")}${t(s)}</button>`).join("")}</div>`;
  showModal(
    t("task"),
    `<div class="modal-body"><div class="detail-top"><span class="muted small">${esc(x.ref)}</span>${priority(x)}</div><h3 class="detail-title">${esc(localText(x.title))}</h3><div class="small muted" style="margin-bottom:8px">${t(isManager() ? "overallStatus" : "yourStatus")}</div>${badge(display)}${isManager() ? assignmentProgress(x) : ""}<p class="detail-description" style="margin-top:17px">${esc(localText(x.description))}</p><div class="route-detail"><span>${icon("box")}<div><small>${t("pickup")}</small>${esc(localText(x.pickup))}</div></span><span>${icon("pin")}<div><small>${t("destination")}</small>${esc(localText(x.destination))}</div></span></div><dl class="detail-grid"><div><dt>${t("assignee")}</dt><dd>${taskPeople(x)}</dd></div><div><dt>${t("dueAt")}</dt><dd>${due(display)}</dd></div><div><dt>${t("cargo")}</dt><dd class="break">${esc(localText(x.cargo)) || "—"}</dd></div><div><dt>${t("created")}</dt><dd>${dateLabel(x.createdAt.slice(0, 10))}</dd></div></dl>
  ${isManager() ? `<div class="assignment-heading"><h3>${t("assignmentStatus")}</h3>${button("assignPeople", "assign-people", "team", "", id)}</div><p class="muted tiny">${t("sharedHelp")}</p>${x.assignments.map((a) => `<section class="assignment-person">${person(a.employeeId)}${statusButtons(a)}</section>`).join("") || `<p class="muted small">${t("noAssignments")}</p>`}` : own ? `<h3>${t("updateStatus")}</h3>${statusButtons(own)}<p class="muted tiny">${t("sharedHelp")}</p>` : button("pickUp", "claim", "plus", "primary", id)}
  <h3 style="margin-top:25px">${t("notes")}</h3><div class="note-list">${x.notes.map((n) => `<div class="note">${esc(localText(n.text))}<small>${esc(state.people.find((p) => p.id === n.userId)?.name ?? "")} · ${timeAgo(n.at)}</small></div>`).join("") || `<p class="muted small">${t("noNotes")}</p>`}</div>${canUpdate ? `<form id="note-form" data-id="${esc(id)}"><div class="field"><label class="tiny" for="task-note">${t("addNote")}</label><textarea id="task-note" name="note" required maxlength="1000" placeholder="${t("notePlaceholder")}"></textarea></div><button type="submit">${icon("note")}${t("addNote")}</button></form>` : ""}<h3 style="margin-top:26px">${t("taskActivity")}</h3>${activityRows(state.activity.filter((a) => a.taskId === id).slice(0, 8))}</div>`,
    isManager()
      ? `${button("deleteTask", "confirm-delete", "", "danger", id)}${button("editTask", "edit-task", "edit", "primary", id)}`
      : button("close", "close"),
    "detail",
    id,
  );
}

function confirmDelete(id) {
  if (!isManager()) return;
  showModal(
    t("deleteConfirm"),
    `<div class="modal-body"><p class="small muted">${t("deleteExplanation")}</p><strong>${esc(localText(getTask(id)?.title))}</strong></div>`,
    `${button("cancel", "detail", "", "", id)}${button("delete", "delete", "", "danger", id)}`,
    "delete",
    id,
  );
}
function changeStatus(id, status, claim = false, targetId = session) {
  const x = getTask(id);
  if (!x || !user()) return;
  if (claim) {
    if (isManager() || x.assignments.length) {
      closeModal();
      render();
      toast(t("permissionsChanged"));
      return;
    }
    x.assignments.push({ employeeId: session, status: "progress" });
    addActivity("activityClaimed", id, { targetId: session });
  } else {
    if (!isManager() && targetId !== session) return;
    const a = assignmentFor(x, targetId);
    if (
      !a ||
      !["open", "progress", "done"].includes(status) ||
      a.status === status
    )
      return;
    a.status = status;
    addActivity(
      status === "done"
        ? "activityDone"
        : status === "progress"
          ? "activityProgress"
          : "activityOpen",
      id,
      { targetId },
    );
  }
  refreshTaskStatus(x);
  save();
  render();
  if (modal.open) taskDetail(id);
  toast(
    t(claim ? "claimed" : status === "done" ? "doneMessage" : "statusUpdated"),
  );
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
  if (session === id && (p.role === "manager" || currentAttendance())) {
    render();
    return true;
  }
  if (user()) endEmployeeSession("switch");
  session = id;
  page = "overview";
  employeeTab = "mine";
  employeeManagerTab = "tasks";
  loginFeedback = "";
  filters = { search: "", status: "", assignee: "", priority: "" };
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
  filters = { search: "", status: "", assignee: "", priority: "" };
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
      if (m.kind === "detail") taskDetail(m.id);
      else closeModal();
    }
    return;
  }
  if (a === "premises-mode" && !user()) {
    premisesMode = id === "outside" ? "outside" : "inside";
    setTabValue(LOCATION_KEY, premisesMode);
    loginFeedback = "";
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
  if (a === "logout" || a === "switch-account") {
    logoutSession(a === "switch-account" ? "switch" : "manual");
    return;
  }
  if (a === "employee-manager-tab" && isManager()) {
    employeeManagerTab = id === "history" ? "history" : "tasks";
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
    openTaskBreakdown(b.dataset.status, b.dataset.employee);
    return;
  }
  if (a === "clear-filters" && isManager()) {
    filters = { search: "", status: "", assignee: "", priority: "" };
    render();
    return;
  }
  if (a === "new-task") {
    taskForm();
    return;
  }
  if (a === "assign-tasks") {
    employeeAssignmentPicker(id);
    return;
  }
  if (a === "assign-people") {
    taskAssignmentPicker(id);
    return;
  }
  if (a === "detail") {
    taskDetail(id);
    return;
  }
  if (a === "edit-task") {
    taskForm(id);
    return;
  }
  if (a === "add-employee") {
    employeeForm();
    return;
  }
  if (a === "employee" && isManager()) {
    employeeId = id;
    employeeManagerTab = "tasks";
    navigate("employee");
    return;
  }
  if (a === "view") {
    view = id === "board" ? "board" : "list";
    render();
    return;
  }
  if (a === "employee-tab") {
    employeeTab = ["mine", "available", "done"].includes(id) ? id : "mine";
    render();
    return;
  }
  if (a === "claim") {
    changeStatus(id, "progress", true);
    return;
  }
  if (a === "start" || a === "finish" || a === "status") {
    changeStatus(
      id,
      a === "start" ? "progress" : a === "finish" ? "done" : b.dataset.status,
      false,
      b.dataset.employee,
    );
    return;
  }
  if (a === "confirm-delete") {
    confirmDelete(id);
    return;
  }
  if (a === "delete" && isManager()) {
    state.tasks = state.tasks.filter((x) => x.id !== id);
    state.activity = state.activity.filter((x) => x.taskId !== id);
    save();
    closeModal();
    render();
    toast(t("taskDeleted"));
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
  if (form.id === "employee-assignments-form" && isManager()) {
    const targetId = form.dataset.id;
    for (const id of new Set(f.getAll("taskIds")))
      assignTaskToEmployee(String(id), targetId);
    save();
    closeModal();
    render();
    toast(t("assignmentsSaved"));
    return;
  }
  if (form.id === "task-assignees-form" && isManager()) {
    const x = getTask(form.dataset.id);
    if (!x) return;
    const ids = [...new Set(f.getAll("employeeIds").map(String))].filter((id) =>
      employees().some((p) => p.id === id),
    );
    const previous = x.assignments.map((a) => a.employeeId);
    x.assignments = x.assignments.filter((a) => ids.includes(a.employeeId));
    for (const id of previous.filter((id) => !ids.includes(id)))
      addActivity("activityUnassigned", x.id, { targetId: id });
    for (const id of ids) assignTaskToEmployee(x.id, id);
    refreshTaskStatus(x);
    save();
    render();
    taskDetail(x.id);
    toast(t("assignmentsSaved"));
    return;
  }
  if (form.id === "task-form" && isManager()) {
    const old = getTask(form.dataset.id);
    const data = {
      title: str("title"),
      description: str("description"),
      pickup: str("pickup"),
      destination: str("destination"),
      cargo: str("cargo"),
      priority: str("priority"),
      dueDate: str("dueDate"),
      dueTime: str("dueTime"),
    };
    if (!data.title || !data.pickup || !data.destination) {
      toast(t("requiredFields"));
      return;
    }
    if (!["high", "normal", "low"].includes(data.priority)) return;
    if (old) {
      for (const k of [
        "title",
        "description",
        "pickup",
        "destination",
        "cargo",
      ]) {
        const before = localText(old[k]);
        if (data[k] !== before) old[k] = data[k];
      }
      for (const k of ["priority", "dueDate", "dueTime"]) old[k] = data[k];
      addActivity("activityUpdated", old.id);
    } else {
      const num =
        state.tasks.reduce(
          (n, x) => Math.max(n, Number(x.ref?.replace("VT-", "")) || 2400),
          2400,
        ) + 1;
      const x = {
        ...data,
        id: uid(),
        ref: "VT-" + num,
        status: "open",
        assignments: [],
        createdAt: new Date().toISOString(),
        notes: [],
      };
      state.tasks.unshift(x);
      addActivity("activityCreated", x.id);
    }
    save();
    closeModal();
    render();
    toast(t("taskSaved"));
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
      job: ["driver", "warehouse", "employee"].includes(str("job"))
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
    const x = getTask(form.dataset.id);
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
    taskDetail(x.id);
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
  if (event.target.id === "task-search") {
    const value = event.target.value,
      pos = event.target.selectionStart;
    filters.search = value;
    render();
    const el = document.getElementById("task-search");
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
