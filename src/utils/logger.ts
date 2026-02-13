export function log(...args: any[]) {
  console.log(new Date().toISOString(), "-", ...args);
}

export function errorLog(...args: any[]) {
  console.error(new Date().toISOString(), "- ERROR -", ...args);
}
