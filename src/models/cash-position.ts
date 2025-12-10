// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { BankAccount } from "./bank-account";
import { Currency } from "./currency";

export class CashPosition extends Model< InferAttributes<CashPosition>, InferCreationAttributes<CashPosition>> {

declare cashPositionId: CreationOptional<string>;
declare bankAccountId: ForeignKey<BankAccount['bankAccountId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare positionDate: Date;
declare openingBalance: number;
declare totalDeposit: number;
declare totalWithdrawal: number;
declare closingBalance: number;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeCashPosition(sequelize: Sequelize) {
	CashPosition.init({
			cashPositionId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			bankAccountId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			currencyId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			positionDate: {
				type: DataTypes.DATE,
				allowNull: false,
				unique: true,
				defaultValue: DataTypes.NOW
				},
			openingBalance: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			totalDeposit: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			totalWithdrawal: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			closingBalance: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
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
			{ name: 'u_cash_positions_positiondate_idx', fields: ['position_date'], unique: true }, 
			{ name: 'cash_positions_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'cash_positions_bankaccountid_idx', fields: ['bank_account_id'], unique: false }],
			tableName: 'cash_positions',
			 sequelize
		})
}

export function establishRelationsCashPosition() {
	  CashPosition.belongsTo(BankAccount, {
    foreignKey: 'bankAccountId',
    as: 'bankAccount',
  });
  CashPosition.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });

	}