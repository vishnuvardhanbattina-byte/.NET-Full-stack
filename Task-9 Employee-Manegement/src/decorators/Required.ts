const requiredKeys: string[] = [];

export function Required(_target: any, key: string) {
  requiredKeys.push(key);
}

export function validate(obj: any): boolean {
  for (const key of requiredKeys) {
    if (!obj[key]) {
      console.log(`Validation Error: '${key}' is required.`);
      return false;
    }
  }
  console.log("Validation Success!");
  return true;
}