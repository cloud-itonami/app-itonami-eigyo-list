import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEigyoRecord {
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
    hasEmail: {
      displayName: 'HasEmail';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    hasPhone: {
      displayName: 'HasPhone';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    osmUrl: {
      displayName: 'OsmUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    site: {
      displayName: 'Site';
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
  };

  /**
   * Register a new business entity from an OpenStreetMap declaration into the directory, mapping its declared facets to the record schema.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasEmail: ActionParam.PrimitiveType<'boolean'>;

    readonly hasPhone?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly osmUrl: ActionParam.PrimitiveType<'string'>;

    readonly site: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new business entity from an OpenStreetMap declaration into the directory, mapping its declared facets to the record schema.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEigyoRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEigyoRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new business entity from an OpenStreetMap declaration into the directory, mapping its declared facets to the record schema.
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
 * @param {ActionParam.PrimitiveType<"boolean">} hasEmail
 * @param {ActionParam.PrimitiveType<"boolean">} [hasPhone]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} osmUrl
 * @param {ActionParam.PrimitiveType<"string">} site
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEigyoRecord extends ActionDefinition<registerEigyoRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEigyoRecord';
    description: 'Register a new business entity from an OpenStreetMap declaration into the directory, mapping its declared facets to the record schema.';
    displayName: 'Register Eigyo Record';
    modifiedEntities: {
      EigyoRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEigyoRecord.ParamsDefinition;
    rid: 'ri.action.register-eigyo-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-eigyo-record';

    signatures: registerEigyoRecord.Signatures;
  };
  apiName: 'registerEigyoRecord';
  type: 'action';
  unsanitizedApiName: 'register-eigyo-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEigyoRecord: registerEigyoRecord = {
  apiName: 'registerEigyoRecord',
  type: 'action',
  unsanitizedApiName: 'register-eigyo-record',
  osdkMetadata: $osdkMetadata,
};
