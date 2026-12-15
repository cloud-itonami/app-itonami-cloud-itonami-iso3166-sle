import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateBidMarginPreference {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjustedScore: {
      displayName: 'AdjustedScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    baseScore: {
      displayName: 'BaseScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    bidderEntityId: {
      displayName: 'BidderEntityId';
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
    eligibilityDetermination: {
      displayName: 'EligibilityDetermination';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    marginOfPreferenceRate: {
      displayName: 'MarginOfPreferenceRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Applies the regulatory-band-bounded (5-12%) margin-of-preference rate under Public Procurement Act 2016 Section 36 / Regulations 2020 Regulation 75, performing multi-factor eligibi
   */
  export interface Params {
    readonly adjustedScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly baseScore: ActionParam.PrimitiveType<'double'>;

    readonly bidderEntityId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibilityDetermination?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly evaluationId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly marginOfPreferenceRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies the regulatory-band-bounded (5-12%) margin-of-preference rate under Public Procurement Act 2016 Section 36 / Regulations 2020 Regulation 75, performing multi-factor eligibi
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateBidMarginPreference.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateBidMarginPreference.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies the regulatory-band-bounded (5-12%) margin-of-preference rate under Public Procurement Act 2016 Section 36 / Regulations 2020 Regulation 75, performing multi-factor eligibi
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [adjustedScore]
 * @param {ActionParam.PrimitiveType<"double">} baseScore
 * @param {ActionParam.PrimitiveType<"string">} bidderEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [eligibilityDetermination]
 * @param {ActionParam.PrimitiveType<"string">} evaluationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [factId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} marginOfPreferenceRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateBidMarginPreference extends ActionDefinition<evaluateBidMarginPreference.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateBidMarginPreference';
    description: 'Applies the regulatory-band-bounded (5-12%) margin-of-preference rate under Public Procurement Act 2016 Section 36 / Regulations 2020 Regulation 75, performing multi-factor eligibi';
    displayName: 'Evaluate Bid Margin of Preference';
    modifiedEntities: {
      BidEvaluationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateBidMarginPreference.ParamsDefinition;
    rid: 'ri.action.evaluate-bid-margin-preference';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-bid-margin-preference';

    signatures: evaluateBidMarginPreference.Signatures;
  };
  apiName: 'evaluateBidMarginPreference';
  type: 'action';
  unsanitizedApiName: 'evaluate-bid-margin-preference';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateBidMarginPreference: evaluateBidMarginPreference = {
  apiName: 'evaluateBidMarginPreference',
  type: 'action',
  unsanitizedApiName: 'evaluate-bid-margin-preference',
  osdkMetadata: $osdkMetadata,
};
