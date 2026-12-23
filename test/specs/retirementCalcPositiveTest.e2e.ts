import { expect } from '@wdio/globals'
import RetirementCalculator from '../pageobjects/retirementCalc.page.js'
import testData from '../testdata/retirementCalculatorTestData.data.json' with {type: 'json'};
import defaultValues from '../testdata/defaultValuesTestData.data.json' with {type: 'json'};
import Logger from '../utils/logger.js';
import ScreenshotUtility from '../utils/screenshotUtility.ts';
import TestDataValidator from '../utils/testDataValidator.utils.js';
TestDataValidator.validateRetirementCalculatorData(testData);

describe('Securian Retirement Calculator: Page check', () => {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
        it('should navigate to URL & verify heading',async() =>{
            Logger.info('Verifying Retirement Calculator page heading');
            const actualHeading = await RetirementCalculator.getPageHeading();
            await expect(actualHeading).toBe("Pre-retirement calculator");
            Logger.pass('Retirement Calculator Heading verified successfully');
        })
    }
)

describe('Securian Retirement Calculator: With Social Benefits', () => {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
        const socialBenefitsData = testData.filter(
            data => data.scenario === "withSocialBenefits"
        );

        socialBenefitsData.forEach((data)=>{
                it(data.testCase, async () =>{
                    await RetirementCalculator.navigateRetirementCalculator();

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

                    Logger.info("Verifying Results page header")
                    const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
                    expect(actualRetirementResultHeading).toBe("Results");

                    Logger.info("Verifying whether Results page banner & its message is displayed or not.")
                    const actualResultMessage = await RetirementCalculator.getResultMessage();
                    expect(actualResultMessage.trim()).not.toBe('');
                    expect(actualResultMessage).toContain('retirement goals');


                    const retirementAmount =
                        await RetirementCalculator.getRetirementAmount();

                    const currentSavings =
                        await RetirementCalculator.getCurrentSavings();

                    Logger.info("Check whether result fields are containing values or not ")
                    expect(retirementAmount.trim()).not.toBe('');
                    expect(currentSavings.trim()).not.toBe('');

                    Logger.info("Verifying the Current Savings in Retirement Calculator with What you have saved in Results page ")
                    const expectedSavings =
                        Number(data.currentSavings);
                    const actualSavings =
                        Number(currentSavings.replace(/[^\d.-]/g, ''));
                    expect(actualSavings).toBe(expectedSavings);
                    Logger.pass("Current Savings in Retirement Calculator with What you have saved in Results page is verified")
                })
            }
        )
    }
)

describe('Securian Retirement Calculator: Filling only required fields', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const requiredFieldsData = testData.filter(
        data => data.scenario === "onlyRequiredFields"
    );
    requiredFieldsData.forEach((data) => {
        it(data.testCase,async ()=>{

            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.selectMaritalStatus(data.maritalStatus);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying Results page header")
            const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
            expect(actualRetirementResultHeading).toBe("Results");

            Logger.info("Verifying whether Results page banner & its message is displayed or not.")
            const actualResultMessage = await RetirementCalculator.getResultMessage();
            expect(actualResultMessage).toContain('retirement goals');


            const retirementAmount =
                await RetirementCalculator.getRetirementAmount();

            const currentSavings =
                await RetirementCalculator.getCurrentSavings();

            Logger.info("Check whether result fields are containing values or not ")
            expect(retirementAmount.trim()).not.toBe('');
            expect(currentSavings.trim()).not.toBe('');

            Logger.info("Verifying the Current Savings in Retirement Calculator with What you have saved in Results page ")
            const expectedSavings =
                Number(data.currentSavings);
            const actualSavings =
                Number(currentSavings.replace(/[^\d.-]/g, ''));
            expect(actualSavings).toBe(expectedSavings);
            Logger.pass("Current Savings in Retirement Calculator with What you have saved in Results page is verified")

        })
    })
})

describe('Securian Retirement Calculator: Without Social Security Benefits and adjusting Default Values', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const retirementTestData = testData.filter(data => data.scenario ==="defaultValues");
    const defaultValuesTestData = defaultValues.filter(data => data.scenario === "noInflationAdjustment");
    retirementTestData.forEach((retirementCalcData) =>{
        defaultValuesTestData.forEach((data) => {
            it(data.testCase,async ()=>{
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

                Logger.info("Verifying Results page header")
                const actualRetirementResultHeading = await RetirementCalculator.getResultHeading();
                expect(actualRetirementResultHeading).toBe("Results");

                Logger.info("Verifying whether Results page banner & its message is displayed or not.")
                const actualResultMessage = await RetirementCalculator.getResultMessage();
                expect(actualResultMessage).toContain('retirement goals');


                const retirementAmount =
                    await RetirementCalculator.getRetirementAmount();

                const currentSavings =
                    await RetirementCalculator.getCurrentSavings();

                Logger.info("Check whether result fields are containing values or not ")
                expect(retirementAmount.trim()).not.toBe('');
                expect(currentSavings.trim()).not.toBe('');

                Logger.info("Verifying the Current Savings in Retirement Calculator with What you have saved in Results page ")
                const expectedSavings =
                    Number(retirementCalcData.currentSavings);
                const actualSavings =
                    Number(currentSavings.replace(/[^\d.-]/g, ''));
                expect(actualSavings).toBe(expectedSavings);
                Logger.pass("Current Savings in Retirement Calculator with What you have saved in Results page is verified")

                await ScreenshotUtility.captureScreenshot(
                    'Retirement_Calculation_Results'
                );
            })
        })
    })

})

describe('Securian Retirement Calculator: Social Security Toggle', () => {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });

    it('should hide additional Social Security fields when No is selected', async () => {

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

        Logger.info("Select Yes");
        await RetirementCalculator.selectSocialSecurityBenefits('Yes');

        let fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(true);
        expect(fields.overrideAmountDisplayed).toBe(true);

        Logger.info("Select No")
        await RetirementCalculator.selectSocialSecurityBenefits('No');

        fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(false);
        expect(fields.overrideAmountDisplayed).toBe(false);

        Logger.info("Toggle No to Yes")
        await RetirementCalculator.selectSocialSecurityBenefits('Yes');

        fields = await RetirementCalculator.verifySocialSecurityFields();

        expect(fields.maritalStatusDisplayed).toBe(true);
        expect(fields.overrideAmountDisplayed).toBe(true);

        Logger.pass('Social Security fields toggle correctly');
    });

});



