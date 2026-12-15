import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performReservationSecurityCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkId: {
      displayName: 'CheckId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkResult: {
      displayName: 'CheckResult';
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
    guestStayId: {
      displayName: 'GuestStayId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overrideAuthorized: {
      displayName: 'OverrideAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overrideAuthorizedBy: {
      displayName: 'OverrideAuthorizedBy';
      multiplicity: false;
      nullable: true;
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
   * Executes a security verification on a reservation before allowing check-in or key-card dispensing.
   */
  export interface Params {
    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkId: ActionParam.PrimitiveType<'string'>;

    readonly checkResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestStayId: ActionParam.PrimitiveType<'string'>;

    readonly overrideAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overrideAuthorizedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a security verification on a reservation before allowing check-in or key-card dispensing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performReservationSecurityCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performReservationSecurityCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a security verification on a reservation before allowing check-in or key-card dispensing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"string">} checkId
 * @param {ActionParam.PrimitiveType<"string">} checkResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestStayId
 * @param {ActionParam.PrimitiveType<"boolean">} [overrideAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} [overrideAuthorizedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performReservationSecurityCheck extends ActionDefinition<performReservationSecurityCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performReservationSecurityCheck';
    description: 'Executes a security verification on a reservation before allowing check-in or key-card dispensing.';
    displayName: 'Perform Reservation Security Check';
    modifiedEntities: {
      ReservationSecurityCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: performReservationSecurityCheck.ParamsDefinition;
    rid: 'ri.action.perform-reservation-security-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-reservation-security-check';

    signatures: performReservationSecurityCheck.Signatures;
  };
  apiName: 'performReservationSecurityCheck';
  type: 'action';
  unsanitizedApiName: 'perform-reservation-security-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const performReservationSecurityCheck: performReservationSecurityCheck = {
  apiName: 'performReservationSecurityCheck',
  type: 'action',
  unsanitizedApiName: 'perform-reservation-security-check',
  osdkMetadata: $osdkMetadata,
};
