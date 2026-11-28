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

test("a fresh demo has one manager, three employees and mixed logistics work", () => {
  const app = boot();
  assert.equal(app.run('state.people.filter(p=>p.role==="manager").length'), 1);
  assert.equal(app.run("employees().length"), 3);
  assert.equal(app.run("state.tasks.length"), 12);
  assert.equal(app.run("availableTasks().length"), 3);
  assert.equal(app.run("validState(state)"), true);
  assert.match(app.element("app").innerHTML, /sofia@vattern.demo/);
});

test("employee pickup assigns only unassigned open work and persists the result", () => {
  const app = boot();
  app.run('loginAs("emp-1"); changeStatus("task-6", "progress", true)');
  assert.equal(app.run('getTask("task-6").assignments[0].employeeId'), "emp-1");
  assert.equal(app.run('getTask("task-6").status'), "progress");
  assert.equal(app.run("state.activity[0].kind"), "activityClaimed");
  const reload = boot(app.shared, app.session);
  assert.equal(reload.run("user().id"), "emp-1");
  assert.equal(reload.run('getTask("task-6").status'), "progress");
  reload.run('changeStatus("task-6", "done")');
  assert.equal(reload.run('getTask("task-6").status'), "done");
});

test("employees cannot claim another assignment or update another employee’s task", () => {
  const app = boot();
  app.run(
    'loginAs("emp-1"); changeStatus("task-8", "done"); changeStatus("task-3", "progress", true)',
  );
  assert.equal(app.run('getTask("task-8").status'), "progress");
  assert.equal(app.run('getTask("task-3").assignments[0].employeeId'), "emp-3");
  assert.equal(app.run('getTask("task-3").status'), "open");
  assert.equal(app.run('canSee(getTask("task-8"))'), false);
  assert.equal(app.run('canSee(getTask("task-6"))'), true);
});

test("a manager can reopen and update assigned work", () => {
  const app = boot();
  app.run('loginAs("manager"); changeStatus("task-9", "open", false, "emp-1")');
  assert.equal(app.run('getTask("task-9").status'), "open");
  assert.equal(app.run("state.activity[0].kind"), "activityOpen");
});

test("separate tabs keep separate logins while sharing demo records", () => {
  const data = new Map();
  const manager = boot(data),
    employee = boot(data);
  manager.run('loginAs("manager")');
  employee.run('loginAs("emp-2")');
  assert.equal(boot(data, manager.session).run("user().id"), "manager");
  assert.equal(boot(data, employee.session).run("user().id"), "emp-2");
});

test("both languages cover the UI and seeded task content", () => {
  const app = boot();
  assert.equal(
    app.run(
      'Object.values(dictionary).every(v=>v.length===2&&v.every(x=>typeof x==="string"&&x.length))',
    ),
    true,
  );
  assert.equal(
    app.run(
      "state.tasks.every(x=>x.title.en&&x.title.sv&&x.description.en&&x.description.sv)",
    ),
    true,
  );
  const keys = [...source.matchAll(/\bt\('([^']+)'\)/g)].map((m) => m[1]);
  for (const key of keys)
    assert.equal(
      app.run(`Object.hasOwn(dictionary, ${JSON.stringify(key)})`),
      true,
      key,
    );
  app.run('lang="sv"; loginAs("manager")');
  assert.match(app.element("app").innerHTML, /Översikt/);
  assert.match(app.element("app").innerHTML, /Leverera pallar till Huskvarna/);
});

test("search and combined filters return the relevant logistics work", () => {
  const app = boot();
  app.run(
    'filters={search:"Huskvarna",status:"progress",assignee:"emp-1",priority:"high"}',
  );
  assert.equal(app.run("filteredTasks().length"), 1);
  assert.equal(app.run("filteredTasks()[0].id"), "task-1");
  app.run('filters.search="no-such-delivery"');
  assert.equal(app.run("filteredTasks().length"), 0);
});

test("user-entered task text is escaped when rendered", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); getTask("task-1").title="<img src=x onerror=alert(1)>"; render()',
  );
  assert.match(
    app.element("app").innerHTML,
    /&lt;img src=x onerror=alert\(1\)&gt;/,
  );
  assert.doesNotMatch(app.element("app").innerHTML, /<img src=x/);
});

test("invalid stored JSON recovers to a usable demo", () => {
  const app = boot(new Map([["vattern-logistics-demo-v1", "{broken"]]));
  assert.equal(app.run("validState(state)"), true);
  assert.equal(app.run("state.tasks.length"), 12);
  assert.match(app.element("toast").textContent, /fresh demo/);
});

