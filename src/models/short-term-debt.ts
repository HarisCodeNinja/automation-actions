// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { LegalEntity } from "./legal-entity";
import { Currency } from "./currency";

export class ShortTermDebt extends Model< InferAttributes<ShortTermDebt>, InferCreationAttributes<ShortTermDebt>> {

declare debtId: CreationOptional<string>;
declare legalEntityId: ForeignKey<LegalEntity['legalEntityId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare debtType: string;
declare amountBorrowed: number;
declare borrowingDate: Date;
declare repaymentDate: Date;
declare interestRate: CreationOptional<number>;
declare outstandingBalance: number;
declare status: string;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeShortTermDebt(sequelize: Sequelize) {
	ShortTermDebt.init({
			debtId: {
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
			debtType: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Line of Credit'
				},
			amountBorrowed: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			borrowingDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			repaymentDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			interestRate: {
				type: DataTypes.FLOAT,
				allowNull: true,
				defaultValue: 0
				},
			outstandingBalance: {
				type: DataTypes.FLOAT,
				allowNull: false,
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
			{ name: 'short_term_debt_status_idx', fields: ['status'], unique: false }, 
			{ name: 'short_term_debt_repaymentdate_idx', fields: ['repayment_date'], unique: false }, 
			{ name: 'short_term_debt_borrowingdate_idx', fields: ['borrowing_date'], unique: false }, 
			{ name: 'short_term_debt_debttype_idx', fields: ['debt_type'], unique: false }, 
			{ name: 'short_term_debt_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'short_term_debt_legalentityid_idx', fields: ['legal_entity_id'], unique: false }],
			tableName: 'short_term_debt',
			 sequelize
		})
}

export function establishRelationsShortTermDebt() {
	  ShortTermDebt.belongsTo(LegalEntity, {
    foreignKey: 'legalEntityId',
    as: 'legalEntity',
  });
  ShortTermDebt.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });

	}