import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EigyoRecord } from './EigyoRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ReceiptEntry {
  export type PropertyKeys =
    | 'cityName'
    | 'countryCode'
    | 'createdAt'
    | 'districtName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'receiptKey'
    | 'recordCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly receiptEntry: $SingleLinkAccessor<EigyoRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CityName'
     */
    readonly cityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CountryCode'
     */
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DistrictName'
     */
    readonly districtName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptKey'
     */
    readonly receiptKey: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecordCount'
     */
    readonly recordCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ReceiptEntry, ReceiptEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceiptEntry.Props = keyof ReceiptEntry.Props,
  > = $Osdk.Instance<ReceiptEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceiptEntry.Props = keyof ReceiptEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceiptEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceiptEntry';
  primaryKeyApiName: 'receiptKey';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceiptEntry.ObjectSet;
    props: ReceiptEntry.Props;
    linksType: ReceiptEntry.Links;
    strictProps: ReceiptEntry.StrictProps;
    requiredProps: 'receiptKey';
    apiName: 'ReceiptEntry';
    description: 'A geographic receipt record keyed by ISO 3166-1 alpha-2 country code and city/district, used to organize the global directory by location.';
    displayName: 'Receipt Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      receiptEntry: $ObjectMetadata.Link<EigyoRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'receiptKey';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CityName'
       */
      cityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountryCode'
       */
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DistrictName'
       */
      districtName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptKey'
       */
      receiptKey: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordCount'
       */
      recordCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ReceiptEntry';
    status: 'ACTIVE';
    titleProperty: 'receiptKey';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceiptEntry = {
  type: 'object',
  apiName: 'ReceiptEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'receiptKey',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceiptEntry',
  },
} satisfies ReceiptEntry & { internalDoNotUseMetadata: { rid: string } } as ReceiptEntry;
