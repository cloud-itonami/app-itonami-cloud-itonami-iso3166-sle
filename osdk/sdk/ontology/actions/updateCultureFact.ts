import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCultureFact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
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
    factCategory: {
      displayName: 'FactCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factDescription: {
      displayName: 'FactDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: false;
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
   * Updates or adds a cultural/contextual fact record used in market-entry compliance decision-making, recalculating confidence levels and propagating changes to linked bid evaluations
   */
  export interface Params {
    readonly confidenceLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factCategory: ActionParam.PrimitiveType<'string'>;

    readonly factDescription: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates or adds a cultural/contextual fact record used in market-entry compliance decision-making, recalculating confidence levels and propagating changes to linked bid evaluations
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCultureFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCultureFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates or adds a cultural/contextual fact record used in market-entry compliance decision-making, recalculating confidence levels and propagating changes to linked bid evaluations
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factCategory
 * @param {ActionParam.PrimitiveType<"string">} factDescription
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCultureFact extends ActionDefinition<updateCultureFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCultureFact';
    description: 'Updates or adds a cultural/contextual fact record used in market-entry compliance decision-making, recalculating confidence levels and propagating changes to linked bid evaluations';
    displayName: 'Update Culture Fact';
    modifiedEntities: {
      CultureFactRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCultureFact.ParamsDefinition;
    rid: 'ri.action.update-culture-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-culture-fact';

    signatures: updateCultureFact.Signatures;
  };
  apiName: 'updateCultureFact';
  type: 'action';
  unsanitizedApiName: 'update-culture-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCultureFact: updateCultureFact = {
  apiName: 'updateCultureFact',
  type: 'action',
  unsanitizedApiName: 'update-culture-fact',
  osdkMetadata: $osdkMetadata,
};
