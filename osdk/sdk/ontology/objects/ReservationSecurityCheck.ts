import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GuestStayRecord } from './GuestStayRecord.js';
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

export namespace ReservationSecurityCheck {
  export type PropertyKeys =
    | 'checkedAt'
    | 'checkId'
    | 'checkResult'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'guestStayId'
    | 'overrideAuthorized'
    | 'overrideAuthorizedBy'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly securityChecks: GuestStayRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckResult'
     */
    readonly checkResult: $PropType['string'] | undefined;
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
     *   display name: 'GuestStayId'
     */
    readonly guestStayId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OverrideAuthorized'
     */
    readonly overrideAuthorized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OverrideAuthorizedBy'
     */
    readonly overrideAuthorizedBy: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ReservationSecurityCheck, ReservationSecurityCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReservationSecurityCheck.Props = keyof ReservationSecurityCheck.Props,
  > = $Osdk.Instance<ReservationSecurityCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReservationSecurityCheck.Props = keyof ReservationSecurityCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReservationSecurityCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReservationSecurityCheck';
  primaryKeyApiName: 'checkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReservationSecurityCheck.ObjectSet;
    props: ReservationSecurityCheck.Props;
    linksType: ReservationSecurityCheck.Links;
    strictProps: ReservationSecurityCheck.StrictProps;
    requiredProps: 'checkId';
    apiName: 'ReservationSecurityCheck';
    description: 'A security verification performed on a reservation before guest check-in or key-card dispensing.';
    displayName: 'Reservation Security Check';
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
      securityChecks: $ObjectMetadata.Link<GuestStayRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckResult'
       */
      checkResult: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GuestStayId'
       */
      guestStayId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OverrideAuthorized'
       */
      overrideAuthorized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OverrideAuthorizedBy'
       */
      overrideAuthorizedBy: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ReservationSecurityCheck';
    status: 'ACTIVE';
    titleProperty: 'checkId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReservationSecurityCheck = {
  type: 'object',
  apiName: 'ReservationSecurityCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReservationSecurityCheck',
  },
} satisfies ReservationSecurityCheck & { internalDoNotUseMetadata: { rid: string } } as ReservationSecurityCheck;
