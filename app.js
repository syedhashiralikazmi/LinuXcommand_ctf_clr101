// YAHAN APNA GOOGLE APPS SCRIPT WEB APP URL PASTE KAREIN
const SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbz2X_c0lnWU94jFSmgnRctKcHJbbtGTfkW-cTw3dXZd-9hZtv6rix_EnfqFS6KA52xv/exec";

const DURATION = 60 * 60;
const STORAGE_KEY = "linux_ctf_arena_v1";

const LEVELS = [
  {title:"The First Steps",difficulty:"Easy",goal:"Locate the two flag files in the home directory.",hint:"Start with pwd and ls -la.",files:{
    "/home/ctf/readme.txt":"Welcome, operator. Your first flag is in this directory. Look carefully.",
    "/home/ctf/flag-one.txt":"FLAG{FIRST_STEPS_FOUND}",
    "/home/ctf/.second_flag":"FLAG{HIDDEN_IN_PLAIN_SIGHT}"}},
  {title:"Deep Directory",difficulty:"Easy",goal:"Explore directories and find both flags.",hint:"Use ls, cd, and pwd. One flag is nested.",files:{
    "/home/ctf/map.txt":"The archive is somewhere under /var/log/archive.",
    "/var/log/archive/part-a.txt":"Nothing useful here.",
    "/var/log/archive/deep/flag.txt":"FLAG{DEEP_DIRECTORY_DIVER}",
    "/var/log/archive/deep/.backup":"FLAG{BACKUP_DISCOVERED}"}},
  {title:"Find the Needle",difficulty:"Easy",goal:"Use find to locate two files with unusual names.",hint:"Try find / -name '*flag*'.",files:{
    "/home/ctf/note.txt":"Search the filesystem. The names contain the word 'flag'.",
    "/opt/cache/flag_alpha":"FLAG{FIND_THE_NEEDLE}",
    "/tmp/.flag_omega":"FLAG{TEMPORARY_TREASURE}"}},
  {title:"Read the Clues",difficulty:"Easy",goal:"Read the right files and identify both flags.",hint:"Use cat on the clue files, then inspect the indicated paths.",files:{
    "/home/ctf/clue.txt":"The first flag is in /srv/mission/answer.txt. The second is in /srv/mission/.key.",
    "/srv/mission/answer.txt":"FLAG{FOLLOWED_THE_CLUE}",
    "/srv/mission/.key":"FLAG{DOTFILE_DETECTED}",
    "/srv/mission/noise.txt":"Decoy: keep investigating."}},
  {title:"Many Files",difficulty:"Easy",goal:"Inspect a collection of files and locate the two flags.",hint:"Use grep -R FLAG /home/ctf or inspect the files.",files:{
    "/home/ctf/logs/a.log":"service started\nno issues",
    "/home/ctf/logs/b.log":"user login successful",
    "/home/ctf/logs/c.log":"FLAG{LOG_SCAVENGER}",
    "/home/ctf/archive/old.txt":"old backup",
    "/home/ctf/archive/.secret":"FLAG{ARCHIVE_EXPLORER}"}},
  {title:"Grep Detective",difficulty:"Medium",goal:"Search text files for the two hidden flags.",hint:"grep -R FLAG /var/data is a useful start.",files:{
    "/home/ctf/readme":"Search the data directory for the marker FLAG.",
    "/var/data/users.txt":"alice:active\nbob:inactive",
    "/var/data/events.log":"INFO boot\nWARN retry\nFLAG{GREP_DETECTIVE}\nINFO shutdown",
    "/var/data/.old_events":"archived\nFLAG{HIDDEN_GREP_RESULT}"}},
  {title:"File Type Mystery",difficulty:"Medium",goal:"Identify and read files with misleading extensions.",hint:"Use file on suspicious files, then cat or strings.",files:{
    "/home/ctf/hint.txt":"Extensions can lie. Identify the actual file types in /opt/mystery.",
    "/opt/mystery/photo.jpg":"This is not a picture.\nFLAG{EXTENSION_LIES}",
    "/opt/mystery/notes.bin":"plain text data\nFLAG{FILE_TYPE_FOUND}"}},
  {title:"Base64 Basics",difficulty:"Medium",goal:"Decode two Base64 strings to reveal flags.",hint:"Use base64 -d. The encoded strings are in /home/ctf/encoded.txt.",files:{
    "/home/ctf/encoded.txt":"First: RkxBR3tCQVNFNjRfQkVHSU5ORVJ9\nSecond: RkxBR3tERUNPREVEX1NFQ09ORH0="}},
  {title:"Sort and Count",difficulty:"Medium",goal:"Use sorting and text processing to find the repeated clue lines.",hint:"Inspect /var/tmp/records.txt. Try sort and uniq -c.",files:{
    "/home/ctf/hint.txt":"The important entries appear more than once in records.",
    "/var/tmp/records.txt":"blue\nred\nFLAG{SORTED_TO_SUCCESS}\nblue\nFLAG{SORTED_TO_SUCCESS}\ngreen\nFLAG{COUNT_THE_CLUE}\ngreen\nFLAG{COUNT_THE_CLUE}\nred"}},
  {title:"Search the Logs",difficulty:"Medium",goal:"Use grep and file inspection to extract both flags from logs.",hint:"Look for ERROR entries in /var/log/app.log and inspect the rotated log.",files:{
    "/var/log/app.log":"INFO start\nERROR FLAG{LOG_ANALYST}\nINFO healthy",
    "/var/log/app.log.1":"INFO previous run\nERROR FLAG{ROTATED_LOG_HUNTER}\nINFO end",
    "/home/ctf/readme":"The application logs contain the evidence."}},
  {title:"Permission Denied",difficulty:"Hard",goal:"Inspect the simulated permission clues and retrieve both flags.",hint:"Use ls -l and cat. This training shell models access hints; no real chmod is needed.",files:{
    "/home/ctf/permissions.txt":"The flags are readable in this simulation. Inspect /secure and /secure/archive.",
    "/secure/flag.txt":"FLAG{PERMISSION_AWARE}",
    "/secure/archive/.root-note":"FLAG{ARCHIVE_ACCESS_GRANTED}"}},
  {title:"Patterns and Search",difficulty:"Hard",goal:"Combine recursive search and text-processing commands to locate the flags.",hint:"Try grep -R FLAG /data, then inspect matching files.",files:{
    "/home/ctf/hint.txt":"The data directory contains mixed records. Filter for FLAG.",
    "/data/a.txt":"noise\nFLAG{PIPELINE_PRO}",
    "/data/b.txt":"noise\nFLAG{PATTERN_MATCHER}",
    "/data/c.txt":"more noise"}},
  {title:"Encoded Evidence",difficulty:"Hard",goal:"Decode two different encoded clues.",hint:"One clue is Base64. The other is written as hexadecimal; use xxd -r -p.",files:{
    "/home/ctf/clues.txt":"base64: RkxBR3tFTkNPREVEX0VWSURFTkNFfQ==\nhex: 464c41477b4845585f4445434f4445527d"}},
  {title:"The Final Hunt",difficulty:"Hard",goal:"Search multiple directories and combine your Linux skills to find both final flags.",hint:"Use find, grep, and cat. Check hidden files too.",files:{
    "/home/ctf/briefing.txt":"Two final tokens are somewhere below /opt and /var. Search recursively.",
    "/opt/ops/reports/final.txt":"Incident report complete.\nFLAG{FINAL_HUNT_COMPLETE}",
    "/var/lib/.vault/last_token":"FLAG{BANDIT_STYLE_CHAMPION}",
    "/opt/ops/notes.txt":"Nothing to see here."}},
  {title:"CTF Master",difficulty:"Hard",goal:"Complete the final level by finding both flags in the filesystem.",hint:"Start at / and use find / -name '*token*' plus grep -R FLAG /.",files:{
    "/home/ctf/welcome.txt":"The final test: use your command knowledge. Search the whole filesystem.",
    "/root/.final_token":"FLAG{LINUX_CTF_MASTER}",
    "/etc/ctf/ultimate_token.txt":"FLAG{FIFTEEN_LEVELS_CONQUERED}",
    "/etc/ctf/motd":"Authorized training environment."}}
];

