// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";

export class LegalEntity extends Model< InferAttributes<LegalEntity>, InferCreationAttributes<LegalEntity>> {

declare legalEntityId: CreationOptional<string>;
declare entityName: string;
declare country: string;
declare taxId: CreationOptional<string>;
declare address: CreationOptional<string>;
declare contactPerson: CreationOptional<string>;
declare contactEmail: CreationOptional<string>;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeLegalEntity(sequelize: Sequelize) {
	LegalEntity.init({
			legalEntityId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			entityName: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: true
				},
			country: {
				type: DataTypes.STRING,
				allowNull: false
				},
			taxId: {
				type: DataTypes.STRING,
				allowNull: true,
				unique: true
				},
			address: {
				type: DataTypes.TEXT,
				allowNull: true
				},
			contactPerson: {
				type: DataTypes.STRING,
				allowNull: true
				},
			contactEmail: {
				type: DataTypes.STRING,
				allowNull: true
				},
			createdAt: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			updatedAt: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
		},
		{
			underscored: true,
			indexes: [
			{ name: 'u_legal_entities_taxid_idx', fields: ['tax_id'], unique: true }, 
			{ name: 'legal_entities_country_idx', fields: ['country'], unique: false }, 
			{ name: 'u_legal_entities_entityname_idx', fields: ['entity_name'], unique: true }],
			tableName: 'legal_entities',
			 sequelize
		})
}