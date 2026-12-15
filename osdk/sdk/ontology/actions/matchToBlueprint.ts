import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace matchToBlueprint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: true;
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    matchedAt: {
      displayName: 'MatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matchId: {
      displayName: 'MatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matchScore: {
      displayName: 'MatchScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Compute a blueprint match between an EigyoRecord and a cloud-itonami blueprint, producing a scored alignment record.
   */
  export interface Params {
    readonly blueprintId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly matchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matchId: ActionParam.PrimitiveType<'string'>;

    readonly matchScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute a blueprint match between an EigyoRecord and a cloud-itonami blueprint, producing a scored alignment record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: matchToBlueprint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<matchToBlueprint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute a blueprint match between an EigyoRecord and a cloud-itonami blueprint, producing a scored alignment record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConfirmed
 * @param {ActionParam.PrimitiveType<"timestamp">} [matchedAt]
 * @param {ActionParam.PrimitiveType<"string">} matchId
 * @param {ActionParam.PrimitiveType<"double">} matchScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface matchToBlueprint extends ActionDefinition<matchToBlueprint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'matchToBlueprint';
    description: 'Compute a blueprint match between an EigyoRecord and a cloud-itonami blueprint, producing a scored alignment record.';
    displayName: 'Match to Blueprint';
    modifiedEntities: {
      BlueprintMatch: {
        created: true;
        modified: false;
      };
    };
    parameters: matchToBlueprint.ParamsDefinition;
    rid: 'ri.action.match-to-blueprint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'match-to-blueprint';

    signatures: matchToBlueprint.Signatures;
  };
  apiName: 'matchToBlueprint';
  type: 'action';
  unsanitizedApiName: 'match-to-blueprint';
  osdkMetadata: typeof $osdkMetadata;
}

export const matchToBlueprint: matchToBlueprint = {
  apiName: 'matchToBlueprint',
  type: 'action',
  unsanitizedApiName: 'match-to-blueprint',
  osdkMetadata: $osdkMetadata,
};
