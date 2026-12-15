import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kotodama-py under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKotodamaWorker = defineObject({
  apiName: "KotodamaWorker",
  displayName: "Kotodama Worker",
  pluralDisplayName: "Kotodama Workers",
  description: "A Python worker process extracted from the legacy kotoba-kotodama tree, responsible for migration and operational tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    entrypoint: str(),
    status: str(),
    lastHeartbeat: ts(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSqlMeshAuditModel = defineObject({
  apiName: "SqlMeshAuditModel",
  displayName: "SQLMesh Audit Model",
  pluralDisplayName: "SQLMesh Audit Models",
  description: "A SQLMesh audit model used to validate data quality across domains such as fiscal, telecom, and logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditName: str(),
    domainCategory: str(),
    sqlFilePath: str(),
    lastRunTimestamp: ts(),
    passRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-Form",
  pluralDisplayName: "Kotoba S-Forms",
  description: "A Kotoba S-form specification governing ontology artifacts, invariants, and view definitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    viewEdnPath: str(),
    invariantCount: int(),
    isActive: bool(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlembicMigration = defineObject({
  apiName: "AlembicMigration",
  displayName: "Alembic Migration",
  pluralDisplayName: "Alembic Migrations",
  description: "A database migration managed by Alembic for schema evolution of the Kotodama persistence layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionId: str(),
    migrationMessage: str(),
    appliedTimestamp: ts(),
    isReversible: bool(),
    schemaVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterializedView = defineObject({
  apiName: "MaterializedView",
  displayName: "Materialized View",
  pluralDisplayName: "Materialized Views",
  description: "A SQLMesh materialized view model (mv_*) that aggregates actor, agent, or economy data for downstream consumption.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    sourceModel: str(),
    refreshIntervalSeconds: int(),
    lastRefreshed: ts(),
    rowEstimate: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPymagatamaMigrationNote = defineObject({
  apiName: "PymagatamaMigrationNote",
  displayName: "Pymagatama Migration Note",
  pluralDisplayName: "Pymagatama Migration Notes",
  description: "A documentation artifact capturing migration decisions, known issues, and operational notes for the Pymagatama transition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noteTitle: str(),
    contentBody: str(),
    severity: str(),
    isResolved: bool(),
    updatedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerAuditsModel = defineLink({
  apiName: "workerAuditsModel",
  one: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "auditedModels",
      displayName: "auditedModels",
      pluralDisplayName: "auditedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSqlMeshAuditModel,
    metadata: {
      apiName: "responsibleWorker",
      displayName: "responsibleWorker",
      pluralDisplayName: "responsibleWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditDependsOnView = defineLink({
  apiName: "auditDependsOnView",
  one: {
    object: objSqlMeshAuditModel,
    metadata: {
      apiName: "sourceViews",
      displayName: "sourceViews",
      pluralDisplayName: "sourceViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterializedView,
    metadata: {
      apiName: "auditedView",
      displayName: "auditedView",
      pluralDisplayName: "auditedView",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSformGovernsWorker = defineLink({
  apiName: "sformGovernsWorker",
  one: {
    object: objKotobaSform,
    metadata: {
      apiName: "governedWorkers",
      displayName: "governedWorkers",
      pluralDisplayName: "governedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "governingForm",
      displayName: "governingForm",
      pluralDisplayName: "governingForm",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsView = defineLink({
  apiName: "migrationAffectsView",
  one: {
    object: objAlembicMigration,
    metadata: {
      apiName: "affectedViews",
      displayName: "affectedViews",
      pluralDisplayName: "affectedViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterializedView,
    metadata: {
      apiName: "causingMigration",
      displayName: "causingMigration",
      pluralDisplayName: "causingMigration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNoteDocumentsMigration = defineLink({
  apiName: "noteDocumentsMigration",
  one: {
    object: objPymagatamaMigrationNote,
    metadata: {
      apiName: "documentedMigrations",
      displayName: "documentedMigrations",
      pluralDisplayName: "documentedMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlembicMigration,
    metadata: {
      apiName: "referencedByNote",
      displayName: "referencedByNote",
      pluralDisplayName: "referencedByNote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteWorkerToActive = defineCreateObjectAction({
  objectType: objKotodamaWorker,
  apiName: "promote-worker-to-active",
  displayName: "Promote Worker to Active",
  description: "Sets a KotodamaWorker's status to 'active' and marks it as healthy, enabling it to process pipeline tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    entrypoint: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSqlmeshAudit = defineCreateObjectAction({
  objectType: objSqlMeshAuditModel,
  apiName: "run-sqlmesh-audit",
  displayName: "Run SQLMesh Audit",
  description: "Triggers execution of a SQLMesh audit model and updates the passRate and lastRunTimestamp properties.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditName: reqStr(),
    domainCategory: reqStr(),
    sqlFilePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSform = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "deactivate-sform",
  displayName: "Deactivate S-Form",
  description: "Sets isActive to false on a KotobaSForm, halting governance enforcement for associated workers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    viewEdnPath: reqStr(),
    invariantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRollbackAlembicMigration = defineCreateObjectAction({
  objectType: objAlembicMigration,
  apiName: "rollback-alembic-migration",
  displayName: "Rollback Alembic Migration",
  description: "Marks an AlembicMigration as rolled back and reverts the schema version, only if isReversible is true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionId: reqStr(),
    migrationMessage: reqStr(),
    appliedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshMaterializedView = defineCreateObjectAction({
  objectType: objMaterializedView,
  apiName: "refresh-materialized-view",
  displayName: "Refresh Materialized View",
  description: "Forces a refresh of the MaterializedView and updates the lastRefreshed timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    sourceModel: reqStr(),
    refreshIntervalSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveMigrationNote = defineCreateObjectAction({
  objectType: objPymagatamaMigrationNote,
  apiName: "resolve-migration-note",
  displayName: "Resolve Migration Note",
  description: "Sets isResolved to true on a PymagatamaMigrationNote, closing out the documented issue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noteTitle: reqStr(),
    contentBody: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
