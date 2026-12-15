import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshReceiptEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cityName: {
      displayName: 'CityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    countryCode: {
      displayName: 'CountryCode';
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
    districtName: {
      displayName: 'DistrictName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    receiptKey: {
      displayName: 'ReceiptKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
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
   * Update the record count and metadata for a geographic receipt entry after new EigyoRecords have been indexed.
   */
  export interface Params {
    readonly cityName: ActionParam.PrimitiveType<'string'>;

    readonly countryCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly districtName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly receiptKey: ActionParam.PrimitiveType<'string'>;

    readonly recordCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the record count and metadata for a geographic receipt entry after new EigyoRecords have been indexed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshReceiptEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshReceiptEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the record count and metadata for a geographic receipt entry after new EigyoRecords have been indexed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cityName
 * @param {ActionParam.PrimitiveType<"string">} countryCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} districtName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} receiptKey
 * @param {ActionParam.PrimitiveType<"integer">} [recordCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshReceiptEntry extends ActionDefinition<refreshReceiptEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshReceiptEntry';
    description: 'Update the record count and metadata for a geographic receipt entry after new EigyoRecords have been indexed.';
    displayName: 'Refresh Receipt Entry';
    modifiedEntities: {
      ReceiptEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshReceiptEntry.ParamsDefinition;
    rid: 'ri.action.refresh-receipt-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-receipt-entry';

    signatures: refreshReceiptEntry.Signatures;
  };
  apiName: 'refreshReceiptEntry';
  type: 'action';
  unsanitizedApiName: 'refresh-receipt-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshReceiptEntry: refreshReceiptEntry = {
  apiName: 'refreshReceiptEntry',
  type: 'action',
  unsanitizedApiName: 'refresh-receipt-entry',
  osdkMetadata: $osdkMetadata,
};
