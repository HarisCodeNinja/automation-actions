// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { BankAccount } from "./bank-account";
import { Currency } from "./currency";
import { User } from "./user";

export class Transaction extends Model< InferAttributes<Transaction>, InferCreationAttributes<Transaction>> {

declare transactionId: CreationOptional<string>;
declare bankAccountId: ForeignKey<BankAccount['bankAccountId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare transactionType: string;
declare amount: number;
declare transactionDate: Date;
declare description: CreationOptional<string>;
declare referenceNumber: CreationOptional<string>;
declare status: string;
declare relatedTransactionId: ForeignKey<Transaction['transactionId']>;
declare approvedBy: ForeignKey<User['userId']>;
declare approvalDate: CreationOptional<Date>;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeTransaction(sequelize: Sequelize) {
	Transaction.init({
			transactionId: {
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
			transactionType: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Deposit'
				},
			amount: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			transactionDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			description: {
				type: DataTypes.TEXT,
				allowNull: true
				},
			referenceNumber: {
				type: DataTypes.STRING,
				allowNull: true,
				unique: true
				},
			status: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Pending'
				},
			relatedTransactionId: {
				type: DataTypes.UUID,
				allowNull: true
				},
			approvedBy: {
				type: DataTypes.UUID,
				allowNull: true
				},
			approvalDate: {
				type: DataTypes.DATE,
				allowNull: true,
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
			{ name: 'transactions_approvedbyid_idx', fields: ['approved_by'], unique: false }, 
			{ name: 'transactions_relatedtransactionid_idx', fields: ['related_transaction_id'], unique: false }, 
			{ name: 'transactions_status_idx', fields: ['status'], unique: false }, 
			{ name: 'u_transactions_referencenumber_idx', fields: ['reference_number'], unique: true }, 
			{ name: 'transactions_transactiondate_idx', fields: ['transaction_date'], unique: false }, 
			{ name: 'transactions_transactiontype_idx', fields: ['transaction_type'], unique: false }, 
			{ name: 'transactions_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'transactions_bankaccountid_idx', fields: ['bank_account_id'], unique: false }],
			tableName: 'transactions',
			 sequelize
		})
}

export function establishRelationsTransaction() {
	  Transaction.belongsTo(BankAccount, {
    foreignKey: 'bankAccountId',
    as: 'bankAccount',
  });
  Transaction.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });
  Transaction.belongsTo(Transaction, {
    foreignKey: 'relatedTransactionId',
    as: 'relatedTransaction',
  });
  Transaction.belongsTo(User, {
    foreignKey: 'approvedBy',
    as: 'approvedBy',
  });

	}