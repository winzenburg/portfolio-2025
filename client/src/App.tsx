import {
  Component,
  Suspense,
  lazy,
  useEffect,
  type ComponentType,
  type ReactNode,
} from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Router as WouterRouter } from "wouter";
import { HelmetProvider } from "react-helmet-async";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Work from "./pages/Work";
import HowItWorks from "./pages/HowItWorks";
import Methodology from "./pages/Methodology";
import About from "./pages/About";
import BrandHub from "./pages/BrandHub";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Unsubscribe from "./pages/Unsubscribe";
import Subscribe from "./pages/Subscribe";
import Services from "./pages/Services";
import Assessment from "./pages/Assessment";
import Articles from "./pages/Articles";
import Gallery from "./pages/Gallery";
import Resources from "./pages/Resources";
import ScrollToTop from "./components/ScrollToTop";
import SiteFooter from "./components/SiteFooter";
import { usePageTracking } from "./hooks/usePageTracking";
import { useArticleEngagement } from "./hooks/useArticleEngagement";
import {
  clearChunkReloadGuard,
  isChunkLoadError,
  tryReloadOnceForChunkError,
} from "./lib/chunkLoadRecovery";

const CaseStudySaas = lazy(() => import("./pages/CaseStudySaas"));
const CaseStudyComcast = lazy(() => import("./pages/CaseStudyComcast"));
const CaseStudyCvs = lazy(() => import("./pages/CaseStudyCvs"));
const CaseStudyKinlet = lazy(() => import("./pages/CaseStudyKinlet"));
const CaseStudyFoundpath = lazy(() => import("./pages/CaseStudyFoundpath"));
const CaseStudyCampLuxe = lazy(() => import("./pages/CaseStudyCampLuxe"));
const CaseStudyUndercurrent = lazy(() => import("./pages/CaseStudyUndercurrent"));
const CaseStudyWinzinvest = lazy(() => import("./pages/CaseStudyWinzinvest"));
const CaseStudyCultivate = lazy(() => import("./pages/CaseStudyCultivate"));
const CaseStudyPitneyBowes = lazy(() => import("./pages/CaseStudyPitneyBowes"));

