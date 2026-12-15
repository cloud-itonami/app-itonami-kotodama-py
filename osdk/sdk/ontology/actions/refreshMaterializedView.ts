import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshMaterializedView {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastRefreshed: {
      displayName: 'LastRefreshed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    refreshIntervalSeconds: {
      displayName: 'RefreshIntervalSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    rowEstimate: {
      displayName: 'RowEstimate';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceModel: {
      displayName: 'SourceModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    viewName: {
      displayName: 'ViewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Forces a refresh of the MaterializedView and updates the lastRefreshed timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRefreshed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly refreshIntervalSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly rowEstimate?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Forces a refresh of the MaterializedView and updates the lastRefreshed timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshMaterializedView.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshMaterializedView.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Forces a refresh of the MaterializedView and updates the lastRefreshed timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshed]
 * @param {ActionParam.PrimitiveType<"integer">} refreshIntervalSeconds
 * @param {ActionParam.PrimitiveType<"integer">} [rowEstimate]
 * @param {ActionParam.PrimitiveType<"string">} sourceModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewName
 */
export interface refreshMaterializedView extends ActionDefinition<refreshMaterializedView.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshMaterializedView';
    description: 'Forces a refresh of the MaterializedView and updates the lastRefreshed timestamp.';
    displayName: 'Refresh Materialized View';
    modifiedEntities: {
      MaterializedView: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshMaterializedView.ParamsDefinition;
    rid: 'ri.action.refresh-materialized-view';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-materialized-view';

    signatures: refreshMaterializedView.Signatures;
  };
  apiName: 'refreshMaterializedView';
  type: 'action';
  unsanitizedApiName: 'refresh-materialized-view';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshMaterializedView: refreshMaterializedView = {
  apiName: 'refreshMaterializedView',
  type: 'action',
  unsanitizedApiName: 'refresh-materialized-view',
  osdkMetadata: $osdkMetadata,
};
