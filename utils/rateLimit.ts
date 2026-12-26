export const MIN_REQUEST_INTERVAL = 2000;
export const MAX_REQUESTS_PER_MINUTE = 15;

export const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const exponentialBackoff = (attempt: number) => {
  const baseDelay = 1000;
  const maxDelay = 30000;
  const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
  return wait(delay);
};
