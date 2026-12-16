<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kotodama-py — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kotodama-py-v1`
- **Display Name**: Kotodama Python Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotodamaPyOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotodamaPyOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 15 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KotodamaWorker` (PK: `entityId`) — A Python worker process managed by the Kotodama runtime, responsible for executing SQLMesh audits and migration tasks.
- `AlembicMigration` (PK: `entityId`) — A database schema migration managed via Alembic, tracked through the Kotodama migration pipeline.
- `SqlMeshAuditModel` (PK: `entityId`) — A SQLMesh audit model definition used to validate data quality across the Kotodama pipeline.
- `KotobaSform` (PK: `entityId`) — A Kotoba language S-form specification governing ontology behavior and invariant enforcement.
- `PymagatamaMigrationNote` (PK: `entityId`) — A migration note documenting legacy-to-Python transition decisions and compatibility constraints.
- `MaterializedView` (PK: `entityId`) — A materialized view maintained by the Kotodama pipeline for fast ontology query resolution.
