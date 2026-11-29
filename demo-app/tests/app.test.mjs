import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../app.js", import.meta.url), "utf8");
function boot(shared = new Map(), session = new Map()) {
  const elements = new Map();
  const element = (id) => {
    if (!elements.has(id))
      elements.set(id, {
        innerHTML: "",
        textContent: "",
        open: false,
        classList: { add() {}, remove() {} },
        addEventListener() {},
        showModal() {
          this.open = true;
        },
        close() {
          this.open = false;
        },
      });
    return elements.get(id);
  };
  const adapter = (map) => ({
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
  });
  class DemoForm {
    constructor(id, fields = {}, dataset = {}) {
      this.id = id;
      this.fields = fields;
      this.dataset = dataset;
    }
    reportValidity() {
      return true;
    }
  }
  class DemoFormData {
    constructor(form) {
      this.fields = form.fields;
    }
    get(key) {
      return this.fields[key] ?? null;
    }
    getAll(key) {
      const value = this.fields[key];
      return value === undefined ? [] : Array.isArray(value) ? value : [value];
    }
  }
  const context = vm.createContext({
    HTMLFormElement: DemoForm,
    FormData: DemoFormData,
    localStorage: adapter(shared),
    sessionStorage: adapter(session),
    document: {
      documentElement: {},
      getElementById: element,
      addEventListener() {},
    },
    window: { addEventListener() {}, scrollTo() {} },
    setTimeout() {},
    clearTimeout() {},
    console,
    Intl,
    Date,
  });
  vm.runInContext(source, context);
  return {
    run: (js) => vm.runInContext(js, context),
    element,
    shared,
    session,
  };
}

test("the station demo contains exactly the five requested shipping regions and station accounts", () => {
  const app = boot();
  assert.equal(app.run("validState(state)"), true);
  assert.deepEqual(
    JSON.parse(app.run("JSON.stringify(state.regions.map(r=>r.name))")),
    ["Göteborg", "Falköping", "Jönköping", "Höglandet", "Värnamo"],
  );
  assert.equal(app.run('state.people.filter(p=>p.role==="manager").length'), 1);
  assert.equal(app.run("employees().length"), 10);
  assert.equal(
    app.run(
      'employees().every(p=>p.job==="stationOperator"&&p.email.endsWith("@station.demo"))',
    ),
    true,
  );
  assert.equal(app.run('Object.hasOwn(state,"tasks")'), false);
});

test("manager region assignment preserves five common regions and prevents duplicates", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); assignRegionToEmployee("region-varnamo","emp-1"); assignRegionToEmployee("region-varnamo","emp-1"); assignRegionToEmployee("region-varnamo","emp-2")',
  );
  assert.equal(app.run("state.regions.length"), 5);
  assert.equal(app.run('getRegion("region-varnamo").assignments.length'), 2);
  app.run('loginAs("emp-1")');
  assert.equal(
    app.run('assignRegionToEmployee("region-varnamo","emp-3")'),
    false,
  );
  assert.equal(app.run('canSee(getRegion("region-hoglandet"))'), false);
});

test("an employee starts scanning then finishes with recorded timestamps", () => {
  const app = boot();
  app.run('loginAs("emp-2")');
  assert.equal(app.run('changeStatus("region-jonkoping","done")'), false);
  assert.equal(app.run('changeStatus("region-jonkoping","progress")'), true);
  const started = app.run(
    'assignmentFor(getRegion("region-jonkoping")).startedAt',
  );
  assert.ok(Number.isFinite(Date.parse(started)));
  assert.equal(
    app.run('assignmentFor(getRegion("region-jonkoping")).completedAt'),
    null,
  );
  assert.equal(app.run('changeStatus("region-jonkoping","done")'), true);
  assert.ok(
    Date.parse(
      app.run('assignmentFor(getRegion("region-jonkoping")).completedAt'),
    ) >= Date.parse(started),
  );
  assert.equal(app.run('getRegion("region-jonkoping").status'), "done");
  assert.equal(app.run('changeStatus("region-jonkoping","progress")'), false);
  assert.equal(app.run("state.employeeEvents.filter(x=>!x.sample).length"), 2);
});

