import { Routes } from '@angular/router';
import { AddingNgoComponent } from './features/ngos/pages/add-ngo/adding-ngo.component';
import { SendMessageComponent } from './features/ngos/pages/ngo-notifications/send-message.component';
import { BodyComponent } from './features/ngos/pages/ngo_dashboard/ngo_dashboard';
import { SearchaccountComponent } from './features/users/pages/account-search/searchaccount.component';
import { VerifyaccountComponent } from './features/users/pages/account-verification/verifyaccount.component';
import { CampaignCardComponent } from './features/ngos/pages/campaign-card/campaign-card.component';
import { DonationsComponent } from './features/ngos/pages/ngo-donations/donations.component';
import { ViewcampaignsComponent } from './features/ngos/pages/ngo-campaigns/viewcampaigns.component';
import { UserRegistrationComponent } from './features/users/pages/user-registration/user-registration.component';
import { LoginComponent } from './features/users/pages/user-login/user-login.component';
import { PaymentsComponent } from './features/users/pages/payments/payments.component';
import { CampaignFormComponent } from './features/ngos/pages/add-campaigns/addcampaigns.component';
import { AdminDashboardComponent } from './features/admin/pages/admin-dashboard/admin-dashboard.component';
import { AdminStatsComponent } from './features/admin/pages/admin-stats/admin-stats.component';
import { AdminUsersComponent } from './features/admin/pages/users/users.component';
import { AdminCampaignsComponent } from './features/admin/pages/campaigns/campaigns.component';
import { NgosComponent } from './features/admin/pages/ngos/ngos.component';
import { AddBeneficiariesComponent } from './features/ngos/pages/add-beneficiaries/add-beneficiaries.component';
import { DocumentUploadComponent } from './features/ngos/pages/document-upload/document-upload.component';
import { UserFavoriteNgosComponent } from './features/users/pages/user-favorite-ngos/user-favorite-ngos.component';
import { UserDonationsComponent } from './features/users/pages/user-donations/user-donations.component';
import { AuthMainComponent } from './features/users/pages/auth-main/auth-main.component';
import { CampaignDetailsComponent } from './features/ngos/pages/campaign-details/campaign-details.component';
import { authGuard } from './core/guards/auth/auth.guard';
import { CampaignReportsComponent } from './features/admin/pages/campaign-reports/campaign-reports.component';
import { CampaignDetailCardComponent } from './features/ngos/pages/campaign-detail-card/campaign-detail-card.component';
// import { TransactionComponent } from './features/ngos/pages/ngo-donors/ngo-donors';
import { FraudDetectComponent } from './features/admin/pages/fraud-detect/fraud-detect.component';
import { DocumentApproveComponent } from './features/admin/pages/document-approve/document-approve.component';
import { MyDocumentsComponent } from './features/ngos/pages/ngo-documents/ngo-documents.component';
import { NgoDocumentsComponent } from './features/admin/pages/ngo-documents/ngo-documents.component';
import { DonorsComponent } from './features/ngos/pages/donors/donors.component';
import { NgoAnalyticsComponent } from './features/ngos/pages/ngo-analytics/ngo-analytics.component';
import { AdminLoginComponent } from './features/admin/pages/admin-login/admin-login.component';
import { NgoDetailComponent } from './features/ngos/pages/ngo-detail/ngo-detail.component';
import { NgoMediaComponent } from './features/ngos/pages/ngo-media/ngo-media.component';
import { NgoCampaignsComponent } from './features/ngos/pages/campaigns/campaigns.component';
import { CampaignDonorsComponent } from './features/ngos/pages/campaign-donors/campaign-donors.component';
import { NgoSettingsComponent } from './features/ngos/pages/profilesection/profilesection.component';
import { ManagementComponent } from './features/admin/pages/management/management.component';
import { OperationsComponent } from './features/admin/pages/operations/operations.component';
import { InsightsComponent } from './features/admin/pages/insights/insights.component';
import { MainPage } from './features/users/pages/main-page-1/main-page.component';
import { AboutComponent } from './features/users/pages/about/about.component';
import { BeneficiariesComponent } from './features/users/pages/ngos/beneficiaries.component';
import { DonationReceiptsComponent } from './features/users/pages/donation-receipts/donation-receipts.component';
import { FavoriteNgosComponent } from './features/users/pages/favorite-ngos/favorite-ngos.component';
import { DonorCampaignsComponent } from './features/users/pages/campaigns/campaigns.component';
// import { BeneficairiesComponent } from './features/users/pages/beneficairies/beneficairies.component';
import { PageNotFoundComponent } from './features/users/pages/page-not-found/page-not-found.component';
import { UsersprofileComponent } from './features/users/pages/user-profile/user-profile.component';
import { NgoProfileComponent } from './features/ngos/pages/ngo-profile/profile.component';
import { RecurringDonorsComponent } from './features/ngos/pages/recurring-donors/recurring-donors.component';
import { ImpactComponent } from './features/users/pages/impact/impact.component';
import { ReportsPageComponent } from './features/admin/pages/reports-page/reports-page.component';
import { MissionComponent } from './features/users/pages/mission/mission.component';
import { OtpLoginComponent } from './features/users/pages/otp-login/otplogin.component';

