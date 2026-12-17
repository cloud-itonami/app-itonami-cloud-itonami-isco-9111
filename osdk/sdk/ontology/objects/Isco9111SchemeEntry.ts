import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Isco9111ConceptNode } from './Isco9111ConceptNode.js';
import type { Isco9111Receipt } from './Isco9111Receipt.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { BunruiTaikeiScheme } from './BunruiTaikeiScheme.js';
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

export namespace Isco9111SchemeEntry {
  export type PropertyKeys =
    | 'canonicalParentScheme'
    | 'canonicalTargetId'
    | 'codebookDigest'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'revisionLabel'
    | 'schemeCode'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalScheme: $SingleLinkAccessor<BunruiTaikeiScheme>;
    readonly conceptNodes: Isco9111ConceptNode.ObjectSet;
    readonly persistenceReceipts: Isco9111Receipt.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalParentScheme'
     */
    readonly canonicalParentScheme: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CodebookDigest'
     */
    readonly codebookDigest: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionLabel'
     */
    readonly revisionLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeCode'
     */
    readonly schemeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<Isco9111SchemeEntry, Isco9111SchemeEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco9111SchemeEntry.Props = keyof Isco9111SchemeEntry.Props,
  > = $Osdk.Instance<Isco9111SchemeEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco9111SchemeEntry.Props = keyof Isco9111SchemeEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Isco9111SchemeEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Isco9111SchemeEntry';
  primaryKeyApiName: 'schemeEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Isco9111SchemeEntry.ObjectSet;
    props: Isco9111SchemeEntry.Props;
    linksType: Isco9111SchemeEntry.Links;
    strictProps: Isco9111SchemeEntry.StrictProps;
    requiredProps: 'schemeEntryId';
    apiName: 'Isco9111SchemeEntry';
    description: 'Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-9111).';
    displayName: 'ISCO-9111 Scheme Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      canonicalScheme: $ObjectMetadata.Link<BunruiTaikeiScheme, false>;
      conceptNodes: $ObjectMetadata.Link<Isco9111ConceptNode, true>;
      persistenceReceipts: $ObjectMetadata.Link<Isco9111Receipt, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'schemeEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalParentScheme'
       */
      canonicalParentScheme: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CodebookDigest'
       */
      codebookDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionLabel'
       */
      revisionLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeCode'
       */
      schemeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.Isco9111SchemeEntry';
    status: 'ACTIVE';
    titleProperty: 'schemeEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const Isco9111SchemeEntry = {
  type: 'object',
  apiName: 'Isco9111SchemeEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'schemeEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Isco9111SchemeEntry',
  },
} satisfies Isco9111SchemeEntry & { internalDoNotUseMetadata: { rid: string } } as Isco9111SchemeEntry;
