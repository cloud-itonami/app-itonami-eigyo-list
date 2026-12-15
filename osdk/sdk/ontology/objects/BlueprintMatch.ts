import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EigyoRecord } from './EigyoRecord.js';
import type { CellDefinition } from './CellDefinition.js';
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

export namespace BlueprintMatch {
  export type PropertyKeys =
    | 'blueprintId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'matchedAt'
    | 'matchId'
    | 'matchScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly matchedRecord: $SingleLinkAccessor<EigyoRecord>;
    readonly processingCells: CellDefinition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintId'
     */
    readonly blueprintId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatchedAt'
     */
    readonly matchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatchId'
     */
    readonly matchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MatchScore'
     */
    readonly matchScore: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BlueprintMatch, BlueprintMatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BlueprintMatch.Props = keyof BlueprintMatch.Props,
  > = $Osdk.Instance<BlueprintMatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BlueprintMatch.Props = keyof BlueprintMatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BlueprintMatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BlueprintMatch';
  primaryKeyApiName: 'matchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BlueprintMatch.ObjectSet;
    props: BlueprintMatch.Props;
    linksType: BlueprintMatch.Links;
    strictProps: BlueprintMatch.StrictProps;
    requiredProps: 'matchId';
    apiName: 'BlueprintMatch';
    description: 'A record of how an EigyoRecord aligns with a cloud-itonami blueprint, indicating relevance and match confidence.';
    displayName: 'Blueprint Match';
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
      matchedRecord: $ObjectMetadata.Link<EigyoRecord, false>;
      processingCells: $ObjectMetadata.Link<CellDefinition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'matchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintId'
       */
      blueprintId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatchedAt'
       */
      matchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatchId'
       */
      matchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatchScore'
       */
      matchScore: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.BlueprintMatch';
    status: 'ACTIVE';
    titleProperty: 'matchId';
    type: 'object';
    visibility: undefined;
  };
}

export const BlueprintMatch = {
  type: 'object',
  apiName: 'BlueprintMatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'matchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BlueprintMatch',
  },
} satisfies BlueprintMatch & { internalDoNotUseMetadata: { rid: string } } as BlueprintMatch;