let state = loadState();
let hintVisible = false;
let cmdHistory = [];
let histIndex = 0;

const $ = id => document.getElementById(id);

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  let player = prompt("Enter your Player Name / Roll No for the CTF Leaderboard:")?.trim();
  if (!player) player = "Player-" + Math.floor(1000 + Math.random() * 9000);
  const fresh = {
    player,
    level: 0,
    found: [],
    cwd: "/home/ctf",
    started: Date.now(),
    expired: false,
    finished: false
  };
  saveState(fresh);
  syncToSheet(fresh, "Started");
  return fresh;
}

function saveState(s = state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

function getRemaining() {
  const elapsed = Math.floor((Date.now() - state.started) / 1000);
  return Math.max(0, DURATION - elapsed);
}

function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

async function syncToSheet(s = state, statusOverride = null) {
  if (!SHEET_WEBHOOK_URL || SHEET_WEBHOOK_URL.includes("YOUR_SCRIPT_ID")) return;
  const status = statusOverride || (s.finished ? "WON (All 15 Levels)" : s.expired ? "Time Expired" : "In Progress");
  const payload = {
    player: s.player,
    level: s.level + 1,
    score: s.found.length * 100,
    flagsFound: s.found.length,
    status: status,
    remaining: formatTime(getRemaining())
  };
  try {
    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error("Sheet sync failed:", err);
  }
}

function currentLevel() {
  return LEVELS[Math.min(state.level, LEVELS.length - 1)];
}

function normPath(path, cwd) {
  if (!path) return cwd;
  if (!path.startsWith("/")) path = cwd.replace(/\/+$/, "") + "/" + path;
  const parts = [];
  for (const p of path.split("/")) {
    if (!p || p === ".") continue;
    if (p === "..") { if (parts.length) parts.pop(); }
    else parts.push(p);
  }
  return "/" + parts.join("/");
}

function isDir(path, fs) {
  const prefix = path === "/" ? "/" : path.replace(/\/+$/, "") + "/";
  return path === "/" || Object.keys(fs).some(p => p.startsWith(prefix));
}

function listDir(path, fs, allFiles = false) {
  const prefix = path === "/" ? "/" : path.replace(/\/+$/, "") + "/";
  const names = new Set();
  for (const p of Object.keys(fs)) {
    if (p.startsWith(prefix)) {
      const rest = p.slice(prefix.length);
      if (rest) {
        const name = rest.split("/")[0];
        if (allFiles || !name.startsWith(".")) {
          names.add(name + (rest.includes("/") ? "/" : ""));
        }
      }
    }
  }
  return [...names].sort();
}

function collectFiles(path, fs) {
  const keys = Object.keys(fs);
  if (path === "/") return keys;
  if (path in fs) return [path];
  const prefix = path.replace(/\/+$/, "") + "/";
  return keys.filter(p => p.startsWith(prefix));
}

function tokenize(str) {
  const re = /[^\s"']+|"([^"]*)"|'([^']*)'/g;
  const out = [];
  let m;
  while ((m = re.exec(str)) !== null) {
    out.push(m[1] !== undefined ? m[1] : m[2] !== undefined ? m[2] : m[0]);
  }
  return out;
}

function globMatch(name, pattern) {
  const esc = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
  return new RegExp("^" + esc + "$").test(name);
}

function runCommand(line) {
  const fs = currentLevel().files;
  line = line.trim();
  if (!line) return "";
  if (line.length > 500) return "Error: command too long.";

  const stages = line.split("|").map(s => s.trim());
  let output = "";

  for (const stage of stages) {
    const args = tokenize(stage);
    if (!args.length) continue;
    const cmd = args[0];
    const a = args.slice(1);

    if (cmd === "help") {
      output = "Commands: pwd, ls [-la] [path], cd [path], cat file..., find [path] -name pattern, grep [-R] pattern path, file path..., head [-n N] file, tail [-n N] file, sort file, uniq [-c] file, wc file, strings file, base64 -d file, xxd -r -p file, whoami, id, echo, clear";
    } else if (cmd === "pwd") {
      output = state.cwd;
    } else if (cmd === "whoami") {
      output = "ctf";
    } else if (cmd === "id") {
      output = "uid=1000(ctf) gid=1000(ctf) groups=1000(ctf)";
    } else if (cmd === "echo") {
      output = a.join(" ");
    } else if (cmd === "cd") {
      const target = normPath(a[0] || "/home/ctf", state.cwd);
      if (isDir(target, fs)) { state.cwd = target; saveState(); output = ""; }
      else output = `cd: ${a[0] || target}: No such directory`;
    } else if (cmd === "ls") {
      const allFiles = a.some(x => ["-a", "-la", "-al"].includes(x));
      const paths = a.filter(x => !x.startsWith("-"));
      const target = paths.length ? normPath(paths[paths.length - 1], state.cwd) : state.cwd;
      if (target in fs) output = target;
      else if (isDir(target, fs)) output = listDir(target, fs, allFiles).join("  ");
      else output = `ls: cannot access '${target}': No such file or directory`;
    } else if (cmd === "cat") {
      output = a.map(p => {
        const t = normPath(p, state.cwd);
        return t in fs ? fs[t] : `cat: ${p}: No such file or directory`;
      }).join("\n");
    } else if (cmd === "find") {
      let path = "/", pattern = "*";
      if (a.length && !a[0].startsWith("-")) path = normPath(a[0], state.cwd);
      const idx = a.indexOf("-name");
      if (idx !== -1 && idx + 1 < a.length) pattern = a[idx + 1];
      const matches = collectFiles(path, fs).filter(p => globMatch(p.split("/").pop(), pattern));
      output = matches.join("\n");
    } else if (cmd === "grep") {
      const recursive = a.includes("-R") || a.includes("-r");
      const vals = a.filter(x => !x.startsWith("-"));
      if (vals.length < 2) output = "Usage: grep [-R] PATTERN PATH";
      else {
        const [pattern, rawTarget] = vals;
        const paths = collectFiles(normPath(rawTarget, state.cwd), fs);
        const hits = [];
        for (const p of paths) {
          fs[p].split("\n").forEach((ln, i) => {
            if (ln.includes(pattern)) {
              hits.push(recursive || paths.length > 1 ? `${p}:${i + 1}:${ln}` : ln);
            }
          });
        }
        output = hits.join("\n");
      }
    } else if (cmd === "file") {
      output = a.map(p => {
        const t = normPath(p, state.cwd);
        if (!(t in fs)) return `${p}: cannot open`;
        const content = fs[t].trim();
        let kind = "ASCII text";
        if (/^[A-Za-z0-9+/=\s]+$/.test(content) && content.length % 4 === 0) kind = "ASCII text, Base64 data";
        if (/^[0-9a-fA-F\s]+$/.test(content)) kind = "ASCII text, hexadecimal data";
        return `${p}: ${kind}`;
      }).join("\n");
    } else if (["head", "tail", "sort", "uniq", "wc", "strings", "base64", "xxd"].includes(cmd)) {
      let paths = a.filter(x => !x.startsWith("-"));
      if (cmd === "base64" && a.includes("-d")) paths = a.filter(x => x !== "-d");
      if (cmd === "xxd" && a.includes("-r")) paths = a.filter(x => x !== "-r" && x !== "-p");
      if (!paths.length) {
        output = `${cmd}: missing file operand`;
      } else {
        const fileArg = paths[paths.length - 1];
        const t = normPath(fileArg, state.cwd);
        if (!(t in fs)) {
          output = `${cmd}: ${fileArg}: No such file`;
        } else {
          const content = fs[t];
          const lines = content.split("\n");
          if (cmd === "head") {
            const nIdx = a.indexOf("-n");
            const n = nIdx !== -1 && nIdx + 1 < a.length ? parseInt(a[nIdx + 1], 10) : 10;
            output = lines.slice(0, n).join("\n");
          } else if (cmd === "tail") {
            const nIdx = a.indexOf("-n");
            const n = nIdx !== -1 && nIdx + 1 < a.length ? parseInt(a[nIdx + 1], 10) : 10;
            output = lines.slice(-n).join("\n");
          } else if (cmd === "sort") {
            output = [...lines].sort().join("\n");
          } else if (cmd === "uniq") {
            const counted = a.includes("-c");
            const res = [];
            for (const x of lines) {
              if (!res.length || res[res.length - 1][0] !== x) res.push([x, 1]);
              else res[res.length - 1][1]++;
            }
            output = res.map(([x, n]) => counted ? `${String(n).padStart(7)} ${x}` : x).join("\n");
          } else if (cmd === "wc") {
            const words = content.trim() ? content.trim().split(/\s+/).length : 0;
            output = `${lines.length} ${words} ${content.length} ${fileArg}`;
          } else if (cmd === "strings") {
            output = lines.filter(x => x.trim()).join("\n");
          } else if (cmd === "base64") {
            try {
              output = a.includes("-d") ? atob(content.trim()) : btoa(content);
            } catch { output = "base64: invalid input"; }
          } else if (cmd === "xxd") {
            try {
              if (a.includes("-r") && a.includes("-p")) {
                const hex = content.trim().replace(/\s+/g, "");
                let str = "";
                for (let i = 0; i < hex.length; i += 2) str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
                output = str;
              } else {
                output = [...content].map(c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
              }
            } catch { output = "xxd: invalid hex input"; }
          }
        }
      }
    } else if (cmd === "clear") {
      output = "__CLEAR__";
    } else {
      output = `${cmd}: command not found (this is a restricted CTF shell; type help)`;
    }
  }
  return output;
}

function render() {
  const lvl = currentLevel();
  const rem = getRemaining();
  if (rem === 0 && !state.expired && !state.finished) {
    state.expired = true;
    saveState();
    syncToSheet(state, "Time Expired");
  }

  const levelFoundCount = state.found.filter(x => x.startsWith(`${state.level}:`)).length;

  $('playerBadge').textContent = `Player: ${state.player}`;
  $('levelTitle').textContent = lvl.title;
  $('goal').textContent = lvl.goal;
  $('difficulty').textContent = lvl.difficulty.toUpperCase();
  $('timer').textContent = formatTime(rem);
  $('timer').classList.toggle('expired', rem <= 300);
  $('flagCount').textContent = `${levelFoundCount} / 2`;
  $('score').textContent = state.found.length * 100;
  $('progressText').textContent = `${state.level + 1} / ${LEVELS.length}`;
  $('progressBar').style.width = `${(state.level / LEVELS.length) * 100}%`;
  $('cwd').textContent = state.cwd === "/home/ctf" ? "~" : state.cwd;

  $('levels').innerHTML = '';
  for (let i = 1; i <= 15; i++) {
    const cur = state.level + 1;
    const el = document.createElement('div');
    el.className = 'level-item ' + (i === cur && !state.finished ? 'active' : (i < cur || state.finished) ? 'done' : '');
    el.innerHTML = `<span class="level-num">${(i < cur || state.finished) ? '✓' : String(i).padStart(2, '0')}</span><div>Level ${i}<small>${i <= 5 ? 'Easy' : i <= 10 ? 'Medium' : 'Hard'}</small></div>`;
    $('levels').appendChild(el);
  }

  if (state.expired) {
    $('timer').textContent = 'TIME UP';
    $('command').disabled = true;
    $('flagInput').disabled = true;
  }
  if (state.finished) {
    $('progressBar').style.width = '100%';
    $('levelTitle').textContent = 'CTF Completed!';
    $('goal').textContent = 'You conquered all 15 levels. Your winning state has been saved.';
  }
}

function addTerminal(command, output) {
  const term = $('terminal');
  const wrap = document.createElement('div');
  wrap.className = 'output-line';
  const c = document.createElement('div');
  c.className = 'output-command';
  c.textContent = `ctf@arena:${$('cwd').textContent}$ ${command}`;
  const o = document.createElement('div');
  o.className = 'output-text';
  o.textContent = output;
  wrap.append(c, o);
  term.appendChild(wrap);
  term.scrollTop = term.scrollHeight;
}

$('commandForm').addEventListener('submit', e => {
  e.preventDefault();
  const cmd = $('command').value.trim();
  if (!cmd || state.expired) return;
  $('command').value = '';
  cmdHistory.push(cmd);
  histIndex = cmdHistory.length;
  const out = runCommand(cmd);
  if (out === '__CLEAR__') $('terminal').innerHTML = '';
  else addTerminal(cmd, out);
  render();
});

$('command').addEventListener('keydown', e => {
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    histIndex = Math.max(0, histIndex - 1);
    $('command').value = cmdHistory[histIndex] || '';
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    histIndex = Math.min(cmdHistory.length, histIndex + 1);
    $('command').value = cmdHistory[histIndex] || '';
  }
});

$('flagForm').addEventListener('submit', e => {
  e.preventDefault();
  const flag = $('flagInput').value.trim();
  if (!flag || state.expired) return;

  const valid = [];
  for (const val of Object.values(currentLevel().files)) {
    const m = val.match(/FLAG\{[A-Z0-9_]+\}/g);
    if (m) valid.push(...m);
  }

  if (!valid.includes(flag)) {
    $('flagMessage').textContent = 'Incorrect flag. Keep investigating.';
    $('flagMessage').className = 'message error';
    return;
  }

  const key = `${state.level}:${flag}`;
  if (state.found.includes(key)) {
    $('flagMessage').textContent = 'You already submitted this flag.';
    $('flagMessage').className = 'message';
    return;
  }

  state.found.push(key);
  const currentCount = state.found.filter(x => x.startsWith(`${state.level}:`)).length;
  let msg = 'Correct flag! One more flag to complete this level.';

  if (currentCount >= 2) {
    if (state.level < LEVELS.length - 1) {
      state.level += 1;
      state.cwd = "/home/ctf";
      hintVisible = false;
      $('hintText').textContent = 'Hints are available if you get stuck. Use them wisely.';
      $('hintBtn').textContent = 'Reveal hint';
      msg = 'Level completed! The next level is unlocked.';
    } else {
      state.finished = true;
      msg = 'Congratulations! You completed all 15 levels.';
    }
  }

  saveState();
  syncToSheet(); // Har flag aur level win par Google Sheet update hogi
  $('flagMessage').textContent = msg;
  $('flagMessage').className = 'message';
  $('flagInput').value = '';
  render();
});

$('hintBtn').addEventListener('click', () => {
  hintVisible = !hintVisible;
  $('hintText').textContent = hintVisible ? currentLevel().hint : 'Hints are available if you get stuck. Use them wisely.';
  $('hintBtn').textContent = hintVisible ? 'Hide hint' : 'Reveal hint';
});

$('clear').addEventListener('click', () => $('terminal').innerHTML = '');

$('restart').addEventListener('click', () => {
  if (!confirm('Restart the CTF? Your current progress will be lost.')) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  $('terminal').innerHTML = '<div class="welcome">New challenge started. Type <code>help</code> to begin.</div>';
  $('command').disabled = false;
  $('flagInput').disabled = false;
  $('flagMessage').textContent = '';
  render();
});

render();
setInterval(() => {
  if (!state.expired && !state.finished) render();
}, 1000);