const AIAugmentedWorkflow = lazy(() => import("./pages/articles/AIAugmentedWorkflow"));
const AiPoweredMarketValidation = lazy(() => import("./pages/articles/AiPoweredMarketValidation"));
const AudienceFirstGoToMarket = lazy(() => import("./pages/articles/AudienceFirstGoToMarket"));
const MVPStrategy = lazy(() => import("./pages/articles/MVPStrategy"));
const MonetizationStrategy = lazy(() => import("./pages/articles/MonetizationStrategy"));
const ScalingStrategy = lazy(() => import("./pages/articles/ScalingStrategy"));
const DesignSystem4Weeks = lazy(() => import("./pages/articles/DesignSystem4Weeks"));
const AITechStack = lazy(() => import("./pages/articles/AITechStack"));
const DesignSystemsFail = lazy(() => import("./pages/articles/DesignSystemsFail"));
const EightyPercentFasterCreativesHowWeUseGlifToBatchGenerateAssets = lazy(
  () => import("./pages/articles/EightyPercentFasterCreativesHowWeUseGlifToBatchGenerateAssets"),
);
const FromManualToAutomatedHowWeUseLindyToExecuteValidation = lazy(
  () => import("./pages/articles/FromManualToAutomatedHowWeUseLindyToExecuteValidation"),
);
const NeverShipOutdatedCodeHowWeUseContext7ToQueryLiveDocs = lazy(
  () => import("./pages/articles/NeverShipOutdatedCodeHowWeUseContext7ToQueryLiveDocs"),
);
const TheAiOrchestrationHowToConnectMultipleAiToolsInASystematicWorkflow = lazy(
  () => import("./pages/articles/TheAiOrchestrationHowToConnectMultipleAiToolsInASystematicWorkflow"),
);
const TheAiToolStackCoordinatingSevenAisWithoutChaos = lazy(
  () => import("./pages/articles/TheAiToolStackCoordinatingSevenAisWithoutChaos"),
);
const TheBrandFirstValidationDesigningIdentityBeforeCode = lazy(
  () => import("./pages/articles/TheBrandFirstValidationDesigningIdentityBeforeCode"),
);
const TheCompleteWorkflowDiscoveryToDeploymentIn2025 = lazy(
  () => import("./pages/articles/TheCompleteWorkflowDiscoveryToDeploymentIn2025"),
);
const TheDevQualityAssistantTestPlanningBeforeCode = lazy(
  () => import("./pages/articles/TheDevQualityAssistantTestPlanningBeforeCode"),
);
const TheDocumentationSystemMakingKnowledgeRepeatableAndAuditable = lazy(
  () => import("./pages/articles/TheDocumentationSystemMakingKnowledgeRepeatableAndAuditable"),
);
const TheGamificationThatDoesntManipulateHabitLoopsDoneRight = lazy(
  () => import("./pages/articles/TheGamificationThatDoesntManipulateHabitLoopsDoneRight"),
);
const TheHubAMetaProjectForManagingYourProductPortfolio = lazy(
  () => import("./pages/articles/TheHubAMetaProjectForManagingYourProductPortfolio"),
);
const TheHubEvolutionFromStaticDocsToDecisionDashboard = lazy(
  () => import("./pages/articles/TheHubEvolutionFromStaticDocsToDecisionDashboard"),
);
const TheKillGreenlightRitualStayingRuthlessAboutPortfolioQuality = lazy(
  () => import("./pages/articles/TheKillGreenlightRitualStayingRuthlessAboutPortfolioQuality"),
);
const TheMicroInteractionsAppleStyleMotionThatGuides = lazy(
  () => import("./pages/articles/TheMicroInteractionsAppleStyleMotionThatGuides"),
);
const TheOpenSourceVisionBuildingACommunityAroundProductCreation = lazy(
  () => import("./pages/articles/TheOpenSourceVisionBuildingACommunityAroundProductCreation"),
);
const ThePersonalizationWithPrivacyAdaptiveUxWithConsent = lazy(
  () => import("./pages/articles/ThePersonalizationWithPrivacyAdaptiveUxWithConsent"),
);
const ThePortfolioApproachManagingMultipleBetsKillingFastPrioritizingByExpectedValue = lazy(
  () => import("./pages/articles/ThePortfolioApproachManagingMultipleBetsKillingFastPrioritizingByExpectedValue"),
);
const TheProblemWhyMostSaasStartupsFailBeforeTheyEvenStart = lazy(
  () => import("./pages/articles/TheProblemWhyMostSaasStartupsFailBeforeTheyEvenStart"),
);
const TheResultsWhatWeVeLearnedBuildingThisSystem = lazy(
  () => import("./pages/articles/TheResultsWhatWeVeLearnedBuildingThisSystem"),
);
const TheRuleConsolidationHowWeKept40PlusRulesManageable = lazy(
  () => import("./pages/articles/TheRuleConsolidationHowWeKept40PlusRulesManageable"),
);
const TheRulesAndAgentsSystemMakingTheProcessRepeatable = lazy(
  () => import("./pages/articles/TheRulesAndAgentsSystemMakingTheProcessRepeatable"),
);
const TheSecurityAndBugGateTwoTierCodeReviewForAi = lazy(
  () => import("./pages/articles/TheSecurityAndBugGateTwoTierCodeReviewForAi"),
);
const TheSolutionADualFilterValidationFramework = lazy(
  () => import("./pages/articles/TheSolutionADualFilterValidationFramework"),
);
const TheSupabaseMcpProductionBackendsInMinutes = lazy(
  () => import("./pages/articles/TheSupabaseMcpProductionBackendsInMinutes"),
);
const TheTechnicalStackModernWebStandardsForProductCreationPlatforms = lazy(
  () => import("./pages/articles/TheTechnicalStackModernWebStandardsForProductCreationPlatforms"),
);
const BusinessOperatingSystem = lazy(() => import("./pages/articles/BusinessOperatingSystem"));
const WeeklyRhythm = lazy(() => import("./pages/articles/WeeklyRhythm"));
const RocksNotTasks = lazy(() => import("./pages/articles/RocksNotTasks"));
const DocsAsSystemOfRecord = lazy(() => import("./pages/articles/DocsAsSystemOfRecord"));
const MakerVsManager = lazy(() => import("./pages/articles/MakerVsManager"));
const AICostControl = lazy(() => import("./pages/articles/AICostControl"));
const QualityGatesForAI = lazy(() => import("./pages/articles/QualityGatesForAI"));
const DebuggingAIWorkflows = lazy(() => import("./pages/articles/DebuggingAIWorkflows"));
const AutonomousAICoding = lazy(() => import("./pages/articles/AutonomousAICoding"));
const AICodingEconomics = lazy(() => import("./pages/articles/AICodingEconomics"));
const ChoosingAICodingMode = lazy(() => import("./pages/articles/ChoosingAICodingMode"));
const WritingPRDsForAI = lazy(() => import("./pages/articles/WritingPRDsForAI"));
const SelfValidatingAIAgents = lazy(() => import("./pages/articles/SelfValidatingAIAgents"));
const FreshContextPerIteration = lazy(() => import("./pages/articles/FreshContextPerIteration"));
const CompoundIntelligence = lazy(() => import("./pages/articles/CompoundIntelligence"));
const IntegrationDocsThatWork = lazy(() => import("./pages/articles/IntegrationDocsThatWork"));
const AskingBetterStrategicQuestions = lazy(
  () => import("./pages/articles/AskingBetterStrategicQuestions"),
);
const AIIsntAFeature = lazy(() => import("./pages/articles/AIIsntAFeature"));
const AIUxMaturityLevel3 = lazy(() => import("./pages/articles/AIUxMaturityLevel3"));
const TheInterfaceProblem = lazy(() => import("./pages/articles/TheInterfaceProblem"));
const TheAgentLayerBusinessLayer = lazy(
  () => import("./pages/articles/TheAgentLayerBusinessLayer"),
);
const MapTheWorkBeforeYouAutomate = lazy(
  () => import("./pages/articles/MapTheWorkBeforeYouAutomate"),
);
const TheProductGotCheapTheCustomerDidnt = lazy(
  () => import("./pages/articles/TheProductGotCheapTheCustomerDidnt"),
);
const TheAgentIsTheNewUser = lazy(() => import("./pages/articles/TheAgentIsTheNewUser"));
const WhyAiBuiltProductsDrift = lazy(() => import("./pages/articles/WhyAiBuiltProductsDrift"));
const AskForTheWorstMonth = lazy(() => import("./pages/articles/AskForTheWorstMonth"));
const AutonomyIsEarned = lazy(() => import("./pages/articles/AutonomyIsEarned"));
const WhatDoesOneDecisionCost = lazy(() => import("./pages/articles/WhatDoesOneDecisionCost"));
const AWebsiteIsALivingProduct = lazy(() => import("./pages/articles/AWebsiteIsALivingProduct"));
const Pulse20261228 = lazy(() => import("./pages/pulse/2026-12-28"));
const Pulse20261221 = lazy(() => import("./pages/pulse/2026-12-21"));
const Pulse20261214 = lazy(() => import("./pages/pulse/2026-12-14"));
const Pulse20261207 = lazy(() => import("./pages/pulse/2026-12-07"));
const Pulse20261123 = lazy(() => import("./pages/pulse/2026-11-23"));
const Pulse20261116 = lazy(() => import("./pages/pulse/2026-11-16"));
const Pulse20261109 = lazy(() => import("./pages/pulse/2026-11-09"));
const Pulse20261102 = lazy(() => import("./pages/pulse/2026-11-02"));
const Pulse20261026 = lazy(() => import("./pages/pulse/2026-10-26"));
const Pulse20261019 = lazy(() => import("./pages/pulse/2026-10-19"));
const Pulse20261012 = lazy(() => import("./pages/pulse/2026-10-12"));
const Pulse20261005 = lazy(() => import("./pages/pulse/2026-10-05"));
const Pulse20260928 = lazy(() => import("./pages/pulse/2026-09-28"));
const Pulse20260921 = lazy(() => import("./pages/pulse/2026-09-21"));
const Pulse20260914 = lazy(() => import("./pages/pulse/2026-09-14"));
const Pulse20260828 = lazy(() => import("./pages/pulse/2026-08-28"));
const PulseIndex = lazy(() => import("./pages/pulse/PulseIndex"));
const PulseTextIssue = lazy(() => import("./pages/pulse/PulseTextIssue"));

