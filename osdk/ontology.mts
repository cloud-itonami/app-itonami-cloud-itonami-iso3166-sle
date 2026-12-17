import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementEntity = defineObject({
  apiName: "ProcurementEntity",
  displayName: "Procurement Entity",
  pluralDisplayName: "Procurement Entitys",
  description: "A registered public-sector entity in Sierra Leone that initiates or participates in public procurement under the Public Procurement Act 2016.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officialName: str(),
    cacRegistrationNumber: str(),
    nraTinNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    evaluationId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public procurement lifecycle as defined by the Public Procurement Regulations 2020.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseCode: str(),
    phaseName: str(),
    regulatoryReference: str(),
    startDate: ts(),
    endDate: ts(),
    entityId: str(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBidEvaluationRecord = defineObject({
  apiName: "BidEvaluationRecord",
  displayName: "Bid Evaluation Record",
  pluralDisplayName: "Bid Evaluation Records",
  description: "An evaluation record for a specific bid submitted during a procurement process, including margin-of-preference determination under Section 36 / Regulation 75.",
  primaryKeyPropertyApiName: "evaluationId",
  titlePropertyApiName: "evaluationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evaluationId: str(),
    bidderEntityId: str(),
    baseScore: dbl(),
    marginOfPreferenceRate: dbl(),
    adjustedScore: dbl(),
    eligibilityDetermination: bool(),
    evaluationTimestamp: ts(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A discrete legal provision from Sierra Leone statutes relevant to market-entry compliance, including the Public Procurement Act 2016, Companies Act 2009, and Public Procurement Reg",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    statuteName: str(),
    sectionNumber: str(),
    provisionText: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "The governance actor responsible for enforcing market-entry compliance rules across procurement phases and bid evaluations in Sierra Leone.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    iso3166Code: str(),
    enforcementScope: str(),
    lastEnforcementTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFactRecord = defineObject({
  apiName: "CultureFactRecord",
  displayName: "Culture Fact Record",
  pluralDisplayName: "Culture Fact Records",
  description: "A cultural or contextual fact record used to inform market-entry compliance decisions specific to Sierra Leone's regulatory and social environment.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factCategory: str(),
    factDescription: str(),
    sourceAuthority: str(),
    confidenceLevel: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcurementEntityParticipatesInPhase = defineLink({
  apiName: "procurementEntityParticipatesInPhase",
  one: {
    object: objProcurementEntity,
    metadata: {
      apiName: "participatingPhases",
      displayName: "participatingPhases",
      pluralDisplayName: "participatingPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "participatingEntities",
      displayName: "participatingEntities",
      pluralDisplayName: "participatingEntities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBidEvaluationBelongsToEntity = defineLink({
  apiName: "bidEvaluationBelongsToEntity",
  one: {
    object: objBidEvaluationRecord,
    metadata: {
      apiName: "evaluationRecords",
      displayName: "evaluationRecords",
      pluralDisplayName: "evaluationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEntity,
    metadata: {
      apiName: "evaluatedEntity",
      displayName: "evaluatedEntity",
      pluralDisplayName: "evaluatedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "evaluationId",
});

export const linkStatuteProvisionGovernsPhase = defineLink({
  apiName: "statuteProvisionGovernsPhase",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "governedPhase",
      displayName: "governedPhase",
      pluralDisplayName: "governedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkComplianceGovernorOverseesEntity = defineLink({
  apiName: "complianceGovernorOverseesEntity",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "overseenEntities",
      displayName: "overseenEntities",
      pluralDisplayName: "overseenEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementEntity,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkCultureFactInformsEvaluation = defineLink({
  apiName: "cultureFactInformsEvaluation",
  one: {
    object: objCultureFactRecord,
    metadata: {
      apiName: "informingFacts",
      displayName: "informingFacts",
      pluralDisplayName: "informingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBidEvaluationRecord,
    metadata: {
      apiName: "informedEvaluation",
      displayName: "informedEvaluation",
      pluralDisplayName: "informedEvaluation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const actionRegisterProcurementEntity = defineCreateObjectAction({
  objectType: objProcurementEntity,
  apiName: "register-procurement-entity",
  displayName: "Register Procurement Entity",
  description: "Registers a new public-sector entity with NPPA, validating CAC registration number and NRA TIN against statutory requirements under the Companies Act 2009 and Public Procurement Ac",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialName: reqStr(),
    cacRegistrationNumber: reqStr(),
    nraTinNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateBidMarginPreference = defineCreateObjectAction({
  objectType: objBidEvaluationRecord,
  apiName: "evaluate-bid-margin-preference",
  displayName: "Evaluate Bid Margin of Preference",
  description: "Applies the regulatory-band-bounded (5-12%) margin-of-preference rate under Public Procurement Act 2016 Section 36 / Regulations 2020 Regulation 75, performing multi-factor eligibi",
  status: "active",
  parameterConfiguration: {
    evaluationId: reqStr(),
    bidderEntityId: reqStr(),
    baseScore: reqDbl(),
    marginOfPreferenceRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activates or reactivates a compliance governor instance for Sierra Leone market-entry enforcement, setting the enforcement scope and initializing the audit ledger.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    iso3166Code: reqStr(),
    enforcementScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "validate-statute-provision",
  displayName: "Validate Statute Provision",
  description: "Validates a statute provision against the current version of the referenced statute or regulation, flagging amendments and updating the effective date.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    statuteName: reqStr(),
    sectionNumber: reqStr(),
    provisionText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCultureFact = defineCreateObjectAction({
  objectType: objCultureFactRecord,
  apiName: "update-culture-fact",
  displayName: "Update Culture Fact",
  description: "Updates or adds a cultural/contextual fact record used in market-entry compliance decision-making, recalculating confidence levels and propagating changes to linked bid evaluations",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factCategory: reqStr(),
    factDescription: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