test("a shared task keeps independent employee statuses and completes only when all finish", () => {
  const app = boot();
  app.run('loginAs("manager"); assignTaskToEmployee("task-4","emp-3")');
  assert.equal(app.run('getTask("task-4").assignments.length'), 2);
  app.run('loginAs("emp-1"); changeStatus("task-4","done")');
  assert.equal(
    app.run('assignmentFor(getTask("task-4"),"emp-1").status'),
    "done",
  );
  assert.equal(
    app.run('assignmentFor(getTask("task-4"),"emp-3").status'),
    "open",
  );
  assert.equal(app.run('getTask("task-4").status'), "progress");
  assert.equal(
    app.run('tasksFor("emp-1").find(x=>x.id==="task-4").status'),
    "done",
  );
  assert.equal(
    app.run('tasksFor("emp-3").find(x=>x.id==="task-4").status'),
    "open",
  );
  app.run('loginAs("emp-3"); changeStatus("task-4","done")');
  assert.equal(app.run('getTask("task-4").status'), "done");
});

test("assigning an existing task preserves the task count and prevents duplicate assignments", () => {
  const app = boot();
  app.run(
    'loginAs("manager"); assignTaskToEmployee("task-4","emp-2"); assignTaskToEmployee("task-4","emp-2")',
  );
  assert.equal(app.run("state.tasks.length"), 12);
  assert.equal(app.run('getTask("task-4").assignments.length'), 2);
  app.run('loginAs("emp-1")');
  assert.equal(app.run('assignTaskToEmployee("task-4","emp-3")'), false);
});

test("the manager employee view assigns existing tasks instead of creating tasks", () => {
  const app = boot();
  app.run('loginAs("manager"); employeeId="emp-1"; page="employee"; render()');
  assert.match(app.element("app").innerHTML, /data-action="assign-tasks"/);
  assert.doesNotMatch(app.element("app").innerHTML, /data-action="new-task"/);
  app.run('employeeAssignmentPicker("emp-1")');
  assert.match(app.element("modal").innerHTML, /employee-assignments-form/);
  assert.match(app.element("modal").innerHTML, /Deliver pallets to Huskvarna/);
  assert.match(app.element("modal").innerHTML, /Already assigned/);
});

test("old single-assignee browser records migrate without losing task progress or notes", () => {
  const app = boot();
  app.run(
    `const legacy=seed();legacy.version=1;for(const x of legacy.tasks){x.assignee=x.assignments[0]?.employeeId??'';delete x.assignments;}localStorage.setItem(KEY,JSON.stringify(legacy));`,
  );
  const migrated = boot(app.shared);
  assert.equal(migrated.run("state.version"), 3);
  assert.equal(
    migrated.run('assignmentFor(getTask("task-1"),"emp-1").status'),
    "progress",
  );
  assert.equal(migrated.run('getTask("task-9").notes.length'), 1);
  assert.equal(migrated.run("state.tasks.length"), 12);
  assert.equal(migrated.run("validState(state)"), true);
});

test("dashboard counts shared tasks once and employee charts count their own assignments", () => {
  const app = boot();
  assert.equal(
    app.run("Object.values(taskCounts(state.tasks)).reduce((a,b)=>a+b,0)"),
    12,
  );
  assert.equal(
    app.run("state.tasks.reduce((n,x)=>n+x.assignments.length,0)"),
    11,
  );
  assert.equal(app.run('taskCounts(tasksFor("emp-1")).done'), 2);
  app.run('loginAs("manager")');
  assert.match(app.element("app").innerHTML, /Task pulse/);
  assert.match(app.element("app").innerHTML, /Progress by employee/);
  assert.match(app.element("app").innerHTML, /class="donut-segment"/);
});

test("employee chart click-through uses personal progress rather than overall task status", () => {
  const app = boot();
  app.run('loginAs("manager"); openTaskBreakdown("done","emp-1")');
  assert.equal(app.run("page"), "tasks");
  assert.equal(app.run("view"), "list");
  assert.equal(app.run("filters.status"), "done");
  assert.equal(app.run("filteredTasks().length"), 2);
  assert.equal(
    app.run('filteredTasks().some(x=>x.id==="task-2"&&x.status==="done")'),
    true,
  );
  assert.equal(app.run('getTask("task-2").status'), "progress");
  assert.match(app.element("app").innerHTML, /this employee’s own progress/);
  app.run('openTaskBreakdown("done")');
  assert.equal(app.run('filteredTasks().some(x=>x.id==="task-2")'), false);
});

