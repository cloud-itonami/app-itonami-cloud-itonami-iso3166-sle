import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cacRegistrationNumber: {
      displayName: 'CacRegistrationNumber';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evaluationId: {
      displayName: 'EvaluationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nraTinNumber: {
      displayName: 'NraTinNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officialName: {
      displayName: 'OfficialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Registers a new public-sector entity with NPPA, validating CAC registration number and NRA TIN against statutory requirements under the Companies Act 2009 and Public Procurement Ac
   */
  export interface Params {
    readonly cacRegistrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nraTinNumber: ActionParam.PrimitiveType<'string'>;

    readonly officialName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new public-sector entity with NPPA, validating CAC registration number and NRA TIN against statutory requirements under the Companies Act 2009 and Public Procurement Ac
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new public-sector entity with NPPA, validating CAC registration number and NRA TIN against statutory requirements under the Companies Act 2009 and Public Procurement Ac
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cacRegistrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evaluationId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} nraTinNumber
 * @param {ActionParam.PrimitiveType<"string">} officialName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementEntity extends ActionDefinition<registerProcurementEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementEntity';
    description: 'Registers a new public-sector entity with NPPA, validating CAC registration number and NRA TIN against statutory requirements under the Companies Act 2009 and Public Procurement Ac';
    displayName: 'Register Procurement Entity';
    modifiedEntities: {
      ProcurementEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementEntity.ParamsDefinition;
    rid: 'ri.action.register-procurement-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-entity';

    signatures: registerProcurementEntity.Signatures;
  };
  apiName: 'registerProcurementEntity';
  type: 'action';
  unsanitizedApiName: 'register-procurement-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementEntity: registerProcurementEntity = {
  apiName: 'registerProcurementEntity',
  type: 'action',
  unsanitizedApiName: 'register-procurement-entity',
  osdkMetadata: $osdkMetadata,
};
