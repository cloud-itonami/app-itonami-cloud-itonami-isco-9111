export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9111" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-911-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.domesticcleaningpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9111" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-9111 Domestic Cleaning Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent domestic cleaning practice where a cleaning-assist robot performs vacuuming and surface-cleaning tasks under a governor-gated actor, maintaining its own service an" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/domestic-cleaning-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CleaningSession": "sessionId",
  "CleaningTask": "taskId",
  "GovernorPolicy": "policyId",
  "ServiceRecord": "recordId",
  "RobotActor": "actorId",
  "PracticeProfile": "practiceId"
} as const;
export const ACTION_BINDINGS = {
  "start-cleaning-session": {
    "objectType": "CleaningSession",
    "primaryKey": "sessionId"
  },
  "approve-high-risk-task": {
    "objectType": "CleaningTask",
    "primaryKey": "taskId"
  },
  "complete-cleaning-task": {
    "objectType": "CleaningTask",
    "primaryKey": "taskId"
  },
  "write-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "recordId"
  },
  "update-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "policyId"
  },
  "flag-robot-maintenance": {
    "objectType": "RobotActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
