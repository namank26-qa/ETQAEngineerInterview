
export type SocialSecurityBenefits = 'Yes' | 'No';
export type MaritalStatus = 'Single' | 'Married';

export type RetirementScenario =
    | 'withSocialBenefits'
    | 'onlyRequiredFields'
    | 'requiredFieldsEmpty'
    | 'defaultValues'
    | 'fieldValueAnalysis'
    | 'sameCurrentRetirementAge'
    | 'inputDecimalValues';

export interface RetirementCalculatorTestData {
    testCase: string;
    scenario: RetirementScenario;
    currentAge: string;
    retirementAge: string;
    currentIncome: number;
    spouseIncome: number;
    currentSavings: number;
    annualSavings: string;
    savingsIncreaseRate: string;
    socialSecurityBenefits: SocialSecurityBenefits;
    maritalStatus: MaritalStatus;
    socialSecurityOverrideAmount: number;
}

export type DefaultValuesScenario =
    | 'noInflationAdjustment'
    | 'inflationAdjustmentYes';

export interface DefaultValuesTestData {
    testCase: string;
    scenario: DefaultValuesScenario;
    additionalIncome: string;
    retirementDuration: string;
    includeInflationChoice: SocialSecurityBenefits;
    finalPostRetirementAnnualIncome: string;
    preRetirementROI: string;
    postRetirementROI: string;
}