test("employees cannot start another employee’s region or an unassigned region", () => {
  const app = boot();
  app.run('loginAs("emp-1")');
  assert.equal(app.run('changeStatus("region-hoglandet","progress")'), false);
  assert.equal(app.run('changeStatus("region-varnamo","progress")'), false);
  assert.equal(
    app.run('changeStatus("region-jonkoping","progress","emp-2")'),
    false,
  );
  assert.equal(app.run('getRegion("region-varnamo").assignments.length'), 0);
});

test("a shared region completes only when every assigned employee finishes their own scanning", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); assignRegionToEmployee("region-hoglandet","emp-1")',
  );
  app.run(
    'loginAs("emp-1"); changeStatus("region-hoglandet","progress"); changeStatus("region-hoglandet","done")',
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-hoglandet"),"emp-1").status'),
    "done",
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-hoglandet"),"emp-3").status'),
    "open",
  );
  assert.equal(app.run('getRegion("region-hoglandet").status'), "progress");
  app.run(
    'loginAs("emp-3"); changeStatus("region-hoglandet","progress"); changeStatus("region-hoglandet","done")',
  );
  assert.equal(app.run('getRegion("region-hoglandet").status'), "done");
});

test("editing one employee’s region assignments preserves other people’s status and timestamps", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); assignRegionToEmployee("region-goteborg","emp-2")',
  );
  const stamp = app.run(
    'assignmentFor(getRegion("region-goteborg"),"emp-1").startedAt',
  );
  app.run('setEmployeeRegions("emp-2",["region-goteborg","region-varnamo"])');
  assert.equal(
    app.run('assignmentFor(getRegion("region-goteborg"),"emp-1").startedAt'),
    stamp,
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-goteborg"),"emp-1").status'),
    "progress",
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-jonkoping"),"emp-2")'),
    undefined,
  );
  assert.equal(app.run('getRegion("region-jonkoping").status'), "open");
  assert.equal(
    app.run('assignmentFor(getRegion("region-varnamo"),"emp-2").status'),
    "open",
  );
});

test("a manager can reopen a finished scanning assignment without changing another employee’s completion", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); assignRegionToEmployee("region-falkoping","emp-1"); changeStatus("region-falkoping","progress","emp-1"); changeStatus("region-falkoping","done","emp-1"); changeStatus("region-falkoping","open","emp-1")',
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-falkoping"),"emp-1").startedAt'),
    null,
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-falkoping"),"emp-1").completedAt'),
    null,
  );
  assert.equal(
    app.run('assignmentFor(getRegion("region-falkoping"),"emp-2").status'),
    "done",
  );
});

test("all primary screens are region-specific in both languages", () => {
  const app = boot();
  for (const language of ["en", "sv"]) {
    app.run(`lang=${JSON.stringify(language)}; loginAs("manager")`);
    for (const page of ["overview", "regions", "team", "history", "settings"]) {
      app.run(`navigate(${JSON.stringify(page)})`);
      assert.doesNotMatch(
        app.element("app").innerHTML,
        /Bonway|Vättern|vättern|vattern|Torsvik|Huskvarna|Nässjö|Vaggeryd|\bTasks\b|\bTask\b|Uppgifter|Uppgift|Create region|Skapa region/i,
      );
    }
    app.run(
      'employeeId="emp-1";employeeManagerTab="regions";navigate("employee")',
    );
    assert.match(app.element("app").innerHTML, /assign-regions/);
    assert.doesNotMatch(
      app.element("app").innerHTML,
      /new-region|edit-region|delete-region/,
    );
    app.run('logoutSession();loginAs("emp-3")');
    assert.match(app.element("app").innerHTML, /Höglandet/);
    assert.doesNotMatch(
      app.element("app").innerHTML,
      /region-varnamo|data-action="claim"/,
    );
  }
});

test("assign-regions modal uses the five existing regions without a create or barcode flow", () => {
  const app = boot();
  app.run('loginAs("manager");employeeAssignmentPicker("emp-1")');
  assert.match(app.element("modal").innerHTML, /Göteborg/);
  assert.match(app.element("modal").innerHTML, /Värnamo/);
  assert.doesNotMatch(
    app.element("modal").innerHTML,
    /barcode|new-region|region-form/,
  );
});

