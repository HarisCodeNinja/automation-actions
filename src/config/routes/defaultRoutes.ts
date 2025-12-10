import { RouteConfig } from '../../util/routeConfig';
import { LookupRoutes } from '../../modules/look-ups/router';
import { AuditTrailRoutes } from '../../modules/audit-trail/router';
import { BankAccountRoutes } from '../../modules/bank-account/router';
import { CashPositionRoutes } from '../../modules/cash-position/router';
import { CurrencyRoutes } from '../../modules/currency/router';
import { ForecastDetailRoutes } from '../../modules/forecast-detail/router';
import { ForecastScenarioRoutes } from '../../modules/forecast-scenario/router';
import { LegalEntityRoutes } from '../../modules/legal-entity/router';
import { ShortTermDebtRoutes } from '../../modules/short-term-debt/router';
import { ShortTermInvestmentRoutes } from '../../modules/short-term-investment/router';
import { TransactionRoutes } from '../../modules/transaction/router';
import { UserRoutes } from '../../modules/user/router';
import { UserAuthRoutes } from '../../modules/user-auth/router';


export const defaultRoutes: RouteConfig[] = [
{ path: '/look-ups', tags: ['api', 'Look Ups'], routes: LookupRoutes },
{ path: '/audit-trails', tags: ['api', 'Audit Trail'], routes: AuditTrailRoutes },
{ path: '/bank-accounts', tags: ['api', 'Bank Account'], routes: BankAccountRoutes },
{ path: '/cash-positions', tags: ['api', 'Cash Position'], routes: CashPositionRoutes },
{ path: '/currencies', tags: ['api', 'Currency'], routes: CurrencyRoutes },
{ path: '/forecast-details', tags: ['api', 'Forecast Detail'], routes: ForecastDetailRoutes },
{ path: '/forecast-scenarios', tags: ['api', 'Forecast Scenario'], routes: ForecastScenarioRoutes },
{ path: '/legal-entities', tags: ['api', 'Legal Entity'], routes: LegalEntityRoutes },
{ path: '/short-term-debts', tags: ['api', 'Short Term Debt'], routes: ShortTermDebtRoutes },
{ path: '/short-term-investments', tags: ['api', 'Short Term Investment'], routes: ShortTermInvestmentRoutes },
{ path: '/transactions', tags: ['api', 'Transaction'], routes: TransactionRoutes },
{ path: '/users', tags: ['api', 'User'], routes: UserRoutes },
{ path: '/users-auth', tags: ['api', 'User Auth'], routes: UserAuthRoutes },
];