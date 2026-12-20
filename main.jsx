import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Moon,
  Sun,
  Layers,
  Clock3,
  CalendarDays,
  Ban,
  Search,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  Equal,
  ChevronsUp,
  Inbox,
} from "lucide-react";
import {
  today,
  items,
  people,
  statuses,
  priorities,
  group,
  days,
  dataset,
  compare,
  matches,
} from "./work";
import "./style.css";

const views = [
  ["All work", Layers, () => true],
  ["Overdue", Clock3, (j) => group(j) === 0],
  ["Due today", CalendarDays, (j) => group(j) === 1],
  ["Blocked", Ban, (j) => j.status === "blocked"],
];
const unique = (key) => [...new Set(items.map((j) => j[key]))].sort();
const options = {
  client: ["All clients", unique("client")],
  type: ["All types", unique("type")],
  owners: ["All owners", Object.keys(people)],
  status: ["All statuses", Object.keys(statuses)],
  priority: ["All priorities", priorities],
};
const pageSize = 20;
const dateLabel = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

function WorkRow({ job }) {
  const { title, client, brand, type, status, priority, owners, due, id } = job;
  const late = group(job) === 0;
  const Priority = [ChevronsUp, ArrowUp, Equal, ArrowDown][
    priorities.indexOf(priority)
  ];
  return (
    <details className={late ? "late" : ""}>
      <summary className="layout">
        <div className="task">
          <strong>{title}</strong>
          <div className="muted text-xs mt-1">
            {client} · {brand} · {type}
          </div>
        </div>
        <span className={"pill " + status}>{statuses[status]}</span>
        <span className={"flex items-center gap-1 capitalize " + priority}>
          <Priority size={16} />
          {priority}
        </span>
        <div className="avatars flex">
          {owners.map((o) => (
            <span key={o} title={people[o].name}>
              {o}
            </span>
          ))}
        </div>
        <div className="due font-semibold">
          {group(job) === 1 ? "Today" : dateLabel(due)}
          {late && <div className="text-xs">{-days(job)}d late</div>}
        </div>
        <ChevronDown className="more" size={16} />
      </summary>
      <div className="extra px-5 py-3 flex flex-wrap gap-x-6 gap-y-2">
        <b>{id}</b>
        <span>Due {due}</span>
        {owners.map((o) => (
          <span key={o}>
            {people[o].name} · {people[o].role}
          </span>
        ))}
      </div>
    </details>
  );
}

function App() {
  const [dark, setDark] = useState(() =>
    localStorage.theme
      ? localStorage.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [mode, setMode] = useState("Normal");
  const [view, setView] = useState(0);
  const [filters, setFilters] = useState({ search: "" });
  const [page, setPage] = useState(0);
  function reset() {
    setView(0);
    setFilters({ search: "" });
    setPage(0);
  }
  function change(key, value) {
    setFilters({ ...filters, [key]: value });
    setPage(0);
  }
  const scoped = dataset(mode).filter((j) => matches(j, filters));
  const results = scoped.filter(views[view][2]).sort(compare);
  const start = page * pageSize;
  function turn(n) {
    setPage(n);
    window.scrollTo(0, 0);
  }
  return (
    <div className="min-h-screen" data-dark={dark}>
      <header>
        <div className="wrap flex items-center gap-3 h-16">
          <div className="logo" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <b className="text-lg tracking-tight">Wyrd Media</b>
          <label className="ml-auto">
            <span className="hidden sm:inline muted mr-2">Data preview</span>
            <select
              aria-label="Data preview"
              value={mode}
              onChange={(e) => {
                setMode(e.target.value);
                reset();
              }}
            >
              {["Normal", "Empty", "Overloaded"].map((m, i) => (
                <option value={m} key={m}>
                  {m} · {[items.length, 0, items.length * 5][i]}
                </option>
              ))}
            </select>
          </label>
          <button
            className="control"
            aria-label="Toggle theme"
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              setDark(!dark);
            }}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>
      <main className="wrap py-6 md:py-8">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-3xl font-bold tracking-tight">All work</h1>
          <span className="flex gap-2 items-center muted">
            <CalendarDays size={16} />
            {dateLabel(today)} {today.slice(0, 4)}
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {views.map(([label, Icon, test], i) => (
            <button
              key={label}
              aria-pressed={view === i}
              className={"metric m" + i}
              onClick={() => {
                setView(i === view ? 0 : i);
                setPage(0);
              }}
            >
              <span>
                <Icon size={20} />
              </span>
              <div>
                {label}
                <b>{scoped.filter(test).length}</b>
              </div>
            </button>
          ))}
        </div>
        <div className="filters grid gap-2 mb-4">
          <label className="control flex gap-2 items-center">
            <Search size={17} />
            <input
              aria-label="Search work"
              className="min-w-0 w-full"
              placeholder="Search work, ID or owner"
              value={filters.search}
              onChange={(e) => change("search", e.target.value)}
            />
          </label>
          {Object.entries(options).map(([key, [label, values]]) => (
            <select
              key={key}
              aria-label={label}
              value={filters[key] || ""}
              onChange={(e) => change(key, e.target.value)}
            >
              <option value="">{label}</option>
              {values.map((v) => (
                <option key={v} value={v}>
                  {people[v]?.name ||
                    statuses[v] ||
                    v[0].toUpperCase() + v.slice(1)}
                </option>
              ))}
            </select>
          ))}
          <button className="font-semibold accent" onClick={reset}>
            Reset
          </button>
        </div>
        <div className="flex justify-between mb-3 muted text-xs">
          <span aria-live="polite">
            {views[view][0]} · {results.length} jobs
          </span>
          <span>Deadline first, then priority</span>
        </div>
        <section aria-label="Work list">
          {results.length ? (
            <>
              <div className="layout headings">
                {["Work item", "Status", "Priority", "Owners", "Due"].map(
                  (t) => (
                    <span key={t}>{t}</span>
                  ),
                )}
              </div>
              {results.slice(start, start + pageSize).map((j) => (
                <WorkRow key={j.id} job={j} />
              ))}
              <footer className="flex items-center gap-2 p-4">
                <span className="mr-auto">
                  {start + 1}–{Math.min(start + pageSize, results.length)} of{" "}
                  {results.length}
                </span>
                <button
                  className="control"
                  disabled={!page}
                  onClick={() => turn(page - 1)}
                >
                  Previous
                </button>
                <button
                  className="control"
                  disabled={start + pageSize >= results.length}
                  onClick={() => turn(page + 1)}
                >
                  Next
                </button>
              </footer>
            </>
          ) : (
            <div className="text-center py-16">
              <Inbox className="mx-auto muted mb-3" />
              <h2 className="text-lg font-semibold">
                {mode === "Empty" ? "No work yet" : "No matching jobs"}
              </h2>
              <button
                className="accent mt-3"
                onClick={() => {
                  reset();
                  setMode(mode === "Empty" ? "Normal" : mode);
                }}
              >
                {mode === "Empty" ? "Show normal data" : "Clear filters"}
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