test("employee assignment form can update the selected regions", async () => {
  const app = boot();
  app.run('loginAs("manager")');
  await app.run(
    'submit({target:new HTMLFormElement("employee-assignments-form",{regionIds:["region-varnamo","region-hoglandet"]},{id:"emp-1"}),preventDefault(){}})',
  );
  assert.equal(app.run('regionsFor("emp-1").length'), 2);
  assert.equal(
    app.run(
      'regionsFor("emp-1").every(r=>["region-varnamo","region-hoglandet"].includes(r.id))',
    ),
    true,
  );
});

test("region charts count catalogue regions once and drill through to personal scanning status", () => {
  const app = boot();
  assert.equal(
    app.run("Object.values(regionCounts(state.regions)).reduce((a,b)=>a+b,0)"),
    5,
  );
  app.run(
    'loginAs("manager");assignRegionToEmployee("region-falkoping","emp-1");openRegionBreakdown("done","emp-2")',
  );
  assert.equal(app.run("filteredRegions().length"), 1);
  assert.equal(app.run("filteredRegions()[0].id"), "region-falkoping");
  assert.equal(app.run('getRegion("region-falkoping").status'), "progress");
  app.run('openRegionBreakdown("done")');
  assert.equal(app.run("filteredRegions().length"), 0);
  app.run('openRegionBreakdown("","unassigned")');
  assert.equal(app.run("filteredRegions()[0].id"), "region-varnamo");
});

test("region name and area code search find the intended shipping area", () => {
  const app = boot();
  app.run('filters.search="FKP"');
  assert.equal(app.run("filteredRegions()[0].name"), "Falköping");
  app.run('filters.search="Höglandet"');
  assert.equal(app.run("filteredRegions().length"), 1);
});

test("outside premises blocks both quick access and email sign-in while manager access remains available", async () => {
  const app = boot(),
    count = app.run("state.attendance.length");
  assert.equal(app.run('premisesMode="outside";loginAs("emp-1")'), false);
  await app.run(
    'submit({target:new HTMLFormElement("login-form",{email:"erik@station.demo",password:"Demo2026!"}),preventDefault(){}})',
  );
  assert.equal(app.run("user()"), undefined);
  assert.equal(app.run("state.attendance.length"), count);
  assert.equal(app.run("state.accessAttempts.filter(x=>!x.sample).length"), 2);
  assert.equal(app.run('loginAs("manager")'), true);
});

test("inside sign-in records one session that survives reload and closes on explicit sign-out", async () => {
  const app = boot();
  await app.run(
    'submit({target:new HTMLFormElement("login-form",{email:"erik@station.demo",password:"Demo2026!"}),preventDefault(){}})',
  );
  const id = app.run("currentAttendance().id"),
    at = app.run("currentAttendance().loginAt");
  const reload = boot(app.shared, app.session);
  assert.equal(reload.run("currentAttendance().id"), id);
  assert.equal(reload.run("currentAttendance().loginAt"), at);
  assert.equal(reload.run("state.attendance.filter(x=>!x.sample).length"), 1);
  reload.run("logoutSession()");
  assert.equal(reload.run("user()"), undefined);
  assert.equal(
    reload.run("state.attendance.find(x=>!x.sample).endReason"),
    "manual",
  );
  assert.ok(
    Date.parse(reload.run("state.attendance.find(x=>!x.sample).logoutAt")) >=
      Date.parse(at),
  );
});

test("account switching records departure and separate tabs preserve separate employee sessions", () => {
  const first = boot();
  first.run('loginAs("emp-1")');
  const second = boot(first.shared);
  second.run('loginAs("emp-2")');
  const updated = boot(first.shared, first.session);
  updated.run('logoutSession("switch")');
  assert.equal(
    updated.run(
      'state.attendance.find(x=>!x.sample&&x.employeeId==="emp-1").endReason',
    ),
    "switch",
  );
  assert.equal(
    updated.run(
      'state.attendance.find(x=>!x.sample&&x.employeeId==="emp-2").logoutAt',
    ),
    null,
  );
});

