import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGovernorPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appliesToRisk: {
      displayName: 'AppliesToRisk';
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
    gateLevel: {
      displayName: 'GateLevel';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    taskId: {
      displayName: 'TaskId';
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
   * Modifies a governor policy's gate level or activation status, affecting future task gating decisions.
   */
  export interface Params {
    readonly appliesToRisk: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies a governor policy's gate level or activation status, affecting future task gating decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies a governor policy's gate level or activation status, affecting future task gating decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appliesToRisk
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGovernorPolicy extends ActionDefinition<updateGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGovernorPolicy';
    description: "Modifies a governor policy's gate level or activation status, affecting future task gating decisions.";
    displayName: 'Update Governor Policy';
    modifiedEntities: {
      GovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.update-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-governor-policy';

    signatures: updateGovernorPolicy.Signatures;
  };
  apiName: 'updateGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'update-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGovernorPolicy: updateGovernorPolicy = {
  apiName: 'updateGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'update-governor-policy',
  osdkMetadata: $osdkMetadata,
};
