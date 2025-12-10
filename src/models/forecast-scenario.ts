// from sequelize model creator 
import {Sequelize, Model, DataTypes, InferAttributes, InferCreationAttributes, CreationOptional, ForeignKey, NonAttribute} from "sequelize";
import { User } from "./user";

export class ForecastScenario extends Model< InferAttributes<ForecastScenario>, InferCreationAttributes<ForecastScenario>> {

declare forecastScenarioId: CreationOptional<string>;
declare scenarioName: string;
declare startDate: Date;
declare endDate: Date;
declare description: CreationOptional<string>;
declare status: string;
declare createdBy: ForeignKey<User['userId']>;
declare finalizedBy: ForeignKey<User['userId']>;
declare finalizedDate: CreationOptional<Date>;
declare createdAt: CreationOptional<Date>;
declare updatedAt: CreationOptional<Date>;
}


export function initializeForecastScenario(sequelize: Sequelize) {
	ForecastScenario.init({
			forecastScenarioId: {
				type: DataTypes.UUID,
				primaryKey: true,
				allowNull: false,
				defaultValue: DataTypes.UUIDV4
				},
			scenarioName: {
				type: DataTypes.STRING,
				allowNull: false,
				unique: true
				},
			startDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			endDate: {
				type: DataTypes.DATE,
				allowNull: false,
				defaultValue: DataTypes.NOW
				},
			description: {
				type: DataTypes.TEXT,
				allowNull: true
				},
			status: {
				type: DataTypes.STRING,
				allowNull: false,
				defaultValue: 'Draft'
				},
			createdBy: {
				type: DataTypes.UUID,
				allowNull: false
				},
			finalizedBy: {
				type: DataTypes.UUID,
				allowNull: true
				},
			finalizedDate: {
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
			{ name: 'forecast_scenarios_finalizedbyid_idx', fields: ['finalized_by'], unique: false }, 
			{ name: 'forecast_scenarios_createdbyid_idx', fields: ['created_by'], unique: false }, 
			{ name: 'forecast_scenarios_status_idx', fields: ['status'], unique: false }, 
			{ name: 'forecast_scenarios_enddate_idx', fields: ['end_date'], unique: false }, 
			{ name: 'forecast_scenarios_startdate_idx', fields: ['start_date'], unique: false }, 
			{ name: 'u_forecast_scenarios_scenarioname_idx', fields: ['scenario_name'], unique: true }],
			tableName: 'forecast_scenarios',
			 sequelize
		})
}

export function establishRelationsForecastScenario() {
	  ForecastScenario.belongsTo(User, {
    foreignKey: 'createdBy',
    as: 'createdBy',
  });
  ForecastScenario.belongsTo(User, {
    foreignKey: 'finalizedBy',
    as: 'finalizedBy',
  });

	}