export const routes: Routes = [
  {
    path: '',
    component: MainPage,
  },
  { path: 'admin-login', component: AdminLoginComponent },
  { path: 'about', component: AboutComponent },
  { path: 'beneficiaries', component: BeneficiariesComponent },
  { path: 'receipts', component: DonationReceiptsComponent },
  { path: 'ngo-detail', component: NgoDetailComponent },
  { path: 'favorites', component: FavoriteNgosComponent },
  { path: 'camapignn', component: DonorCampaignsComponent },
  { path: 'impact', component: ImpactComponent },
  { path: 'mission', component: MissionComponent },
  {
    path: 'auth',
    component: AuthMainComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: UserRegistrationComponent },
        { path: 'otplogin', component:OtpLoginComponent },

    ],
  },
  { path: 'search', component: SearchaccountComponent },
  { path: 'verify', component: VerifyaccountComponent },
  { path: 'campaigns', component: CampaignCardComponent },
  {
    path: 'ngos',
    component: BodyComponent,
    canActivate: [authGuard],
    children: [
      { path: 'addcampaign', component: CampaignFormComponent },
      { path: '', component: NgoAnalyticsComponent },
      { path: 'notification', component: SendMessageComponent },
      { path: 'donations', component: DonationsComponent },
      { path: 'campaigns', component: ViewcampaignsComponent },
      { path: 'benefit', component: AddBeneficiariesComponent },
      { path: 'uploads', component: DocumentUploadComponent },
      { path: 'details', component: CampaignDetailCardComponent },
      // { path: 'transactions', component: TransactionComponent },
      { path: 'mydocuments', component: MyDocumentsComponent },
      { path: 'donors', component: DonorsComponent },
      { path: 'analytics', component: NgoAnalyticsComponent },
      { path: 'profile', component: UsersprofileComponent },
      { path: 'media', component: NgoMediaComponent },
      { path: 'campaignss', component: NgoCampaignsComponent },
      { path: 'campaigndonations', component: CampaignDonorsComponent },
      { path: 'myprofile', component: NgoSettingsComponent },
      { path: 'topdonors', component: RecurringDonorsComponent },
      {path:'ngoprofile',component:NgoProfileComponent}
    ],
  },
  {
    path: 'admin',
    // canActivate: [authGuard],

    component: AdminDashboardComponent,

    children: [
      { path: '', component: AdminStatsComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'campaigns', component: AdminCampaignsComponent },
      { path: 'ngos', component: NgosComponent },
      { path: 'reports', component: CampaignReportsComponent },
      { path: 'fraud', component: FraudDetectComponent },
      { path: 'documents', component: DocumentApproveComponent },
      { path: 'ngodocuments', component: NgoDocumentsComponent },
      { path: 'reports-page', component: ReportsPageComponent },

      {
        path: 'management',
        component: ManagementComponent,
        children: [
          { path: '', component: NgosComponent },
          { path: 'users', component: AdminUsersComponent },
          { path: 'ngos', component: NgosComponent },
          { path: 'campaigns', component: AdminCampaignsComponent },
        ],
      },

      { path: 'operations', component: OperationsComponent },
      { path: 'insights', component: InsightsComponent },
    ],
  },
  { path: 'payments', component: PaymentsComponent },
  { path: 'regsterngo', component: AddingNgoComponent },
  { path: 'details', component: CampaignDetailsComponent },
  { path: 'profile', component: UsersprofileComponent },
  {path: 'donations',component: UserDonationsComponent},
  {
    path: 'user',
    canActivate: [authGuard],
    children: [
      {
        path: 'favorites',
        component: UserFavoriteNgosComponent,
      },
    ],
  },
  { path: '**', component: PageNotFoundComponent },
];
