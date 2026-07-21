import type { Artifact } from "./artifact.schema.ts";

export interface ArtifactRepository {
  save(artifact: Artifact): Promise<void>;
  get(artifactId: string): Promise<Artifact | undefined>;
  has(artifactId: string): Promise<boolean>;
}

export class InMemoryArtifactRepository implements ArtifactRepository {
  private readonly artifacts = new Map<string, Artifact>();

  async save(artifact: Artifact): Promise<void> {
    this.artifacts.set(artifact.metadata.id, artifact);
  }

  async get(artifactId: string): Promise<Artifact | undefined> {
    return this.artifacts.get(artifactId);
  }

  async has(artifactId: string): Promise<boolean> {
    return this.artifacts.has(artifactId);
  }
}
