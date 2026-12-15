import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LuggageHandlingTask } from './LuggageHandlingTask.js';
import type { KeyCardDispenseEvent } from './KeyCardDispenseEvent.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { ReservationSecurityCheck } from './ReservationSecurityCheck.js';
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

export namespace GuestStayRecord {
  export type PropertyKeys =
    | 'checkId'
    | 'checkInTimestamp'
    | 'checkOutTimestamp'
    | 'createdAt'
    | 'disclosureConsentGranted'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'guestName'
    | 'roomNumber'
    | 'stayId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly guestStay: $SingleLinkAccessor<ReservationSecurityCheck>;
    readonly keyCardEvents: KeyCardDispenseEvent.ObjectSet;
    readonly luggageTasks: LuggageHandlingTask.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckId'
     */
    readonly checkId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckInTimestamp'
     */
    readonly checkInTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckOutTimestamp'
     */
    readonly checkOutTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureConsentGranted'
     */
    readonly disclosureConsentGranted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'GuestName'
     */
    readonly guestName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoomNumber'
     */
    readonly roomNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StayId'
     */
    readonly stayId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<GuestStayRecord, GuestStayRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestStayRecord.Props = keyof GuestStayRecord.Props,
  > = $Osdk.Instance<GuestStayRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GuestStayRecord.Props = keyof GuestStayRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GuestStayRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GuestStayRecord';
  primaryKeyApiName: 'stayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GuestStayRecord.ObjectSet;
    props: GuestStayRecord.Props;
    linksType: GuestStayRecord.Links;
    strictProps: GuestStayRecord.StrictProps;
    requiredProps: 'stayId';
    apiName: 'GuestStayRecord';
    description: "A record of a guest's stay at the hotel reception, including check-in, check-out, and disclosure events.";
    displayName: 'Guest Stay Record';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      guestStay: $ObjectMetadata.Link<ReservationSecurityCheck, false>;
      keyCardEvents: $ObjectMetadata.Link<KeyCardDispenseEvent, true>;
      luggageTasks: $ObjectMetadata.Link<LuggageHandlingTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stayId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckId'
       */
      checkId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInTimestamp'
       */
      checkInTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckOutTimestamp'
       */
      checkOutTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureConsentGranted'
       */
      disclosureConsentGranted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GuestName'
       */
      guestName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoomNumber'
       */
      roomNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StayId'
       */
      stayId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.GuestStayRecord';
    status: 'ACTIVE';
    titleProperty: 'stayId';
    type: 'object';
    visibility: undefined;
  };
}

export const GuestStayRecord = {
  type: 'object',
  apiName: 'GuestStayRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GuestStayRecord',
  },
} satisfies GuestStayRecord & { internalDoNotUseMetadata: { rid: string } } as GuestStayRecord;
