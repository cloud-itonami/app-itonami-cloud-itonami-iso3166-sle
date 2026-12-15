import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementEntity } from './ProcurementEntity.js';
import type { CultureFactRecord } from './CultureFactRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BidEvaluationRecord {
  export type PropertyKeys =
    | 'adjustedScore'
    | 'baseScore'
    | 'bidderEntityId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibilityDetermination'
    | 'evaluationId'
    | 'evaluationTimestamp'
    | 'executionMode'
    | 'factId'
    | 'governanceStatus'
    | 'marginOfPreferenceRate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluationRecords: ProcurementEntity.ObjectSet;
    readonly informedEvaluation: $SingleLinkAccessor<CultureFactRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdjustedScore'
     */
    readonly adjustedScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BaseScore'
     */
    readonly baseScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BidderEntityId'
     */
    readonly bidderEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibilityDetermination'
     */
    readonly eligibilityDetermination: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationId'
     */
    readonly evaluationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EvaluationTimestamp'
     */
    readonly evaluationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MarginOfPreferenceRate'
     */
    readonly marginOfPreferenceRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BidEvaluationRecord, BidEvaluationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BidEvaluationRecord.Props = keyof BidEvaluationRecord.Props,
  > = $Osdk.Instance<BidEvaluationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BidEvaluationRecord.Props = keyof BidEvaluationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BidEvaluationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BidEvaluationRecord';
  primaryKeyApiName: 'evaluationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BidEvaluationRecord.ObjectSet;
    props: BidEvaluationRecord.Props;
    linksType: BidEvaluationRecord.Links;
    strictProps: BidEvaluationRecord.StrictProps;
    requiredProps: 'evaluationId';
    apiName: 'BidEvaluationRecord';
    description: 'An evaluation record for a specific bid submitted during a procurement process, including margin-of-preference determination under Section 36 / Regulation 75.';
    displayName: 'Bid Evaluation Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluationRecords: $ObjectMetadata.Link<ProcurementEntity, true>;
      informedEvaluation: $ObjectMetadata.Link<CultureFactRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'evaluationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdjustedScore'
       */
      adjustedScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BaseScore'
       */
      baseScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BidderEntityId'
       */
      bidderEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibilityDetermination'
       */
      eligibilityDetermination: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationId'
       */
      evaluationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationTimestamp'
       */
      evaluationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MarginOfPreferenceRate'
       */
      marginOfPreferenceRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BidEvaluationRecord';
    status: 'ACTIVE';
    titleProperty: 'evaluationId';
    type: 'object';
    visibility: undefined;
  };
}

export const BidEvaluationRecord = {
  type: 'object',
  apiName: 'BidEvaluationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evaluationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BidEvaluationRecord',
  },
} satisfies BidEvaluationRecord & { internalDoNotUseMetadata: { rid: string } } as BidEvaluationRecord;
