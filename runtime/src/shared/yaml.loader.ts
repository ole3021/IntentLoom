import YAML from "yaml";

export async function loadYamlFile(filePath: string): Promise<unknown> {
  const file = Bun.file(filePath);

  if (!(await file.exists())) {
    throw new Error(`YAML file does not exist: ${filePath}`);
  }

  let source: string;
  try {
    source = await file.text();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to read YAML file "${filePath}": ${message}`);
  }

  try {
    return YAML.parse(source);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to parse YAML file "${filePath}": ${message}`);
  }
}
