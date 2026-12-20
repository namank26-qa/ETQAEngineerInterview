
import { expect } from '@wdio/globals';
import RetirementCalculator from '../pageobjects/retirementCalc.page.js';
import ScreenshotUtility from '../utils/screenshotUtility.js';
import Logger from '../utils/logger.js';
import defaultValues from "../testdata/defaultValuesTestData.data.json";

describe('Securian Retirement Calculator: Default Values Modal', () => {

    it('should open the default calculator values modal', async () => {

        await RetirementCalculator.open();
        Logger.info('Rejecting Optional Cookies');
        await RetirementCalculator.rejectCookies();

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

        await RetirementCalculator.open();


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

        await RetirementCalculator.open();

        await RetirementCalculator.clickAdjustDefaultValues();

        await RetirementCalculator.fillDefaultValuesForm({

            additionalIncome: data.additionalIncome,
            retirementDuration: data.retirementDuration,
            inflationChoice: data.includeInflationChoice,
            finalAnnualIncome: data.finalPostRetirementAnnualIncome,
            preRetirementROI: data.preRetirementROI,
            postRetirementROI: data.postRetirementROI,
        });

        await RetirementCalculator.saveDefaultValues();

        const heading = await RetirementCalculator.getPageHeading();

        expect(heading).toBe('Pre-retirement calculator');

        Logger.pass('Updated default calculator values saved successfully');
    });
    })

});
