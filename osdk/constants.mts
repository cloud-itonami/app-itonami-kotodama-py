export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kotodama-py" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kotodama-py-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kotodamapyops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKotodamaPy" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotodama Python Worker Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Kotodama Python worker pipelines, SQLMesh audit models, and Kotoba S-form governance artifacts across the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "SqlMeshAuditModel": "entityId",
  "KotobaSform": "entityId",
  "AlembicMigration": "entityId",
  "MaterializedView": "entityId",
  "PymagatamaMigrationNote": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-worker-to-active": {
    "objectType": "KotodamaWorker",
    "primaryKey": "entityId"
  },
  "run-sqlmesh-audit": {
    "objectType": "SqlMeshAuditModel",
    "primaryKey": "entityId"
  },
  "deactivate-sform": {
    "objectType": "KotobaSform",
    "primaryKey": "entityId"
  },
  "rollback-alembic-migration": {
    "objectType": "AlembicMigration",
    "primaryKey": "entityId"
  },
  "refresh-materialized-view": {
    "objectType": "MaterializedView",
    "primaryKey": "entityId"
  },
  "resolve-migration-note": {
    "objectType": "PymagatamaMigrationNote",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
