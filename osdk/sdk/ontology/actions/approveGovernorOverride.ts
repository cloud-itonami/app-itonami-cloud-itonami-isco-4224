import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorOverride {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFrom: {
      displayName: 'ActiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    activeUntil: {
      displayName: 'ActiveUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanSignOff: {
      displayName: 'RequiresHumanSignOff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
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
   * Records human sign-off for a high or safety-critical action that requires governor override authorization.
   */
  export interface Params {
    readonly activeFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly activeUntil?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignOff: ActionParam.PrimitiveType<'boolean'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records human sign-off for a high or safety-critical action that requires governor override authorization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorOverride.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorOverride.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records human sign-off for a high or safety-critical action that requires governor override authorization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [activeUntil]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignOff
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorOverride extends ActionDefinition<approveGovernorOverride.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorOverride';
    description: 'Records human sign-off for a high or safety-critical action that requires governor override authorization.';
    displayName: 'Approve Governor Override';
    modifiedEntities: {
      ReceptionGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorOverride.ParamsDefinition;
    rid: 'ri.action.approve-governor-override';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-override';

    signatures: approveGovernorOverride.Signatures;
  };
  apiName: 'approveGovernorOverride';
  type: 'action';
  unsanitizedApiName: 'approve-governor-override';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorOverride: approveGovernorOverride = {
  apiName: 'approveGovernorOverride',
  type: 'action',
  unsanitizedApiName: 'approve-governor-override',
  osdkMetadata: $osdkMetadata,
};
