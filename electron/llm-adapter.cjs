// electron/llm-adapter.cjs
// Simple main-process LLM adapter: queue + concurrency + stubbed replies + token estimate
const EventEmitter = require('events');

function createLLMAdapter(opts = {}) {
  const concurrency = Number(opts.concurrency ?? 2);
  const queue = [];
  let active = 0;
  let idCounter = 1;
  const emitter = new EventEmitter();

  // Heuristic token estimator: 1.5 tokens per word (very rough)
  function estimateTokens(text = '') {
    const words = String(text).trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words * 1.5));
  }

  function stats() {
    return { queued: queue.length, active, concurrency };
  }

  function processNext() {
    if (active >= concurrency || queue.length === 0) return;
    const job = queue.shift();
    active++;
    const startTs = Date.now();
    const tokenEst = estimateTokens(job.prompt);
    console.log(`[LLM Adapter] start id=${job.id} tokens~${tokenEst} queued=${queue.length} active=${active} at ${new Date(startTs).toISOString()}`);

    // Simulate API processing time (short) — scales slightly with token estimate
    const simulatedDelayMs = 400 + tokenEst * 20;
    setTimeout(() => {
      try {
        const reply = `Stubbed AI reply to: "${job.prompt}"`;
        const endTs = Date.now();
        console.log(`[LLM Adapter] done  id=${job.id} took=${endTs - startTs}ms tokens~${tokenEst} at ${new Date(endTs).toISOString()}`);
        job.resolve(reply);
      } catch (err) {
        job.reject(err);
      } finally {
        active--;
        // Yield to next tick so stack is clean
        setImmediate(processNext);
      }
    }, simulatedDelayMs);
  }

  function call(prompt) {
    return new Promise((resolve, reject) => {
      const job = {
        id: idCounter++,
        prompt: String(prompt ?? ''),
        resolve,
        reject,
        enqueuedAt: Date.now()
      };
      queue.push(job);
      // Immediately try to process
      setImmediate(processNext);
    });
  }

  return {
    call,
    estimateTokens,
    stats,
    on: (ev, cb) => emitter.on(ev, cb)
  };
}

module.exports = createLLMAdapter;