test("sample history contains station shifts and only the five named shipping regions", () => {
  const app = boot();
  assert.equal(app.run("state.attendance.length"), 21);
  assert.equal(app.run("state.employeeEvents.length"), 84);
  assert.equal(
    app.run(
      "state.employeeEvents.every(x=>x.sample&&state.regions.some(r=>r.id===x.regionId&&r.name===x.regionTitle))",
    ),
    true,
  );
  assert.equal(
    app.run(
      "state.employeeEvents.every(x=>state.attendance.some(a=>a.id===x.sessionId&&x.at>=a.loginAt&&x.at<=a.logoutAt))",
    ),
    true,
  );
  app.run('loginAs("manager");historyFilters.range="all"');
  assert.equal(app.run('historyData("emp-1").sessions.length'), 7);
  app.run("sessionDetail(state.attendance[0].id)");
  assert.match(
    app.element("modal").innerHTML,
    /Region activity during this session/,
  );
  assert.doesNotMatch(
    app.element("modal").innerHTML,
    /pallet|Huskvarna|Nässjö|Vaggeryd|Task/,
  );
});

test("live scanning events and handover notes appear in the employee session history", async () => {
  const app = boot();
  app.run(
    'loginAs("emp-3");changeStatus("region-hoglandet","progress");changeStatus("region-hoglandet","done")',
  );
  await app.run(
    'submit({target:new HTMLFormElement("note-form",{note:"Höglandet finished at the shipping station."},{id:"region-hoglandet"}),preventDefault(){}})',
  );
  assert.equal(app.run("state.employeeEvents.filter(x=>!x.sample).length"), 3);
  assert.equal(
    app.run("state.employeeEvents[0].sessionId===currentAttendance().id"),
    true,
  );
  assert.equal(app.run("state.employeeEvents[0].regionTitle"), "Höglandet");
  app.run(
    'const signedSession=currentAttendance().id;logoutSession();loginAs("manager");sessionDetail(signedSession)',
  );
  assert.match(app.element("modal").innerHTML, /Höglandet/);
  assert.match(app.element("modal").innerHTML, /started scanning/);
  assert.match(app.element("modal").innerHTML, /finished scanning/);
});

test("history remains manager-only and employee profile history is scoped to that person", () => {
  const app = boot();
  app.run('loginAs("emp-1");navigate("history")');
  assert.equal(app.run("page"), "overview");
  app.run(
    'loginAs("manager");employeeId="emp-2";employeeManagerTab="history";historyFilters.range="all";navigate("employee")',
  );
  assert.equal(
    app.run(
      'historyData(employeeId).sessions.every(x=>x.employeeId==="emp-2")',
    ),
    true,
  );
  assert.match(app.element("app").innerHTML, /Assign regions/);
});

test("both languages cover the new workflow without unresolved interface keys", () => {
  const app = boot();
  for (const key of [...source.matchAll(/\bt\(['"]([^'"]+)['"]\)/g)].map(
    (m) => m[1],
  ))
    assert.equal(
      app.run(`Object.hasOwn(dictionary,${JSON.stringify(key)})`),
      true,
      key,
    );
  assert.equal(
    app.run(
      'Object.values(dictionary).every(v=>v.length===2&&v.every(x=>typeof x==="string"&&x.length))',
    ),
    true,
  );
});

test("new station data is separate from the previous logistics concept and corrupted data recovers", () => {
  const old = new Map([
    ["vattern-logistics-demo-v1", '{"version":3,"tasks":["old"]}'],
  ]);
  const app = boot(old);
  assert.equal(app.run("state.concept"), "regional-station");
  assert.equal(app.run("state.regions.length"), 5);
  assert.equal(app.run('state.regions.some(x=>x.title==="old")'), false);
  const broken = boot(new Map([["station-shipping-demo-v1", "{broken"]]));
  assert.equal(broken.run("validState(state)"), true);
});

