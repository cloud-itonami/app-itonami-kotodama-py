import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKotodamaWorker = defineObject({
  apiName: "KotodamaWorker",
  displayName: "Kotodama Worker",
  pluralDisplayName: "Kotodama Workers",
  description: "A Python worker process managed by the Kotodama runtime, responsible for executing SQLMesh audits and migration tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    status: str(),
    lastHeartbeat: ts(),
    cpuUtilization: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAlembicMigration = defineObject({
  apiName: "AlembicMigration",
  displayName: "Alembic Migration",
  pluralDisplayName: "Alembic Migrations",
  description: "A database schema migration managed via Alembic, tracked through the Kotodama migration pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionId: str(),
    migrationName: str(),
    appliedAt: ts(),
    isReversible: bool(),
    schemaVersion: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSqlMeshAuditModel = defineObject({
  apiName: "SqlMeshAuditModel",
  displayName: "SQLMesh Audit Model",
  pluralDisplayName: "SQLMesh Audit Models",
  description: "A SQLMesh audit model definition used to validate data quality across the Kotodama pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditName: str(),
    sqlPath: str(),
    lastRunAt: ts(),
    passRate: dbl(),
    isBlocking: bool(),
    domainCategory: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSform = defineObject({
  apiName: "KotobaSform",
  displayName: "Kotoba S-Form",
  pluralDisplayName: "Kotoba S-Forms",
  description: "A Kotoba language S-form specification governing ontology behavior and invariant enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    isActive: bool(),
    activatedAt: ts(),
    deactivatedAt: ts(),
    invariantCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPymagatamaMigrationNote = defineObject({
  apiName: "PymagatamaMigrationNote",
  displayName: "Pymagatama Migration Note",
  pluralDisplayName: "Pymagatama Migration Notes",
  description: "A migration note documenting legacy-to-Python transition decisions and compatibility constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noteTitle: str(),
    sourceSystem: str(),
    targetSystem: str(),
    resolvedAt: ts(),
    isResolved: bool(),
    severity: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterializedView = defineObject({
  apiName: "MaterializedView",
  displayName: "Materialized View",
  pluralDisplayName: "Materialized Views",
  description: "A materialized view maintained by the Kotodama pipeline for fast ontology query resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    refreshIntervalSeconds: int(),
    lastRefreshedAt: ts(),
    rowEstimate: int(),
    isStale: bool(),
    sourceObjectTypes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkerExecutesAudit = defineLink({
  apiName: "workerExecutesAudit",
  one: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "executedAudits",
      displayName: "executedAudits",
      pluralDisplayName: "executedAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSqlMeshAuditModel,
    metadata: {
      apiName: "executingWorkers",
      displayName: "executingWorkers",
      pluralDisplayName: "executingWorkers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationTriggersAudit = defineLink({
  apiName: "migrationTriggersAudit",
  one: {
    object: objAlembicMigration,
    metadata: {
      apiName: "triggeredAudits",
      displayName: "triggeredAudits",
      pluralDisplayName: "triggeredAudits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSqlMeshAuditModel,
    metadata: {
      apiName: "triggeringMigrations",
      displayName: "triggeringMigrations",
      pluralDisplayName: "triggeringMigrations",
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
      apiName: "governingSform",
      displayName: "governingSform",
      pluralDisplayName: "governingSform",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationNoteCoversMigration = defineLink({
  apiName: "migrationNoteCoversMigration",
  one: {
    object: objPymagatamaMigrationNote,
    metadata: {
      apiName: "coveredMigrations",
      displayName: "coveredMigrations",
      pluralDisplayName: "coveredMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAlembicMigration,
    metadata: {
      apiName: "coveringNotes",
      displayName: "coveringNotes",
      pluralDisplayName: "coveringNotes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerRefreshesView = defineLink({
  apiName: "workerRefreshesView",
  one: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "refreshedViews",
      displayName: "refreshedViews",
      pluralDisplayName: "refreshedViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterializedView,
    metadata: {
      apiName: "refreshingWorkers",
      displayName: "refreshingWorkers",
      pluralDisplayName: "refreshingWorkers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotodamaPyOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotodamaPyOpsGovernedRecords",
      displayName: "kotodamaPyOpsGovernedRecords",
      pluralDisplayName: "kotodamaPyOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotodamaPyOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotodamaPyOpsDomainItems",
      displayName: "kotodamaPyOpsDomainItems",
      pluralDisplayName: "kotodamaPyOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaWorker,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeactivateSform = defineCreateObjectAction({
  objectType: objKotobaSform,
  apiName: "deactivate-sform",
  displayName: "Deactivate S-Form",
  description: "Deactivate a Kotoba S-form, setting isActive to false and recording the deactivation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    isActive: reqBool(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWorkerToActive = defineCreateObjectAction({
  objectType: objKotodamaWorker,
  apiName: "promote-worker-to-active",
  displayName: "Promote Worker to Active",
  description: "Promote a Kotodama worker from PENDING or DEACTIVATED status to ACTIVE, enabling audit execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    status: reqStr(),
    lastHeartbeat: reqTs(),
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
  description: "Trigger a refresh of the materialized view, updating lastRefreshedAt and resetting isStale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    refreshIntervalSeconds: reqInt(),
    lastRefreshedAt: reqTs(),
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
  description: "Mark a Pymagatama migration note as resolved, recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noteTitle: reqStr(),
    sourceSystem: reqStr(),
    targetSystem: reqStr(),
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
  description: "Roll back an applied Alembic migration, reverting schema changes if the migration is reversible.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionId: reqStr(),
    migrationName: reqStr(),
    appliedAt: reqTs(),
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
  description: "Execute a SQLMesh audit model, updating passRate and lastRunAt with current results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditName: reqStr(),
    sqlPath: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
