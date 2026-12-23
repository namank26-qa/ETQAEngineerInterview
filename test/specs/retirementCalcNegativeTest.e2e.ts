import { expect } from '@wdio/globals'
import RetirementCalculator from '../pageobjects/retirementCalc.page.js'
import testData from '../testdata/retirementCalculatorTestData.data.json' with {type: 'json'};
import Logger from '../utils/logger.js'
import TestDataValidator from '../utils/testDataValidator.utils.js';
TestDataValidator.validateRetirementCalculatorData(testData);



describe('Securian Retirement Calculator: Leaving Required fields empty', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const nonRequiredFieldsData = testData.filter(
        data => data.scenario === "requiredFieldsEmpty"
    );
    nonRequiredFieldsData.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.enterSpouseIncome(data.spouseIncome);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.enterSocialSecurityOverrideAmount(data.socialSecurityOverrideAmount);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying Result page should not display.")
            const isResultDisplayed =
                await RetirementCalculator.isResultHeadingDisplayed();
            expect(isResultDisplayed).toBe(false);
            Logger.pass('Form not submitted and Result page is not displayed.')

            Logger.info("Verifying the error alert generated after leaving required fields empty.")
            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");

            Logger.pass("Required fields empty error alert verified.")

        })
    })
})

describe('Securian Retirement Calculator: Verifying the field values', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const retirementCalcFieldValues = testData.filter(
        data => data.scenario === "fieldValueAnalysis"
    );
    retirementCalcFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{

            Logger.info("Passing current age > retirement age.")
            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            Logger.info("Passing the 0 for fields like income, saving balance, rate")
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying Result page should not display.")
            const isResultDisplayed =
                await RetirementCalculator.isResultHeadingDisplayed();
            expect(isResultDisplayed).toBe(false);
            Logger.pass('Form not submitted and Result page is not displayed.')

            Logger.info("Verifying the error alert for Invalid age input.")
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');
        })
    })
})

describe('Securian Retirement Calculator: Verify the current & retirement age fields', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const retirementCalcAgeFieldValues = testData.filter(
        data => data.scenario === "sameCurrentRetirementAge"
    );
    retirementCalcAgeFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{
            Logger.info("Passing current age > retirement age.")
            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying Result page should not display.")
            const isResultDisplayed =
                await RetirementCalculator.isResultHeadingDisplayed();
            expect(isResultDisplayed).toBe(false);
            Logger.pass('Form not submitted and Result page is not displayed.')

            Logger.info("Verifying the error alert for Invalid age input.")
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');
        })
    })
})

describe('Securian Retirement Calculator: Input decimal values for the retirement calculator fields', ()=> {
    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    const retirementCalcAgeFieldValues = testData.filter(
        data => data.scenario === "inputDecimalValues"
    );
    retirementCalcAgeFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{

            await RetirementCalculator.enterCurrentAge(data.currentAge);

            Logger.info("Passing decimal values for income fields.")
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            Logger.info("Passing Decimal values into Current Income text field")
            const actualCurrentIncome =
                await RetirementCalculator.getCurrentIncomeValue();
            expect(actualCurrentIncome).toBe(String(data.currentIncome));
            Logger.pass("Actual current income should be removing the decimal seperator and values not matched.")
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying Result page should not display.")
            const isResultDisplayed =
                await RetirementCalculator.isResultHeadingDisplayed();
            expect(isResultDisplayed).toBe(false);
            Logger.pass('Form not submitted and Result page is not displayed.')


        })
    })
})




