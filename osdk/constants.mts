export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotodama-py" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotodama-py-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotodamapyops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotodamaPy" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotodama Python Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Kotodama Python worker, SQLMesh audit, Alembic migration, and Kotoba S-form lifecycle management within the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotodamaPyOpsToRepositoryAnchor",
    "fromObject": "KotodamaWorker",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotodamaPyOpsToCanonicalParent",
    "fromObject": "KotodamaWorker",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 15 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotodama-py-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KotodamaWorker": "entityId",
  "AlembicMigration": "entityId",
  "SqlMeshAuditModel": "entityId",
  "KotobaSform": "entityId",
  "PymagatamaMigrationNote": "entityId",
  "MaterializedView": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deactivate-sform": {
    "objectType": "KotobaSform",
    "primaryKey": "entityId"
  },
  "promote-worker-to-active": {
    "objectType": "KotodamaWorker",
    "primaryKey": "entityId"
  },
  "refresh-materialized-view": {
    "objectType": "MaterializedView",
    "primaryKey": "entityId"
  },
  "resolve-migration-note": {
    "objectType": "PymagatamaMigrationNote",
    "primaryKey": "entityId"
  },
  "rollback-alembic-migration": {
    "objectType": "AlembicMigration",
    "primaryKey": "entityId"
  },
  "run-sqlmesh-audit": {
    "objectType": "SqlMeshAuditModel",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
