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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4224 under ADR-2608130100 and ADR-0093.",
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

export const objGuestStayRecord = defineObject({
  apiName: "GuestStayRecord",
  displayName: "Guest Stay Record",
  pluralDisplayName: "Guest Stay Records",
  description: "A record of a guest's stay at the hotel reception, including check-in, check-out, and disclosure events.",
  primaryKeyPropertyApiName: "stayId",
  titlePropertyApiName: "stayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stayId: str(),
    guestName: str(),
    checkInTimestamp: ts(),
    checkOutTimestamp: ts(),
    roomNumber: str(),
    disclosureConsentGranted: bool(),
    entryId: str(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLuggageHandlingTask = defineObject({
  apiName: "LuggageHandlingTask",
  displayName: "Luggage Handling Task",
  pluralDisplayName: "Luggage Handling Tasks",
  description: "A task assigned to the check-in-assist robot for handling guest luggage.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    guestStayId: str(),
    status: str(),
    weightKg: dbl(),
    dispatchedAt: ts(),
    completedAt: ts(),
    stayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKeyCardDispenseEvent = defineObject({
  apiName: "KeyCardDispenseEvent",
  displayName: "Key Card Dispense Event",
  pluralDisplayName: "Key Card Dispense Events",
  description: "An event recording the dispensing of a room key card by the check-in-assist robot.",
  primaryKeyPropertyApiName: "dispenseId",
  titlePropertyApiName: "dispenseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispenseId: str(),
    guestStayId: str(),
    roomNumber: str(),
    dispensedAt: ts(),
    robotOperatorId: str(),
    governorApproved: bool(),
    stayId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceptionGovernorPolicy = defineObject({
  apiName: "ReceptionGovernorPolicy",
  displayName: "Reception Governor Policy",
  pluralDisplayName: "Reception Governor Policys",
  description: "A policy rule enforced by the Hotel Reception Governor to gate robot actions.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    riskLevel: str(),
    requiresHumanSignOff: bool(),
    activeFrom: ts(),
    activeUntil: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the audit ledger recording governance decisions and robot actions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    governorDecision: str(),
    recordedAt: ts(),
    tamperEvidenced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservationSecurityCheck = defineObject({
  apiName: "ReservationSecurityCheck",
  displayName: "Reservation Security Check",
  pluralDisplayName: "Reservation Security Checks",
  description: "A security verification performed on a reservation before guest check-in or key-card dispensing.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    guestStayId: str(),
    checkResult: str(),
    checkedAt: ts(),
    overrideAuthorized: bool(),
    overrideAuthorizedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGuestStayHasLuggageTask = defineLink({
  apiName: "guestStayHasLuggageTask",
  one: {
    object: objGuestStayRecord,
    metadata: {
      apiName: "luggageTasks",
      displayName: "luggageTasks",
      pluralDisplayName: "luggageTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLuggageHandlingTask,
    metadata: {
      apiName: "guestStay",
      displayName: "guestStay",
      pluralDisplayName: "guestStay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkGuestStayHasKeyCardEvent = defineLink({
  apiName: "guestStayHasKeyCardEvent",
  one: {
    object: objGuestStayRecord,
    metadata: {
      apiName: "keyCardEvents",
      displayName: "keyCardEvents",
      pluralDisplayName: "keyCardEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyCardDispenseEvent,
    metadata: {
      apiName: "guestStay",
      displayName: "guestStay",
      pluralDisplayName: "guestStay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkGovernorPolicyGatesKeyCardEvent = defineLink({
  apiName: "governorPolicyGatesKeyCardEvent",
  one: {
    object: objReceptionGovernorPolicy,
    metadata: {
      apiName: "gatedEvents",
      displayName: "gatedEvents",
      pluralDisplayName: "gatedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKeyCardDispenseEvent,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkAuditEntryReferencesGuestStay = defineLink({
  apiName: "auditEntryReferencesGuestStay",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "referencedStays",
      displayName: "referencedStays",
      pluralDisplayName: "referencedStays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestStayRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkReservationCheckBelongsToStay = defineLink({
  apiName: "reservationCheckBelongsToStay",
  one: {
    object: objReservationSecurityCheck,
    metadata: {
      apiName: "securityChecks",
      displayName: "securityChecks",
      pluralDisplayName: "securityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuestStayRecord,
    metadata: {
      apiName: "guestStay",
      displayName: "guestStay",
      pluralDisplayName: "guestStay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const actionInitiateGuestCheckIn = defineCreateObjectAction({
  objectType: objGuestStayRecord,
  apiName: "initiate-guest-check-in",
  displayName: "Initiate Guest Check-In",
  description: "Creates a new guest stay record and triggers the robot to begin luggage handling and key-card dispensing preparation.",
  status: "active",
  parameterConfiguration: {
    stayId: reqStr(),
    guestName: reqStr(),
    checkInTimestamp: reqTs(),
    checkOutTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLuggageRobot = defineCreateObjectAction({
  objectType: objLuggageHandlingTask,
  apiName: "dispatch-luggage-robot",
  displayName: "Dispatch Luggage Robot",
  description: "Assigns a pending luggage handling task to the check-in-assist robot for execution under governor gating.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    guestStayId: reqStr(),
    status: reqStr(),
    weightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorOverride = defineCreateObjectAction({
  objectType: objReceptionGovernorPolicy,
  apiName: "approve-governor-override",
  displayName: "Approve Governor Override",
  description: "Records human sign-off for a high or safety-critical action that requires governor override authorization.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    riskLevel: reqStr(),
    requiresHumanSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable tamper-evident entry to the audit ledger for a governance decision or robot action.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformReservationSecurityCheck = defineCreateObjectAction({
  objectType: objReservationSecurityCheck,
  apiName: "perform-reservation-security-check",
  displayName: "Perform Reservation Security Check",
  description: "Executes a security verification on a reservation before allowing check-in or key-card dispensing.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    guestStayId: reqStr(),
    checkResult: reqStr(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
