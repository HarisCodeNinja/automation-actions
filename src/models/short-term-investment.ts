// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { LegalEntity } from "./legal-entity";
import { Currency } from "./currency";

export class ShortTermInvestment extends Model< InferAttributes<ShortTermInvestment>, InferCreationAttributes<ShortTermInvestment>> {

declare investmentId: CreationOptional<string>;
declare legalEntityId: ForeignKey<LegalEntity['legalEntityId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare investmentType: string;
declare amountInvested: number;
declare investmentDate: Date;
declare maturityDate: Date;
declare interestRate: CreationOptional<number>;
declare expectedReturn: CreationOptional<number>;
declare status: string;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeShortTermInvestment(sequelize: Sequelize) {
	ShortTermInvestment.init({
			investmentId: {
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
			investmentType: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Money Market Fund'
				},
			amountInvested: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			investmentDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			maturityDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			interestRate: {
				type: DataTypes.FLOAT,
				allowNull: true,
				defaultValue: 0
				},
			expectedReturn: {
				type: DataTypes.FLOAT,
				allowNull: true,
				defaultValue: 0
				},
			status: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Active'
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
			{ name: 'short_term_investments_status_idx', fields: ['status'], unique: false }, 
			{ name: 'short_term_investments_maturitydate_idx', fields: ['maturity_date'], unique: false }, 
			{ name: 'short_term_investments_investmentdate_idx', fields: ['investment_date'], unique: false }, 
			{ name: 'short_term_investments_investmenttype_idx', fields: ['investment_type'], unique: false }, 
			{ name: 'short_term_investments_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'short_term_investments_legalentityid_idx', fields: ['legal_entity_id'], unique: false }],
			tableName: 'short_term_investments',
			 sequelize
		})
}

export function establishRelationsShortTermInvestment() {
	  ShortTermInvestment.belongsTo(LegalEntity, {
    foreignKey: 'legalEntityId',
    as: 'legalEntity',
  });
  ShortTermInvestment.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });

	}