test("user-entered station notes are escaped when rendered", async () => {
  const app = boot();
  app.run('loginAs("emp-1")');
  await app.run(
    'submit({target:new HTMLFormElement("note-form",{note:"<img src=x onerror=alert(1)>"},{id:"region-goteborg"}),preventDefault(){}})',
  );
  assert.match(app.element("modal").innerHTML, /&lt;img src=x/);
  assert.doesNotMatch(app.element("modal").innerHTML, /<img src=x/);
});

test("managers can add a station operator and assign an existing shipping region", async () => {
  const app = boot();
  app.run('loginAs("manager")');
  await app.run(
    'submit({target:new HTMLFormElement("employee-form",{name:"Demo Operator",email:"operator@station.demo",password:"Demo2026!",job:"stationOperator"}),preventDefault(){}})',
  );
  assert.equal(app.run("employees().length"), 11);
  assert.equal(
    app.run('state.people.find(p=>p.email==="operator@station.demo").job'),
    "stationOperator",
  );
  app.run(
    'closeModal();const added=state.people.find(p=>p.email==="operator@station.demo");assignRegionToEmployee("region-varnamo",added.id);loginAs(added.id)',
  );
  assert.equal(app.run("regionsFor(session).length"), 1);
  assert.match(app.element("app").innerHTML, /Värnamo/);
  assert.match(app.element("app").innerHTML, /Start scanning/);
  assert.equal(app.run("state.regions.length"), 5);
});

test("existing browser records migrate to neutral branding without losing attendance or assignments", () => {
  const app = boot();
  app.run(
    'loginAs("emp-1");getRegion("region-goteborg").notes.push({id:"keep-note",text:"Keep this handover.",userId:"emp-1",at:new Date().toISOString()});save()',
  );
  const recordId = app.run("currentAttendance().id");
  const prior = JSON.parse(app.run("JSON.stringify(state)"));
  prior.concept = "bonway-station";
  prior.people.forEach(
    (p) => (p.email = p.email.replace("@station.demo", "@bonway.demo")),
  );
  prior.regions.forEach((r) => (r.ref = r.ref.replace(/^REG-/, "BW-")));
  const oldData = new Map([
    ["bonway-station-demo-v1", JSON.stringify(prior)],
    ["bonway-language", "sv"],
  ]);
  const oldSession = new Map([
    ["bonway-session", "emp-1"],
    ["bonway-attendance-session", recordId],
    ["bonway-demo-location", "inside"],
  ]);
  const migrated = boot(oldData, oldSession);
  assert.equal(migrated.run("state.concept"), "regional-station");
  assert.equal(migrated.run("lang"), "sv");
  assert.equal(migrated.run("user().email"), "erik@station.demo");
  assert.equal(migrated.run("currentAttendance().id"), recordId);
  assert.equal(
    migrated.run('getRegion("region-goteborg").notes[0].text'),
    "Keep this handover.",
  );
  assert.equal(migrated.run("state.attendance.length"), 22);
  assert.equal(migrated.run('getRegion("region-goteborg").ref'), "REG-GBG");
  assert.doesNotMatch(migrated.element("app").innerHTML, /bonway/i);
  migrated.run("logoutSession()");
  assert.equal(oldSession.has("bonway-session"), false);
  assert.equal(oldSession.has("bonway-attendance-session"), false);
  assert.equal(boot(oldData, oldSession).run("user()"), undefined);
});

test("weekly planner mirrors four numbered routes and two staff rows across weekdays", () => {
  const app = boot();
  app.run('loginAs("manager"); navigate("planner")');
  assert.equal(app.run('state.planning.cells.length'), 40);
  assert.equal(app.run('validPlanning(state)'), true);
  for (const name of ["Falköping 1", "Falköping 2", "Jönköping 1", "Göteborg 1"]) assert.match(app.element('app').innerHTML, new RegExp(name));
  for (const language of ['sv', 'en']) {
    app.run(`lang="${language}"; render()`);
    assert.match(app.element('app').innerHTML, /plan-week/);
    assert.match(app.element('app').innerHTML, /plan-apply/);
  }
  app.run('planWeek=shiftDate(planWeek,7); planDay=planWeek; render()');
  assert.match(app.element('app').innerHTML, /no assignments yet/);
});

