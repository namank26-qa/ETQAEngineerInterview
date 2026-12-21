import { expect } from '@wdio/globals'
import RetirementCalculator from '../pageobjects/retirementCalc.page.js'
import testData from '../testdata/retirementCalculatorTestData.data.json' with {type: 'json'};
import defaultValues from '../testdata/defaultValuesTestData.data.json' with {type: 'json'};
import Logger from '../utils/logger.js';
import ScreenshotUtility from '../utils/screenshotUtility.ts';

describe('Securian Retirement Calculator: Page check', () => {
    it('should navigate to URL & verify heading',async() =>{
        await RetirementCalculator.open();
        Logger.info('Rejecting Optional Cookies');
        await RetirementCalculator.rejectCookies();

        Logger.info('Verifying Retirement Calculator page heading');
        const actualHeading = await RetirementCalculator.getPageHeading();
        await expect(actualHeading).toBe("Pre-retirement calculator");
        Logger.pass('Retirement Calculator Heading verified successfully');
    })
    }
)

describe('Securian Retirement Calculator: With Social Benefits', () => {
    const socialBenefitsData = testData.filter(
        data => data.scenario === "withSocialBenefits"
    );

    socialBenefitsData.forEach((data)=>{
        it(data.testCase, async () =>{
            await RetirementCalculator.open();

            await RetirementCalculator.fillRetirementCalculatorForm({
                currentAge: data.currentAge,
                retirementAge: data.retirementAge,
                currentIncome: data.currentIncome,
                spouseIncome: data.spouseIncome,
                currentSavings: data.currentSavings,
                annualSavings: data.annualSavings,
                savingsIncreaseRate: data.savingsIncreaseRate
            });
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);

            const socialSecurityFields = await RetirementCalculator.verifySocialSecurityFields();
            expect(socialSecurityFields.maritalStatusDisplayed).toBe(true);
            expect(socialSecurityFields.overrideAmountDisplayed).toBe(true);
            await ScreenshotUtility.captureScreenshot(
                'Social_Security_Fields_Displayed'
            );

            await RetirementCalculator.selectMaritalStatus(data.maritalStatus);
            await RetirementCalculator.enterSocialSecurityOverrideAmount(data.socialSecurityOverrideAmount)
            await RetirementCalculator.submitForm();

            const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
            expect(actualRetirementResultHeading).toBe("Results");
        })
        }
    )
    }
)

describe('Securian Retirement Calculator: Filling only required fields', ()=> {
    const requiredFieldsData = testData.filter(
        data => data.scenario === "onlyRequiredFields"
    );
    requiredFieldsData.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();

            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.selectMaritalStatus(data.maritalStatus);
            await RetirementCalculator.submitForm();
            const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
            expect(actualRetirementResultHeading).toBe("Results");

        })
    })
})

describe('Securian Retirement Calculator: Leaving Required fields empty', ()=> {
    const nonRequiredFieldsData = testData.filter(
        data => data.scenario === "requiredFieldsEmpty"
    );
    nonRequiredFieldsData.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();

            await RetirementCalculator.enterSpouseIncome(data.spouseIncome);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.enterSocialSecurityOverrideAmount(data.socialSecurityOverrideAmount);
            await RetirementCalculator.submitForm();

            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");


        })
    })
})

describe('Securian Retirement Calculator: Without Social Security Benefits and adjusting Default Values', ()=> {
    const retirementTestData = testData.filter(data => data.scenario ==="defaultValues");
    const defaultValuesTestData = defaultValues.filter(data => data.scenario === "noInflationAdjustment");
    retirementTestData.forEach((retirementCalcData) =>{
    defaultValuesTestData.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();


            await RetirementCalculator.fillRetirementCalculatorForm({
                currentAge: retirementCalcData.currentAge,
                retirementAge: retirementCalcData.retirementAge,
                currentIncome: retirementCalcData.currentIncome,
                spouseIncome: retirementCalcData.spouseIncome,
                currentSavings: retirementCalcData.currentSavings,
                annualSavings: retirementCalcData.annualSavings,
                savingsIncreaseRate: retirementCalcData.savingsIncreaseRate
            });
            await RetirementCalculator.selectSocialSecurityBenefits(retirementCalcData.socialSecurityBenefits);
            await RetirementCalculator.adjustDefaultValuesLink.click();

            const actualDefaultValuesModalHeading =await RetirementCalculator.getDefaultCalculatorValuesHeading();
            expect(actualDefaultValuesModalHeading).toBe("Default calculator values");

            await RetirementCalculator.fillDefaultValuesForm({
                additionalIncome: data.additionalIncome,
                retirementDuration: data.retirementDuration,
                inflationChoice: data.includeInflationChoice,
                finalAnnualIncome: data.finalPostRetirementAnnualIncome,
                preRetirementROI: data.preRetirementROI,
                postRetirementROI: data.postRetirementROI,
            });

            await RetirementCalculator.saveDefaultValues();

            await RetirementCalculator.submitForm();
            const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
            expect(actualRetirementResultHeading).toBe("Results");

            await ScreenshotUtility.captureScreenshot(
                'Retirement_Calculation_Results'
            );
        })
    })
    })

})

describe('Securian Retirement Calculator: Social Security Toggle', () => {

    it('should hide additional Social Security fields when No is selected', async () => {

        await RetirementCalculator.open();

        await RetirementCalculator.selectSocialSecurityBenefits('No');

        const socialSecurityFields =
            await RetirementCalculator.verifySocialSecurityFields();

        expect(socialSecurityFields.maritalStatusDisplayed).toBe(false);
        expect(socialSecurityFields.overrideAmountDisplayed).toBe(false);

        await ScreenshotUtility.captureScreenshot(
            'Social_Security_Fields_Hidden'
        );

    });

    it('should dynamically hide and display fields when toggle is changed', async () => {

        await RetirementCalculator.open();

        // Select Yes
        await RetirementCalculator.selectSocialSecurityBenefits('Yes');

        let fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(true);
        expect(fields.overrideAmountDisplayed).toBe(true);

        // Change to No
        await RetirementCalculator.selectSocialSecurityBenefits('No');

        fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(false);
        expect(fields.overrideAmountDisplayed).toBe(false);

        // Change back to Yes
        await RetirementCalculator.selectSocialSecurityBenefits('Yes');

        fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(true);
        expect(fields.overrideAmountDisplayed).toBe(true);

        Logger.pass('Social Security fields toggle correctly');
    });

});

describe('Securian Retirement Calculator: Verifying the field values', ()=> {
    const retirementCalcFieldValues = testData.filter(
        data => data.scenario === "fieldValueAnalysis"
    );
    retirementCalcFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();

            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.selectMaritalStatus(data.maritalStatus);
            await RetirementCalculator.submitForm();
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');

            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");


        })
    })
})