test("dashboard drill-down supports waiting, unassigned and overdue work", () => {
  const app = boot();
  app.run('loginAs("manager"); openTaskBreakdown("open")');
  assert.equal(app.run('filteredTasks().every(x=>x.status==="open")'), true);
  app.run('openTaskBreakdown("","unassigned")');
  assert.equal(app.run("filteredTasks().length"), 3);
  app.run('openTaskBreakdown("overdue")');
  assert.equal(
    app.run('filteredTasks().every(x=>overdue(x)&&x.status!=="done")'),
    true,
  );
  assert.equal(app.run('filteredTasks().some(x=>x.id==="task-3")'), true);
});

test("charts render empty and single-status data without invalid percentages", () => {
  const app = boot();
  app.run('loginAs("manager"); state.tasks=[]; render()');
  assert.doesNotMatch(app.element("app").innerHTML, /NaN|Infinity/);
  assert.match(app.element("app").innerHTML, /Total tasks/);
  app.run(
    'state=seed(); for(const x of state.tasks){x.assignments=[{employeeId:"emp-1",status:"done"}];refreshTaskStatus(x);}render()',
  );
  assert.equal(app.run("taskCounts(state.tasks).done"), 12);
  assert.doesNotMatch(app.element("app").innerHTML, /NaN|Infinity/);
  assert.match(app.element("app").innerHTML, /stroke-dasharray="100 100"/);
});

test("outside premises blocks employee quick access and records the attempt without a session", () => {
  const app = boot();
  const count = app.run("state.attendance.length");
  assert.equal(app.run('premisesMode="outside"; loginAs("emp-1")'), false);
  assert.equal(app.run("user()"), undefined);
  assert.equal(app.run("state.attendance.length"), count);
  assert.equal(app.run("state.accessAttempts.filter(x=>!x.sample).length"), 1);
  assert.equal(app.run("state.accessAttempts[0].employeeId"), "emp-1");
  assert.match(app.element("app").innerHTML, /Sign-in blocked/);
  assert.equal(app.run('loginAs("manager")'), true);
  assert.equal(app.run("user().role"), "manager");
  assert.equal(app.run("state.attendance.length"), count);
});

test("email sign-in uses the same premises rule and records a verified simulation session", async () => {
  const app = boot();
  await app.run(
    'premisesMode="outside"; submit({target:new HTMLFormElement("login-form",{email:"erik@vattern.demo",password:"Demo2026!"}),preventDefault(){}})',
  );
  assert.equal(app.run("user()"), undefined);
  assert.equal(app.run("state.accessAttempts.filter(x=>!x.sample).length"), 1);
  await app.run(
    'premisesMode="inside"; submit({target:new HTMLFormElement("login-form",{email:"erik@vattern.demo",password:"Demo2026!"}),preventDefault(){}})',
  );
  assert.equal(app.run("user().id"), "emp-1");
  assert.equal(app.run("currentAttendance().premises"), "inside");
  assert.equal(app.run("currentAttendance().logoutAt"), null);
  assert.equal(app.run("currentAttendance().sample"), false);
  assert.match(
    app.element("app").innerHTML,
    /Premises check passed at sign-in/,
  );
});

test("reload preserves the original sign-in and explicit sign-out closes that record once", () => {
  const app = boot();
  app.run('loginAs("emp-1")');
  const id = app.run("currentAttendance().id"),
    at = app.run("currentAttendance().loginAt");
  const reload = boot(app.shared, app.session);
  assert.equal(reload.run("currentAttendance().id"), id);
  assert.equal(reload.run("currentAttendance().loginAt"), at);
  assert.equal(reload.run("state.attendance.filter(x=>!x.sample).length"), 1);
  reload.run("logoutSession()");
  assert.equal(reload.run("user()"), undefined);
  assert.equal(
    reload.run("state.attendance.filter(x=>!x.sample&&!x.logoutAt).length"),
    0,
  );
  assert.equal(
    reload.run("state.attendance.find(x=>!x.sample).endReason"),
    "manual",
  );
  assert.ok(
    Date.parse(reload.run("state.attendance.find(x=>!x.sample).logoutAt")) >=
      Date.parse(at),
  );
  const out = reload.run("state.attendance.find(x=>!x.sample).logoutAt");
  reload.run("logoutSession()");
  assert.equal(reload.run("state.attendance.find(x=>!x.sample).logoutAt"), out);
});

