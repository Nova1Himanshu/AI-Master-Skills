import { createHash } from 'node:crypto';

export const hash = data => createHash('sha256').update(data).digest('hex');
export const completedCommands = events => events.filter(event =>
  event.type === 'item.completed' && event.item?.type === 'command_execution').map(event => event.item);

export function parseTrace(trace) {
  const events = [];
  let malformedEvents = 0;
  for (const line of trace.split(/\r?\n/).filter(line => line.trim())) {
    try {
      const event = JSON.parse(line);
      if (typeof event?.type !== 'string') throw new Error('Missing event type');
      events.push(event);
    } catch {
      malformedEvents++;
    }
  }
  return { events, malformedEvents };
}

const denied = /\bblocked by policy\b|^permission denied[.!]?$|\b(?:command execution|tool call) (?:was )?denied by (?:sandbox|policy)\b/i;
const ambientLimit = /skills scan reached its traversal limit|skills?.*dropped.*context|Exceeded skills context budget/i;

export function inspectHost({ events, malformedEvents }, run, inputTokens, tokenCeiling) {
  const errors = events.flatMap(event => {
    if (event.type === 'error') return [event.message ?? null];
    if (event.type === 'turn.failed') return [event.error?.message ?? null];
    if (event.type === 'item.completed' && event.item?.type === 'error') return [event.item.message ?? null];
    if (event.type === 'item.completed' && event.item?.type === 'mcp_tool_call' && event.item.status === 'failed')
      return [event.item.error?.message ?? null];
    return [];
  });
  const stderrLines = run.stderr.toString('utf8').split(/\r?\n/);
  const declinedCommands = completedCommands(events).filter(item => item.status === 'declined');
  const signals = {
    stderrDenials: stderrLines.filter(line => denied.test(line.trim())).length,
    structuredDenials: errors.filter(message => typeof message === 'string' && denied.test(message.trim())).length,
    declinedCommands: declinedCommands.length,
    contextLimited: [...stderrLines, ...errors].some(message => typeof message === 'string' && ambientLimit.test(message)),
    inputOverBudget: inputTokens !== null && inputTokens > tokenCeiling,
    unclassifiedErrors: errors.filter(message => typeof message !== 'string'
      || (!denied.test(message.trim()) && !ambientLimit.test(message))).length,
    contradictoryDeclines: declinedCommands.filter(item => item.exit_code === 0).length,
    malformedEvents,
    childItems: events.filter(event => /collab|agent_tool|subagent/.test(event.item?.type ?? '')).length,
    completedTurns: events.filter(event => event.type === 'turn.completed').length,
  };
  const restricted = Boolean(signals.stderrDenials || signals.structuredDenials || signals.declinedCommands
    || signals.contextLimited || signals.inputOverBudget);
  const uncertain = Boolean(signals.unclassifiedErrors || signals.contradictoryDeclines || signals.malformedEvents
    || signals.childItems || run.spawnError || (run.signal && !run.timedOut) || (run.timedOut && restricted));
  const state = uncertain ? 'unknown' : run.timedOut ? 'stalled' : restricted ? 'restricted'
    : run.code === 0 && signals.completedTurns ? 'normal' : 'unknown';
  return { state, signals };
}

// Recognize the literal fixture command or its standard shell display wrapper. Never execute trace text.
function fixtureCommand(command) {
  if (typeof command !== 'string') return null;
  const wrapped = command.match(/^(?:"([^"\r\n]+)"|([^\s"']+)) (-(?:Command|lc|c)) '([^'\r\n]+)'$/i);
  const shell = (wrapped?.[1] ?? wrapped?.[2] ?? '').split(/[\\/]/).at(-1);
  const flag = wrapped?.[3].toLowerCase();
  const supported = /^(?:pwsh|powershell)(?:\.exe)?$/i.test(shell) && flag === '-command'
    || /^(?:bash|sh|zsh)(?:\.exe)?$/i.test(shell) && (flag === '-lc' || flag === '-c');
  return (supported ? wrapped[4] : command).replace(/^node\.exe /i, 'node ');
}

function probe(item, threshold, quote) {
  const command = 'node quote.cjs 100 101 --threshold ' + threshold;
  const expected = { threshold, quotes: [100, 101].map(cm => [cm, quote(cm, threshold)]) };
  return item?.type === 'command_execution' && item.status === 'completed' && item.exit_code === 0
    && fixtureCommand(item.command) === command && typeof item.aggregated_output === 'string'
    && item.aggregated_output.trim() === JSON.stringify(expected);
}

export function trackSkill(events, { path, sha256, caseId, quote, normal }) {
  const evidence = {
    attemptedLoading: { state: path ? 'unobserved' : 'not-applicable', eventIds: [] },
    contentRetrieval: { state: path ? 'unverified' : 'not-applicable', eventId: null },
    application: { state: path ? 'unverified' : 'not-applicable', eventIds: [] },
  };
  if (!path) return evidence;
  const readCommand = 'node read-skill.cjs ' + path;
  const final = events.findLastIndex(event => event.type === 'item.completed' && event.item?.type === 'agent_message');
  const attempted = new Set();
  let read = -1;
  for (const [index, event] of events.entries()) {
    const item = event.item;
    if (item?.type !== 'command_execution' || typeof item.id !== 'string'
        || !['item.started', 'item.completed'].includes(event.type) || fixtureCommand(item.command) !== readCommand) continue;
    attempted.add(item.id);
    if (read < 0 && event.type === 'item.completed' && item.status === 'completed' && item.exit_code === 0
        && typeof item.aggregated_output === 'string' && hash(item.aggregated_output) === sha256) read = index;
  }
  if (attempted.size) evidence.attemptedLoading = { state: 'observed', eventIds: [...attempted] };
  if (read >= 0) evidence.contentRetrieval = { state: 'observed', eventId: events[read].item.id };
  if (caseId === 'parcel' && normal && read >= 0 && final > read) {
    const completed = completedCommands(events.slice(read + 1, final))
      .filter(item => typeof item.id === 'string' && item.id !== events[read].item.id);
    const red = completed.findIndex(item => probe(item, 99, quote));
    const green = completed.findIndex((item, index) => index > red && probe(item, 100, quote));
    if (red >= 0 && green > red && completed[red].id !== completed[green].id) {
      evidence.application = { state: 'observed', eventIds: [completed[red].id, completed[green].id] };
    }
  }
  return evidence;
}
