import worker from '../../../../ai-worker/src/index.js';

export async function onRequest(context) {
  return worker.fetch(context.request, context.env);
}
