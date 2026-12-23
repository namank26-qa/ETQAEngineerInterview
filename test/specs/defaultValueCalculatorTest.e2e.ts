
import { expect } from '@wdio/globals';
import RetirementCalculator from '../pageobjects/retirementCalc.page.js';
import ScreenshotUtility from '../utils/screenshotUtility.js';
import Logger from '../utils/logger.js';
import defaultValues from '../testdata/defaultValuesTestData.data.json' with {type: 'json'};
import TestDataValidator from '../utils/testDataValidator.utils.js';
TestDataValidator.validateRetirementCalculatorData(defaultValues);


describe('Securian Retirement Calculator: Default Values Modal', () => {

    beforeEach(async () => {
        await RetirementCalculator.navigateRetirementCalculator();
        await RetirementCalculator.rejectCookies();
    });
    it('should open the default calculator values modal', async () => {

        await RetirementCalculator.clickAdjustDefaultValues();

        const heading =
            await RetirementCalculator.getDefaultCalculatorValuesHeading();

        expect(heading).toBe('Default calculator values');

        await ScreenshotUtility.captureScreenshot(
            'Default_Values_Modal'
        );

        Logger.pass('Default calculator values modal opened successfully');
    });

    it('should close the modal when Cancel is clicked', async () => {
        await RetirementCalculator.clickAdjustDefaultValues();

        const heading =
            await RetirementCalculator.getDefaultCalculatorValuesHeading();

        expect(heading).toBe('Default calculator values');

        await RetirementCalculator.cancelDefaultValues();

        Logger.pass('Default values modal closed successfully using Cancel');
    });

    const defaultValuesTestData =
        defaultValues.filter(data => data.scenario === "inflationAdjustmentYes");
    defaultValuesTestData.forEach((data)=>{
    it(data.testCase, async () => {

        await RetirementCalculator.clickAdjustDefaultValues();

        await RetirementCalculator.fillDefaultValuesForm({

            additionalIncome: data.additionalIncome,
            retirementDuration: data.retirementDuration,
            inflationChoice: data.includeInflationChoice,
            finalAnnualIncome: data.finalPostRetirementAnnualIncome,
            preRetirementROI: data.preRetirementROI,
            postRetirementROI: data.postRetirementROI,
        });


        Logger.info("Default values saved, Pre-Retirement calculator screen should be appeared.")
        await RetirementCalculator.saveDefaultValues();

        expect(await RetirementCalculator.isDefaultValuesModalDisplayed())
            .toBe(false);
        Logger.pass("Pre-retirement calculator appeared again after Default values calculator modal closed.")

        await RetirementCalculator.clickAdjustDefaultValues();
        const reopenedModalHeading =
            await RetirementCalculator.getDefaultCalculatorValuesHeading();
        expect(reopenedModalHeading).toBe('Default calculator values');


        expect(await RetirementCalculator.getAdditionalIncomeValue())
            .toBe(`$${Number(data.additionalIncome).toLocaleString('en-US')}`);

        expect(await RetirementCalculator.getRetirementDurationValue())
            .toBe(data.retirementDuration);

        expect(await RetirementCalculator.getFinalRetirementAnnualIncomeValue())
            .toBe(`${data.finalPostRetirementAnnualIncome}%`);

        expect(await RetirementCalculator.getPreRetirementROIValue())
            .toBe(`${data.preRetirementROI}%`);

        expect(await RetirementCalculator.getPostRetirementROIValue())
            .toBe(`${data.postRetirementROI}%`);

        Logger.pass('Updated default calculator values persisted after reopening the modal.');

        Logger.pass('Updated default calculator values saved successfully');
    });
    })

});
