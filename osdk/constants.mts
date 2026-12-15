export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4224" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hotelreceptionisco4224" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4224" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hotel Reception Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent hotel receptionist practice where a check-in-assist robot performs luggage handling and key-card dispensing under a governor-gated actor model, with guest-service" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hotel-reception-isco-4224-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GuestStayRecord": "stayId",
  "LuggageHandlingTask": "taskId",
  "KeyCardDispenseEvent": "dispenseId",
  "ReceptionGovernorPolicy": "policyId",
  "AuditLedgerEntry": "entryId",
  "ReservationSecurityCheck": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-guest-check-in": {
    "objectType": "GuestStayRecord",
    "primaryKey": "stayId"
  },
  "dispatch-luggage-robot": {
    "objectType": "LuggageHandlingTask",
    "primaryKey": "taskId"
  },
  "approve-governor-override": {
    "objectType": "ReceptionGovernorPolicy",
    "primaryKey": "policyId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "perform-reservation-security-check": {
    "objectType": "ReservationSecurityCheck",
    "primaryKey": "checkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
