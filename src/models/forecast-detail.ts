// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { ForecastScenario } from "./forecast-scenario";
import { BankAccount } from "./bank-account";
import { Currency } from "./currency";

export class ForecastDetail extends Model< InferAttributes<ForecastDetail>, InferCreationAttributes<ForecastDetail>> {

declare forecastDetailId: CreationOptional<string>;
declare forecastScenarioId: ForeignKey<ForecastScenario['forecastScenarioId']>;
declare bankAccountId: ForeignKey<BankAccount['bankAccountId']>;
declare currencyId: ForeignKey<Currency['currencyId']>;
declare forecastDate: Date;
declare forecastedAmount: number;
declare forecastCategory: string;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeForecastDetail(sequelize: Sequelize) {
	ForecastDetail.init({
			forecastDetailId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			forecastScenarioId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			bankAccountId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			currencyId: {
				type: DataTypes.UUID,
				allowNull: false
				},
			forecastDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			forecastedAmount: {
				type: DataTypes.FLOAT,
				allowNull: false,
				defaultValue: 0
				},
			forecastCategory: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Operating'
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
			{ name: 'forecast_details_forecastcategory_idx', fields: ['forecast_category'], unique: false }, 
			{ name: 'forecast_details_forecastdate_idx', fields: ['forecast_date'], unique: false }, 
			{ name: 'forecast_details_currencyid_idx', fields: ['currency_id'], unique: false }, 
			{ name: 'forecast_details_bankaccountid_idx', fields: ['bank_account_id'], unique: false }, 
			{ name: 'forecast_details_forecastscenarioid_idx', fields: ['forecast_scenario_id'], unique: false }],
			tableName: 'forecast_details',
			 sequelize
		})
}

export function establishRelationsForecastDetail() {
	  ForecastDetail.belongsTo(ForecastScenario, {
    foreignKey: 'forecastScenarioId',
    as: 'forecastScenario',
  });
  ForecastDetail.belongsTo(BankAccount, {
    foreignKey: 'bankAccountId',
    as: 'bankAccount',
  });
  ForecastDetail.belongsTo(Currency, {
    foreignKey: 'currencyId',
    as: 'currency',
  });

	}