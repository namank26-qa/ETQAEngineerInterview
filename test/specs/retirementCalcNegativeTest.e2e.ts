import { expect } from '@wdio/globals'
import RetirementCalculator from '../pageobjects/retirementCalc.page.js'
import testData from '../testdata/retirementCalculatorTestData.data.json' with {type: 'json'};
import defaultValues from '../testdata/defaultValuesTestData.data.json' with {type: 'json'};
import Logger from '../utils/logger.js';
import ScreenshotUtility from '../utils/screenshotUtility.ts';



describe('Securian Retirement Calculator: Leaving Required fields empty', ()=> {
    const nonRequiredFieldsData = testData.filter(
        data => data.scenario === "requiredFieldsEmpty"
    );
    nonRequiredFieldsData.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();
            Logger.info('Rejecting Optional Cookies');
            await RetirementCalculator.rejectCookies();

            await RetirementCalculator.enterSpouseIncome(data.spouseIncome);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.enterSocialSecurityOverrideAmount(data.socialSecurityOverrideAmount);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying the error alert generated after leaving required fields empty.")
            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");

            Logger.pass("Required fields empty error alert verified.")

        })
    })
})

describe('Securian Retirement Calculator: Verifying the field values', ()=> {
    const retirementCalcFieldValues = testData.filter(
        data => data.scenario === "fieldValueAnalysis"
    );
    retirementCalcFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();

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

            Logger.info("Verifying the error alert for Invalid age input.")
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');

            Logger.pass("Error alert for invalid age input verified")
            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");


        })
    })
})

describe('Securian Retirement Calculator: Verify the current & retirement age fields', ()=> {
    const retirementCalcAgeFieldValues = testData.filter(
        data => data.scenario === "sameCurrentRetirementAge"
    );
    retirementCalcAgeFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();

            Logger.info("Passing current age > retirement age.")
            await RetirementCalculator.enterCurrentAge(data.currentAge);
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.submitForm();

            Logger.info("Verifying the error alert for Invalid age input.")
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');

            Logger.pass("Error alert for invalid age input verified")
            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");


        })
    })
})

describe('Securian Retirement Calculator: Input decimal values for the retirement calculator fields', ()=> {
    const retirementCalcAgeFieldValues = testData.filter(
        data => data.scenario === "inputDecimalValues"
    );
    retirementCalcAgeFieldValues.forEach((data) => {
        it(data.testCase,async ()=>{
            await RetirementCalculator.open();


            await RetirementCalculator.enterCurrentAge(data.currentAge);

            Logger.info("Passing decimal values for income fields.")
            await RetirementCalculator.enterRetirementAge(data.retirementAge);
            await RetirementCalculator.enterCurrentIncome(data.currentIncome);
            await RetirementCalculator.enterRetirementSavingsBalance(data.currentSavings);
            await RetirementCalculator.enterSavingEachYear(data.annualSavings);
            await RetirementCalculator.enterRateOfIncrease(data.savingsIncreaseRate);
            await RetirementCalculator.selectSocialSecurityBenefits(data.socialSecurityBenefits);
            await RetirementCalculator.submitForm();

           /**
            Logger.info("Verifying the error alert for Invalid age input.")
            const actualErrorMessage = await RetirementCalculator.showAlertForInvalidAge();
            expect(actualErrorMessage).toBe('Planned retirement age must be greater than current age');

            Logger.pass("Error alert for invalid age input verified")
            const actualRequiredFieldAlertErrorMessage = await RetirementCalculator.getRequiredFieldAlertText();
            expect(actualRequiredFieldAlertErrorMessage).toBe("Please fill out all required fields");
                */

        })
    })
})




