export function LogClass(target: Function) {
  console.log(`Class Decorated: ${target.name}`);
}