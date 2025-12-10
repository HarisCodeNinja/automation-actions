// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";

export class Currency extends Model< InferAttributes<Currency>, InferCreationAttributes<Currency>> {

declare currencyId: CreationOptional<string>;
declare currencyCode: string;
declare currencyName: string;
declare symbol: CreationOptional<string>;
declare exchangeRateToBase: number;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeCurrency(sequelize: Sequelize) {
	Currency.init({
			currencyId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			currencyCode: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: true
				},
			currencyName: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: true
				},
			symbol: {
				type: DataTypes.STRING,
				allowNull: true
				},
			exchangeRateToBase: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 1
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
			{ name: 'u_currencies_currencycode_idx', fields: ['currency_code'], unique: true }],
			tableName: 'currencies',
			 sequelize
		})
}