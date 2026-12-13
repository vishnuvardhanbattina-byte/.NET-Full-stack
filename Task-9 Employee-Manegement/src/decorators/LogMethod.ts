export function LogMethod(_target: any, key: string, desc: PropertyDescriptor) {
  const fn = desc.value;
  desc.value = function (...args: any[]) {
    console.log(`Executing Method: ${key}`);
    return fn.apply(this, args);
  };
}