function PageTracker() {
  usePageTracking();
  useArticleEngagement();
  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-muted-foreground text-sm">Loading…</div>
    </div>
  );
}

type ChunkBoundaryState = { failed: boolean; reloading: boolean };

class LazyChunkErrorBoundary extends Component<
  { children: ReactNode },
  ChunkBoundaryState
> {
  state: ChunkBoundaryState = { failed: false, reloading: false };

  static getDerivedStateFromError(error: Error): ChunkBoundaryState {
    if (isChunkLoadError(error)) {
      return { failed: true, reloading: true };
    }
    throw error;
  }

  componentDidCatch(error: Error) {
    if (!isChunkLoadError(error)) {
      return;
    }
    if (tryReloadOnceForChunkError()) {
      return;
    }
    this.setState({ failed: true, reloading: false });
  }

  render() {
    if (this.state.failed && this.state.reloading) {
      return <RouteFallback />;
    }
    if (this.state.failed) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center px-6">
          <div className="text-center max-w-md">
            <p className="text-foreground font-semibold mb-2">
              This page needs a refresh
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              A newer version of the site is available. Reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function LazyRouteSuccess({ children }: { children: ReactNode }) {
  useEffect(() => {
    clearChunkReloadGuard();
  }, []);
  return children;
}

function LazyRoute({ component: RouteComponent }: { component: ComponentType }) {
  return (
    <LazyChunkErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <LazyRouteSuccess>
          <RouteComponent />
        </LazyRouteSuccess>
      </Suspense>
    </LazyChunkErrorBoundary>
  );
}

function Router() {
  // Omit base="/" - wouter joins base+href and turns "/articles" into "//articles".
  return (
    <WouterRouter>
      <PageTracker />
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work" component={Work} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/methodology" component={Methodology} />
        <Route path="/about" component={About} />
        <Route path="/brand-hub" component={BrandHub} />
        <Route path="/consulting" component={Services} />
        <Route path="/services" component={Services} />
        <Route path="/assessment" component={Assessment} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/articles" component={Articles} />
        <Route path="/resources" component={Resources} />
        <Route path="/articles/ai-augmented-workflow">
          {() => <LazyRoute component={AIAugmentedWorkflow} />}
        </Route>
        <Route path="/articles/ai-powered-market-validation">
          {() => <LazyRoute component={AiPoweredMarketValidation} />}
        </Route>
        <Route path="/articles/audience-first-go-to-market">
          {() => <LazyRoute component={AudienceFirstGoToMarket} />}
        </Route>
        <Route path="/articles/mvp-strategy">
          {() => <LazyRoute component={MVPStrategy} />}
        </Route>
        <Route path="/articles/monetization-strategy">
          {() => <LazyRoute component={MonetizationStrategy} />}
        </Route>
        <Route path="/articles/scaling-strategy">
          {() => <LazyRoute component={ScalingStrategy} />}
        </Route>
        <Route path="/articles/design-system-4-weeks">
          {() => <LazyRoute component={DesignSystem4Weeks} />}
        </Route>
        <Route path="/articles/ai-tech-stack">
          {() => <LazyRoute component={AITechStack} />}
        </Route>
        <Route path="/articles/design-systems-fail">
          {() => <LazyRoute component={DesignSystemsFail} />}
        </Route>
        <Route path="/articles/glif-batch-creatives">
          {() => <LazyRoute component={EightyPercentFasterCreativesHowWeUseGlifToBatchGenerateAssets} />}
        </Route>
        <Route path="/articles/lindy-automated-validation">
          {() => <LazyRoute component={FromManualToAutomatedHowWeUseLindyToExecuteValidation} />}
        </Route>
        <Route path="/articles/context7-live-docs">
          {() => <LazyRoute component={NeverShipOutdatedCodeHowWeUseContext7ToQueryLiveDocs} />}
        </Route>
        <Route path="/articles/ai-orchestration">
          {() => <LazyRoute component={TheAiOrchestrationHowToConnectMultipleAiToolsInASystematicWorkflow} />}
        </Route>
        <Route path="/articles/ai-tool-stack">
          {() => <LazyRoute component={TheAiToolStackCoordinatingSevenAisWithoutChaos} />}
        </Route>
        <Route path="/articles/brand-first-validation">
          {() => <LazyRoute component={TheBrandFirstValidationDesigningIdentityBeforeCode} />}
        </Route>
        <Route path="/articles/complete-workflow-2025">
          {() => <LazyRoute component={TheCompleteWorkflowDiscoveryToDeploymentIn2025} />}
        </Route>
        <Route path="/articles/dev-quality-assistant">
          {() => <LazyRoute component={TheDevQualityAssistantTestPlanningBeforeCode} />}
        </Route>
        <Route path="/articles/documentation-system">
          {() => <LazyRoute component={TheDocumentationSystemMakingKnowledgeRepeatableAndAuditable} />}
        </Route>
        <Route path="/articles/gamification-done-right">
          {() => <LazyRoute component={TheGamificationThatDoesntManipulateHabitLoopsDoneRight} />}
        </Route>
        <Route path="/articles/the-hub">
          {() => <LazyRoute component={TheHubAMetaProjectForManagingYourProductPortfolio} />}
        </Route>
        <Route path="/articles/hub-evolution">
          {() => <LazyRoute component={TheHubEvolutionFromStaticDocsToDecisionDashboard} />}
        </Route>
        <Route path="/articles/kill-greenlight-ritual">
          {() => <LazyRoute component={TheKillGreenlightRitualStayingRuthlessAboutPortfolioQuality} />}
        </Route>
        <Route path="/articles/micro-interactions">
          {() => <LazyRoute component={TheMicroInteractionsAppleStyleMotionThatGuides} />}
        </Route>
        <Route path="/articles/open-source-vision">
          {() => <LazyRoute component={TheOpenSourceVisionBuildingACommunityAroundProductCreation} />}
        </Route>
        <Route path="/articles/personalization-privacy">
          {() => <LazyRoute component={ThePersonalizationWithPrivacyAdaptiveUxWithConsent} />}
        </Route>
        <Route path="/articles/portfolio-approach">
          {() => <LazyRoute component={ThePortfolioApproachManagingMultipleBetsKillingFastPrioritizingByExpectedValue} />}
        </Route>
        <Route path="/articles/saas-problem">
          {() => <LazyRoute component={TheProblemWhyMostSaasStartupsFailBeforeTheyEvenStart} />}
        </Route>
        <Route path="/articles/system-results">
          {() => <LazyRoute component={TheResultsWhatWeVeLearnedBuildingThisSystem} />}
        </Route>
        <Route path="/articles/rule-consolidation">
          {() => <LazyRoute component={TheRuleConsolidationHowWeKept40PlusRulesManageable} />}
        </Route>
        <Route path="/articles/rules-and-agents">
          {() => <LazyRoute component={TheRulesAndAgentsSystemMakingTheProcessRepeatable} />}
        </Route>
        <Route path="/articles/security-bug-gate">
          {() => <LazyRoute component={TheSecurityAndBugGateTwoTierCodeReviewForAi} />}
        </Route>
        <Route path="/articles/dual-filter-validation">
          {() => <LazyRoute component={TheSolutionADualFilterValidationFramework} />}
        </Route>
        <Route path="/articles/supabase-mcp-blueprint">
          {() => <LazyRoute component={TheSupabaseMcpProductionBackendsInMinutes} />}
        </Route>
        <Route path="/articles/technical-stack">
          {() => <LazyRoute component={TheTechnicalStackModernWebStandardsForProductCreationPlatforms} />}
        </Route>
        <Route path="/articles/business-operating-system">
          {() => <LazyRoute component={BusinessOperatingSystem} />}
        </Route>
        <Route path="/articles/weekly-rhythm">
          {() => <LazyRoute component={WeeklyRhythm} />}
        </Route>
        <Route path="/articles/rocks-not-tasks">
          {() => <LazyRoute component={RocksNotTasks} />}
        </Route>
        <Route path="/articles/docs-as-system-of-record">
          {() => <LazyRoute component={DocsAsSystemOfRecord} />}
        </Route>
        <Route path="/articles/maker-vs-manager">
          {() => <LazyRoute component={MakerVsManager} />}
        </Route>
        <Route path="/articles/ai-cost-control">
          {() => <LazyRoute component={AICostControl} />}
        </Route>
        <Route path="/articles/quality-gates-for-ai">
          {() => <LazyRoute component={QualityGatesForAI} />}
        </Route>
        <Route path="/articles/debugging-ai-workflows">
          {() => <LazyRoute component={DebuggingAIWorkflows} />}
        </Route>
        <Route path="/articles/autonomous-ai-coding">
          {() => <LazyRoute component={AutonomousAICoding} />}
        </Route>
        <Route path="/articles/ai-coding-economics">
          {() => <LazyRoute component={AICodingEconomics} />}
        </Route>
        <Route path="/articles/choosing-ai-coding-mode">
          {() => <LazyRoute component={ChoosingAICodingMode} />}
        </Route>
        <Route path="/articles/writing-prds-for-ai-agents">
          {() => <LazyRoute component={WritingPRDsForAI} />}
        </Route>
        <Route path="/articles/self-validating-ai-agents">
          {() => <LazyRoute component={SelfValidatingAIAgents} />}
        </Route>
        <Route path="/articles/fresh-context-per-iteration">
          {() => <LazyRoute component={FreshContextPerIteration} />}
        </Route>
        <Route path="/articles/compound-intelligence">
          {() => <LazyRoute component={CompoundIntelligence} />}
        </Route>
        <Route path="/articles/integration-docs-that-work">
          {() => <LazyRoute component={IntegrationDocsThatWork} />}
        </Route>
        <Route path="/articles/strategic-questions-ai-product-design">
          {() => <LazyRoute component={AskingBetterStrategicQuestions} />}
        </Route>
        <Route path="/articles/ai-isnt-a-feature-workflow">
          {() => <LazyRoute component={AIIsntAFeature} />}
        </Route>
        <Route path="/articles/ai-ux-maturity-level-3">
          {() => <LazyRoute component={AIUxMaturityLevel3} />}
        </Route>
        <Route path="/articles/interface-problem-ai-ux">
          {() => <LazyRoute component={TheInterfaceProblem} />}
        </Route>
        <Route path="/articles/the-agent-layer-is-becoming-the-business-layer">
          {() => <LazyRoute component={TheAgentLayerBusinessLayer} />}
        </Route>
        <Route path="/articles/map-the-work-before-you-automate-it">
          {() => <LazyRoute component={MapTheWorkBeforeYouAutomate} />}
        </Route>
        <Route path="/articles/the-product-got-cheap-the-customer-didnt">
          {() => <LazyRoute component={TheProductGotCheapTheCustomerDidnt} />}
        </Route>
        <Route path="/articles/the-agent-is-the-new-user">
          {() => <LazyRoute component={TheAgentIsTheNewUser} />}
        </Route>
        <Route path="/articles/why-ai-built-products-drift">
          {() => <LazyRoute component={WhyAiBuiltProductsDrift} />}
        </Route>
        <Route path="/articles/ask-for-the-worst-month">
          {() => <LazyRoute component={AskForTheWorstMonth} />}
        </Route>
        <Route path="/articles/autonomy-is-earned">
          {() => <LazyRoute component={AutonomyIsEarned} />}
        </Route>
        <Route path="/articles/what-does-one-decision-cost">
          {() => <LazyRoute component={WhatDoesOneDecisionCost} />}
        </Route>
        <Route path="/articles/a-website-is-a-living-product">
          {() => <LazyRoute component={AWebsiteIsALivingProduct} />}
        </Route>
        <Route path="/pulse/2026-12-28">
          {() => <LazyRoute component={Pulse20261228} />}
        </Route>
        <Route path="/pulse/2026-12-21">
          {() => <LazyRoute component={Pulse20261221} />}
        </Route>
        <Route path="/pulse/2026-12-14">
          {() => <LazyRoute component={Pulse20261214} />}
        </Route>
        <Route path="/pulse/2026-12-07">
          {() => <LazyRoute component={Pulse20261207} />}
        </Route>
        <Route path="/pulse/2026-11-23">
          {() => <LazyRoute component={Pulse20261123} />}
        </Route>
        <Route path="/pulse/2026-11-16">
          {() => <LazyRoute component={Pulse20261116} />}
        </Route>
        <Route path="/pulse/2026-11-09">
          {() => <LazyRoute component={Pulse20261109} />}
        </Route>
        <Route path="/pulse/2026-11-02">
          {() => <LazyRoute component={Pulse20261102} />}
        </Route>
        <Route path="/pulse/2026-10-26">
          {() => <LazyRoute component={Pulse20261026} />}
        </Route>
        <Route path="/pulse/2026-10-19">
          {() => <LazyRoute component={Pulse20261019} />}
        </Route>
        <Route path="/pulse/2026-10-12">
          {() => <LazyRoute component={Pulse20261012} />}
        </Route>
        <Route path="/pulse/2026-10-05">
          {() => <LazyRoute component={Pulse20261005} />}
        </Route>
        <Route path="/pulse/2026-09-28">
          {() => <LazyRoute component={Pulse20260928} />}
        </Route>
        <Route path="/pulse/2026-09-21">
          {() => <LazyRoute component={Pulse20260921} />}
        </Route>
        <Route path="/pulse/2026-09-14">
          {() => <LazyRoute component={Pulse20260914} />}
        </Route>
        <Route path="/pulse/2026-08-28">
          {() => <LazyRoute component={Pulse20260828} />}
        </Route>
        <Route path="/pulse/:slug">
          {() => <LazyRoute component={PulseTextIssue} />}
        </Route>
        <Route path="/pulse">
          {() => <LazyRoute component={PulseIndex} />}
        </Route>
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/subscribe" component={Subscribe} />
        <Route path="/unsubscribe" component={Unsubscribe} />
        <Route path="/case-study/saas-design-system">
          {() => <LazyRoute component={CaseStudySaas} />}
        </Route>
        <Route path="/case-study/comcast-design-system">
          {() => <LazyRoute component={CaseStudyComcast} />}
        </Route>
        <Route path="/case-study/cvs-aetna">
          {() => <LazyRoute component={CaseStudyCvs} />}
        </Route>
        <Route path="/case-study/kinlet">
          {() => <LazyRoute component={CaseStudyKinlet} />}
        </Route>
        <Route path="/case-study/foundpath">
          {() => <LazyRoute component={CaseStudyFoundpath} />}
        </Route>
        <Route path="/case-study/camp-luxe">
          {() => <LazyRoute component={CaseStudyCampLuxe} />}
        </Route>
        <Route path="/case-study/undercurrent">
          {() => <LazyRoute component={CaseStudyUndercurrent} />}
        </Route>
        <Route path="/case-study/winzinvest">
          {() => <LazyRoute component={CaseStudyWinzinvest} />}
        </Route>
        <Route path="/case-study/cultivate">
          {() => <LazyRoute component={CaseStudyCultivate} />}
        </Route>
        <Route path="/case-study/pitney-bowes">
          {() => <LazyRoute component={CaseStudyPitneyBowes} />}
        </Route>
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
      {/* Rendered here rather than per page so the routes that still mount
          their own chrome (articles, case studies) also get a footer. */}
      <SiteFooter />
    </WouterRouter>
  );
}

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;
