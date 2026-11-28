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
  const context = vm.createContext({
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
  assert.equal(migrated.run("state.version"), 2);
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
