import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateGuestCheckIn {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutTimestamp: {
      displayName: 'CheckOutTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureConsentGranted: {
      displayName: 'DisclosureConsentGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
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
    guestName: {
      displayName: 'GuestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roomNumber: {
      displayName: 'RoomNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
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
   * Creates a new guest stay record and triggers the robot to begin luggage handling and key-card dispensing preparation.
   */
  export interface Params {
    readonly checkId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureConsentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestName: ActionParam.PrimitiveType<'string'>;

    readonly roomNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly stayId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new guest stay record and triggers the robot to begin luggage handling and key-card dispensing preparation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateGuestCheckIn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateGuestCheckIn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new guest stay record and triggers the robot to begin luggage handling and key-card dispensing preparation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [disclosureConsentGranted]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestName
 * @param {ActionParam.PrimitiveType<"string">} [roomNumber]
 * @param {ActionParam.PrimitiveType<"string">} stayId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateGuestCheckIn extends ActionDefinition<initiateGuestCheckIn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateGuestCheckIn';
    description: 'Creates a new guest stay record and triggers the robot to begin luggage handling and key-card dispensing preparation.';
    displayName: 'Initiate Guest Check-In';
    modifiedEntities: {
      GuestStayRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateGuestCheckIn.ParamsDefinition;
    rid: 'ri.action.initiate-guest-check-in';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-guest-check-in';

    signatures: initiateGuestCheckIn.Signatures;
  };
  apiName: 'initiateGuestCheckIn';
  type: 'action';
  unsanitizedApiName: 'initiate-guest-check-in';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateGuestCheckIn: initiateGuestCheckIn = {
  apiName: 'initiateGuestCheckIn',
  type: 'action',
  unsanitizedApiName: 'initiate-guest-check-in',
  osdkMetadata: $osdkMetadata,
};
