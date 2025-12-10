// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { User } from "./user";

export class AuditTrail extends Model< InferAttributes<AuditTrail>, InferCreationAttributes<AuditTrail>> {

declare auditTrailId: CreationOptional<string>;
declare userId: ForeignKey<User['userId']>;
declare actionType: string;
declare tableName: string;
declare recordId: CreationOptional<string>;
declare oldValue: CreationOptional<Object>;
declare newValue: CreationOptional<Object>;
declare timestamp: CreationOptional<Date>;
declare ipAddress: CreationOptional<string>;
}


export function initializeAuditTrail(sequelize: Sequelize) {
	AuditTrail.init({
			auditTrailId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			userId: {
				type: DataTypes.UUID,
				allowNull: true
				},
			actionType: {
				type: DataTypes.STRING,
				allowNull: false
				},
			tableName: {
				type: DataTypes.STRING,
				allowNull: false
				},
			recordId: {
				type: DataTypes.CHAR,
				allowNull: true
				},
			oldValue: {
				type: DataTypes.JSONB,
				allowNull: true
				},
			newValue: {
				type: DataTypes.JSONB,
				allowNull: true
				},
			timestamp: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			ipAddress: {
				type: DataTypes.STRING,
				allowNull: true
				},
		},
		{
			underscored: true,
			indexes: [
			{ name: 'audit_trails_timestamp_idx', fields: ['timestamp'], unique: false }, 
			{ name: 'audit_trails_recordid_idx', fields: ['record_id'], unique: false }, 
			{ name: 'audit_trails_tablename_idx', fields: ['table_name'], unique: false }, 
			{ name: 'audit_trails_actiontype_idx', fields: ['action_type'], unique: false }, 
			{ name: 'audit_trails_userid_idx', fields: ['user_id'], unique: false }],
			tableName: 'audit_trails',
			 sequelize
		})
}

export function establishRelationsAuditTrail() {
	  AuditTrail.belongsTo(User, {
    foreignKey: 'userId',
    as: 'user',
  });

	}