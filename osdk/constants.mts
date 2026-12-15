export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sle" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.slemarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sle" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sierra Leone Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance in Sierra Leone, covering NPPA procurement registration, CAC company incorporation, NRA tax/TIN validation, and margin-of-preference bid-eva" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sle-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementEntity": "entityId",
  "ProcurementPhase": "phaseId",
  "BidEvaluationRecord": "evaluationId",
  "StatuteProvision": "provisionId",
  "ComplianceGovernor": "governorId",
  "CultureFactRecord": "factId"
} as const;
export const ACTION_BINDINGS = {
  "register-procurement-entity": {
    "objectType": "ProcurementEntity",
    "primaryKey": "entityId"
  },
  "evaluate-bid-margin-preference": {
    "objectType": "BidEvaluationRecord",
    "primaryKey": "evaluationId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "validate-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  },
  "update-culture-fact": {
    "objectType": "CultureFactRecord",
    "primaryKey": "factId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
