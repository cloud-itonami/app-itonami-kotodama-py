import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rollbackAlembicMigration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliedTimestamp: {
      displayName: 'AppliedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReversible: {
      displayName: 'IsReversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationMessage: {
      displayName: 'MigrationMessage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionId: {
      displayName: 'RevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks an AlembicMigration as rolled back and reverts the schema version, only if isReversible is true.
   */
  export interface Params {
    readonly appliedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationMessage: ActionParam.PrimitiveType<'string'>;

    readonly revisionId: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an AlembicMigration as rolled back and reverts the schema version, only if isReversible is true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rollbackAlembicMigration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rollbackAlembicMigration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an AlembicMigration as rolled back and reverts the schema version, only if isReversible is true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} appliedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversible]
 * @param {ActionParam.PrimitiveType<"string">} migrationMessage
 * @param {ActionParam.PrimitiveType<"string">} revisionId
 * @param {ActionParam.PrimitiveType<"integer">} [schemaVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rollbackAlembicMigration extends ActionDefinition<rollbackAlembicMigration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rollbackAlembicMigration';
    description: 'Marks an AlembicMigration as rolled back and reverts the schema version, only if isReversible is true.';
    displayName: 'Rollback Alembic Migration';
    modifiedEntities: {
      AlembicMigration: {
        created: true;
        modified: false;
      };
    };
    parameters: rollbackAlembicMigration.ParamsDefinition;
    rid: 'ri.action.rollback-alembic-migration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rollback-alembic-migration';

    signatures: rollbackAlembicMigration.Signatures;
  };
  apiName: 'rollbackAlembicMigration';
  type: 'action';
  unsanitizedApiName: 'rollback-alembic-migration';
  osdkMetadata: typeof $osdkMetadata;
}

export const rollbackAlembicMigration: rollbackAlembicMigration = {
  apiName: 'rollbackAlembicMigration',
  type: 'action',
  unsanitizedApiName: 'rollback-alembic-migration',
  osdkMetadata: $osdkMetadata,
};