test("account switching closes the employee session and leaves another tab’s session independent", () => {
  const shared = new Map(),
    first = boot(shared),
    second = boot(shared);
  first.run('loginAs("emp-1")');
  const secondFresh = boot(shared, second.session);
  secondFresh.run('loginAs("emp-2")');
  const refreshedFirst = boot(shared, first.session);
  refreshedFirst.run('logoutSession("switch")');
  assert.equal(
    refreshedFirst.run(
      'state.attendance.find(x=>!x.sample&&x.employeeId==="emp-1").endReason',
    ),
    "switch",
  );
  assert.equal(
    refreshedFirst.run(
      'state.attendance.find(x=>!x.sample&&x.employeeId==="emp-2").logoutAt',
    ),
    null,
  );
});

test("historical sessions and task events are labelled samples and do not change current task totals", () => {
  const app = boot();
  assert.equal(app.run("state.attendance.length"), 21);
  assert.equal(app.run("state.employeeEvents.length"), 84);
  assert.equal(
    app.run(
      "state.attendance.every(x=>x.sample&&x.logoutAt&&x.logoutAt>x.loginAt)",
    ),
    true,
  );
  assert.equal(
    app.run(
      "state.employeeEvents.every(x=>x.sample&&state.attendance.some(a=>a.id===x.sessionId&&x.at>=a.loginAt&&x.at<=a.logoutAt))",
    ),
    true,
  );
  assert.equal(app.run("state.tasks.length"), 12);
  app.run('loginAs("manager"); historyFilters.range="all"');
  assert.equal(app.run('historyData("emp-2").sessions.length'), 7);
  assert.equal(
    app.run(
      'historyData("emp-2").events.filter(x=>x.kind==="activityDone").length',
    ),
    14,
  );
  app.run("sessionDetail(state.attendance[0].id)");
  assert.match(
    app.element("modal").innerHTML,
    /Task activity during this session/,
  );
  assert.match(app.element("modal").innerHTML, /Sample/);
});

test("real demo task activity is retained in history after the current task is deleted", () => {
  const app = boot();
  app.run(
    'loginAs("emp-1"); changeStatus("task-4","progress"); changeStatus("task-4","done")',
  );
  assert.equal(app.run("state.employeeEvents.filter(x=>!x.sample).length"), 2);
  assert.equal(
    app.run("state.employeeEvents[0].sessionId===currentAttendance().id"),
    true,
  );
  assert.equal(app.run("state.employeeEvents[0].employeeId"), "emp-1");
  app.run(
    'state.tasks=state.tasks.filter(x=>x.id!=="task-4"); logoutSession(); loginAs("manager"); historyFilters.range="all"; historyType="activity"; page="history"; render()',
  );
  assert.match(app.element("app").innerHTML, /Morning delivery to Vaggeryd/);
  assert.match(app.element("app").innerHTML, /Demo event/);
});

test("attendance screens are accessible to managers and employee profile history is scoped correctly", () => {
  const app = boot();
  app.run('loginAs("emp-1"); navigate("history")');
  assert.equal(app.run("page"), "overview");
  assert.doesNotMatch(app.element("app").innerHTML, /data-id="history"/);
  app.run('loginAs("manager"); navigate("history")');
  assert.match(app.element("app").innerHTML, /Recorded sessions/);
  assert.match(app.element("app").innerHTML, /Blocked sign-ins/);
  app.run(
    'employeeId="emp-2";employeeManagerTab="history";historyFilters.range="all";page="employee";render()',
  );
  assert.match(app.element("app").innerHTML, /Assign task/);
  assert.equal(
    app.run(
      'historyData(employeeId).sessions.every(x=>x.employeeId==="emp-2")',
    ),
    true,
  );
});

test("v2 data migrates once while preserving current edits and requiring a fresh employee check", () => {
  const app = boot();
  app.run(
    'state.version=2;getTask("task-1").title="Retained edit";delete state.attendance;delete state.employeeEvents;delete state.accessAttempts;localStorage.setItem(KEY,JSON.stringify(state))',
  );
  const oldSession = new Map([["vattern-session", "emp-1"]]);
  const upgraded = boot(app.shared, oldSession);
  assert.equal(upgraded.run("state.version"), 3);
  assert.equal(upgraded.run('getTask("task-1").title'), "Retained edit");
  assert.equal(upgraded.run("user()"), undefined);
  const again = boot(app.shared, oldSession);
  assert.equal(again.run("state.attendance.length"), 21);
  assert.equal(again.run("state.employeeEvents.length"), 84);
});
