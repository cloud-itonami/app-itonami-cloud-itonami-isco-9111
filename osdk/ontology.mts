import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9111 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCleaningSession = defineObject({
  apiName: "CleaningSession",
  displayName: "Cleaning Session",
  pluralDisplayName: "Cleaning Sessions",
  description: "A single domestic cleaning engagement performed by the cleaning-assist robot under governor oversight.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    status: str(),
    areaSquareMeters: dbl(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningTask = defineObject({
  apiName: "CleaningTask",
  displayName: "Cleaning Task",
  pluralDisplayName: "Cleaning Tasks",
  description: "An individual task within a cleaning session, such as vacuuming a room or wiping a surface.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    riskLevel: str(),
    requiresSignOff: bool(),
    completedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A rule in the Domestic Cleaning Governor that gates or approves robot actions based on risk and context.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    gateLevel: str(),
    appliesToRisk: str(),
    isActive: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "An immutable audit entry recording a completed cleaning session for the practice's own ledger.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    sessionId: str(),
    totalDurationMinutes: int(),
    signedOffBy: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActor = defineObject({
  apiName: "RobotActor",
  displayName: "Robot Actor",
  pluralDisplayName: "Robot Actors",
  description: "The cleaning-assist robot entity that proposes and executes physical cleaning actions under governor gating.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    model: str(),
    batteryLevel: dbl(),
    lastMaintenanceAt: ts(),
    isOperational: bool(),
    sessionId: str(),
    practiceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeProfile = defineObject({
  apiName: "PracticeProfile",
  displayName: "Practice Profile",
  pluralDisplayName: "Practice Profiles",
  description: "The independent domestic cleaning practice entity that owns the service, records, and governance configuration.",
  primaryKeyPropertyApiName: "practiceId",
  titlePropertyApiName: "practiceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    practiceId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionContainsTask = defineLink({
  apiName: "sessionContainsTask",
  one: {
    object: objCleaningSession,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningTask,
    metadata: {
      apiName: "parentSession",
      displayName: "parentSession",
      pluralDisplayName: "parentSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkTaskGatedByPolicy = defineLink({
  apiName: "taskGatedByPolicy",
  one: {
    object: objCleaningTask,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkSessionExecutedByRobot = defineLink({
  apiName: "sessionExecutedByRobot",
  one: {
    object: objCleaningSession,
    metadata: {
      apiName: "executedSessions",
      displayName: "executedSessions",
      pluralDisplayName: "executedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActor,
    metadata: {
      apiName: "executingRobot",
      displayName: "executingRobot",
      pluralDisplayName: "executingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionDocumentedByRecord = defineLink({
  apiName: "sessionDocumentedByRecord",
  one: {
    object: objCleaningSession,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceRecord,
    metadata: {
      apiName: "documentedSession",
      displayName: "documentedSession",
      pluralDisplayName: "documentedSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkPracticeOwnsRobot = defineLink({
  apiName: "practiceOwnsRobot",
  one: {
    object: objPracticeProfile,
    metadata: {
      apiName: "ownedRobots",
      displayName: "ownedRobots",
      pluralDisplayName: "ownedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotActor,
    metadata: {
      apiName: "owningPractice",
      displayName: "owningPractice",
      pluralDisplayName: "owningPractice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "practiceId",
});

export const actionStartCleaningSession = defineCreateObjectAction({
  objectType: objCleaningSession,
  apiName: "start-cleaning-session",
  displayName: "Start Cleaning Session",
  description: "Initiates a new cleaning session, assigning a robot actor and verifying governor policy compliance before dispatch.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveHighRiskTask = defineCreateObjectAction({
  objectType: objCleaningTask,
  apiName: "approve-high-risk-task",
  displayName: "Approve High-Risk Task",
  description: "Records human sign-off for a high or safety-critical task requiring governor approval before robot execution.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    riskLevel: reqStr(),
    requiresSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCleaningTask = defineCreateObjectAction({
  objectType: objCleaningTask,
  apiName: "complete-cleaning-task",
  displayName: "Complete Cleaning Task",
  description: "Marks a task as completed with a timestamp, updating the parent session's progress.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    riskLevel: reqStr(),
    requiresSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionWriteServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "write-service-record",
  displayName: "Write Service Record",
  description: "Appends an immutable audit entry to the practice's service ledger upon session completion.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    sessionId: reqStr(),
    totalDurationMinutes: reqInt(),
    signedOffBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Modifies a governor policy's gate level or activation status, affecting future task gating decisions.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    gateLevel: reqStr(),
    appliesToRisk: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRobotMaintenance = defineCreateObjectAction({
  objectType: objRobotActor,
  apiName: "flag-robot-maintenance",
  displayName: "Flag Robot Maintenance",
  description: "Records a maintenance event for the robot actor, updating the last-maintenance timestamp and operational status.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    model: reqStr(),
    batteryLevel: reqDbl(),
    lastMaintenanceAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
