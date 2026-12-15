import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRobotMaintenance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    model: {
      displayName: 'Model';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    practiceId: {
      displayName: 'PracticeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Records a maintenance event for the robot actor, updating the last-maintenance timestamp and operational status.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly batteryLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenanceAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly model: ActionParam.PrimitiveType<'string'>;

    readonly practiceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a maintenance event for the robot actor, updating the last-maintenance timestamp and operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRobotMaintenance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRobotMaintenance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a maintenance event for the robot actor, updating the last-maintenance timestamp and operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"double">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenanceAt
 * @param {ActionParam.PrimitiveType<"string">} model
 * @param {ActionParam.PrimitiveType<"string">} [practiceId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRobotMaintenance extends ActionDefinition<flagRobotMaintenance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRobotMaintenance';
    description: 'Records a maintenance event for the robot actor, updating the last-maintenance timestamp and operational status.';
    displayName: 'Flag Robot Maintenance';
    modifiedEntities: {
      RobotActor: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRobotMaintenance.ParamsDefinition;
    rid: 'ri.action.flag-robot-maintenance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-robot-maintenance';

    signatures: flagRobotMaintenance.Signatures;
  };
  apiName: 'flagRobotMaintenance';
  type: 'action';
  unsanitizedApiName: 'flag-robot-maintenance';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRobotMaintenance: flagRobotMaintenance = {
  apiName: 'flagRobotMaintenance',
  type: 'action',
  unsanitizedApiName: 'flag-robot-maintenance',
  osdkMetadata: $osdkMetadata,
};