test("planning permits extra staff, empty rows and notes while preventing double booking", () => {
  const app = boot();
  app.run('loginAs("manager"); planWeek=shiftDate(planWeek,7)');
  assert.equal(app.run('setPlanCell(planWeek,"region-falkoping",0,["emp-1","emp-2"],"<b>Cover</b>")'), true);
  assert.equal(app.run('setPlanCell(planWeek,"region-goteborg",1,["emp-1"])'), false);
  assert.equal(app.run('setPlanCell(planWeek,"region-falkoping",1,["emp-2"])'), false);
  assert.equal(app.run('setPlanCell(planWeek,"region-goteborg",1,["unknown"])'), false);
  app.run('navigate("planner")');
  assert.match(app.element('app').innerHTML, /&lt;b&gt;Cover&lt;\/b&gt;/);
  assert.equal(app.run('setPlanCell(planWeek,"region-falkoping",0,[])'), true);
  assert.equal(app.run('setPlanCell(planWeek,"region-goteborg",1,["emp-1"])'), true);
  assert.equal(app.run('validState(state)'), true);
  app.run('loginAs("emp-1")');
  assert.equal(app.run('setPlanCell(planWeek,"region-falkoping",0,["emp-1"])'), false);
  assert.equal(app.run('applyPlanDay(planWeek)'), false);
  app.run('navigate("planner")');
  assert.match(app.element('app').innerHTML, /Göteborg 1/);
  assert.doesNotMatch(app.element('app').innerHTML, /data-action="plan-edit"/);
  assert.doesNotMatch(app.element('app').innerHTML, /Lina Karlsson/);
});

test("applying days keeps numbered routes distinct and preserves progress on returning to a date", () => {
  const app = boot();
  app.run('loginAs("manager"); applyPlanDay(planWeek)');
  assert.equal(app.run('state.regions.length'), 6);
  assert.equal(app.run('getRegion("region-falkoping").name'), 'Falköping 1');
  assert.equal(app.run('getRegion("region-falkoping-2").name'), 'Falköping 2');
  assert.equal(app.run('getRegion("region-hoglandet").assignments[0].employeeId'), 'emp-3');
  app.run('loginAs("emp-1"); changeStatus("region-falkoping","progress"); changeStatus("region-falkoping","done")');
  const completed = app.run('assignmentFor(getRegion("region-falkoping"),"emp-1").completedAt');
  app.run('loginAs("manager"); applyPlanDay(shiftDate(planWeek,1)); applyPlanDay(planWeek)');
  assert.equal(app.run('assignmentFor(getRegion("region-falkoping"),"emp-1").status'), 'done');
  assert.equal(app.run('assignmentFor(getRegion("region-falkoping"),"emp-1").completedAt'), completed);
  app.run('applyPlanDay(planWeek); save()');
  const reloaded = boot(app.shared, app.session);
  assert.equal(reloaded.run('validState(state)'), true);
  assert.equal(reloaded.run('assignmentFor(getRegion("region-falkoping"),"emp-1").completedAt'), completed);
});

test("existing region records gain weekly planning without losing progress or attendance", () => {
  const app = boot();
  const before = app.run('JSON.stringify({regions:state.regions,attendance:state.attendance})');
  app.run('delete state.planning; state.people=state.people.filter(p=>!p.id.startsWith("plan-emp-")); save()');
  const reloaded = boot(app.shared, app.session);
  assert.equal(reloaded.run('validState(state)'), true);
  assert.equal(reloaded.run('JSON.stringify({regions:state.regions,attendance:state.attendance})'), before);
  assert.equal(reloaded.run('employees().length'), 10);
  const bad = reloaded.run('JSON.stringify(state)');
  reloaded.run('state.planning.cells[1].employeeIds=state.planning.cells[0].employeeIds');
  assert.equal(reloaded.run('validState(state)'), false);
  reloaded.run(`state=JSON.parse(${JSON.stringify(bad)}); state.planning.cells[0].date="2026-02-30"`);
  assert.equal(reloaded.run('validState(state)'), false);
});
