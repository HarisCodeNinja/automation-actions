// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { LegalEntity } from "./legal-entity";
import { Currency } from "./currency";

export class BankAccount extends Model< InferAttributes<BankAccount>, InferCreationAttributes<BankAccount>> {

declare bankAccountId: CreationOptional<string>;
declare legalEntityId: ForeignKey<LegalEntity['legalEntityId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare accountNumber: string;
declare bankName: string;
declare accountType: string;
declare currentBalance: number;
declare isActive: boolean;
declare bicSwift: CreationOptional<string>;
declare iban: CreationOptional<string>;
declare openingDate: Date;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeBankAccount(sequelize: Sequelize) {
	BankAccount.init({
			bankAccountId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			legalEntityId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			currencyId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			accountNumber: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: true
				},
			bankName: {
				type: DataTypes.STRING,
				allowNull: false
				},
			accountType: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Checking'
				},
			currentBalance: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			isActive: {
				type: DataTypes.BOOLEAN,
				allowNull: false,
				defaultValue: true
				},
			bicSwift: {
				type: DataTypes.STRING,
				allowNull: true
				},
			iban: {
				type: DataTypes.STRING,
				allowNull: true
				},
			openingDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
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
			{ name: 'bank_accounts_bankname_idx', fields: ['bank_name'], unique: false }, 
			{ name: 'u_bank_accounts_accountnumber_idx', fields: ['account_number'], unique: true }, 
			{ name: 'bank_accounts_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'bank_accounts_legalentityid_idx', fields: ['legal_entity_id'], unique: false }],
			tableName: 'bank_accounts',
			 sequelize
		})
}

export function establishRelationsBankAccount() {
	  BankAccount.belongsTo(LegalEntity, {
    foreignKey: 'legalEntityId',
    as: 'legalEntity',
  });
  BankAccount.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });

	}