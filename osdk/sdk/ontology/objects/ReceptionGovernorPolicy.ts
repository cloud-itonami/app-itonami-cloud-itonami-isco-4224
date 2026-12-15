import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KeyCardDispenseEvent } from './KeyCardDispenseEvent.js';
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

export namespace ReceptionGovernorPolicy {
  export type PropertyKeys =
    | 'activeFrom'
    | 'activeUntil'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'policyId'
    | 'policyName'
    | 'requiresHumanSignOff'
    | 'riskLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly gatedEvents: KeyCardDispenseEvent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveFrom'
     */
    readonly activeFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ActiveUntil'
     */
    readonly activeUntil: $PropType['timestamp'] | undefined;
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
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyName'
     */
    readonly policyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanSignOff'
     */
    readonly requiresHumanSignOff: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskLevel'
     */
    readonly riskLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ReceptionGovernorPolicy, ReceptionGovernorPolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionGovernorPolicy.Props = keyof ReceptionGovernorPolicy.Props,
  > = $Osdk.Instance<ReceptionGovernorPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReceptionGovernorPolicy.Props = keyof ReceptionGovernorPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReceptionGovernorPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReceptionGovernorPolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReceptionGovernorPolicy.ObjectSet;
    props: ReceptionGovernorPolicy.Props;
    linksType: ReceptionGovernorPolicy.Links;
    strictProps: ReceptionGovernorPolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'ReceptionGovernorPolicy';
    description: 'A policy rule enforced by the Hotel Reception Governor to gate robot actions.';
    displayName: 'Reception Governor Policy';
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
      gatedEvents: $ObjectMetadata.Link<KeyCardDispenseEvent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveFrom'
       */
      activeFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ActiveUntil'
       */
      activeUntil: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyName'
       */
      policyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanSignOff'
       */
      requiresHumanSignOff: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskLevel'
       */
      riskLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ReceptionGovernorPolicy';
    status: 'ACTIVE';
    titleProperty: 'policyId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReceptionGovernorPolicy = {
  type: 'object',
  apiName: 'ReceptionGovernorPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReceptionGovernorPolicy',
  },
} satisfies ReceptionGovernorPolicy & { internalDoNotUseMetadata: { rid: string } } as ReceptionGovernorPolicy;
