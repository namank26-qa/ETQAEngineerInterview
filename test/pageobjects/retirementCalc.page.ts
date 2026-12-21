import { $ } from '@wdio/globals'
import Page from './page.js';
import ElementUtility from '../utils/elementUtility.utils.js';
import ExceptionUtility from '../utils/exceptionUtility.utils.ts';
import Logger from '../utils/logger.ts';
import CaptureScreenshot from '../utils/screenshotUtility.ts';
import TIMEOUTS from '../constants/timeouts.ts';

class RetirementCalculator extends Page{

    // --------- Retiremtent Calculator Selectors --------- //
    public get pageHeading(){
        return $('//section[@id="calculator-intro-section"]/h2');
    }

    public get rejectCookiesBtn(){
        return $('#onetrust-reject-all-handler');
    }

    public get requiredFieldAlert(){
        return $(`//div[@id="calculator-input-alert"]//p[@id="calculator-input-alert-desc"]`);
    }
    public get inputCurrentAge(){
        return $('#current-age');
    }

    public get inputRetirementAge(){
        return $('#retirement-age');
    }
    public get alertInvalidAge(){
        return $('#invalid-retirement-age-error');
    }

    public get inputCurrentIncome(){
        return $('#current-income');
    }

    public get inputSpouseIncome(){
        return $('#spouse-income');
    }

    public get inputCurrentSavingsBalance(){
        return $('#current-total-savings');
    }

    public get inputCurrentlySavingEachYear(){
        return $('#current-annual-savings');
    }

    public get inputRateOfIncrease(){
        return $('#savings-increase-rate');
    }

    public inputSocialBenefits(choice: string){
        return $(`//fieldset[@id="include-social-container"]//label[normalize-space(text())="${choice}"]`)
    }
    public get labelMaritalStatus(){
        return $('//fieldset[@id="marital-status-toggle-group"]/legend');
    }

    public inputMaritalStatus(choice: string){
        return $(`//fieldset[@id="marital-status-toggle-group"]//label[normalize-space(text())="${choice}"]`);
    }

    public get labelSocialSecurityOverrideAmount(){
        return $('//div[@id="social-security-override-container"]/label');
    }
    public get inputSocialSecurityOverrideAmount(){
        return $('#social-security-override');
    }

    public get calculateBtn(){
        return $('//div/button[text()="Calculate"]');
    }

    public get clearFormBtn(){
        return $('//div/button[text()="Clear form"]');
    }

    // --------- Default Value Modal Selectors --------- //
    public get adjustDefaultValuesLink(){
        return $('//div[@class="dsg-alert-box-info"]//ul//li/a[text()="Adjust default values"]');
    }

    public get defaultCalculatorValuesHeading(){
        return $('//div[@class="modal-content"]//h1[@id="default-values-modal-title"]');
    }

    public get inputAdditionalIncome(){
        return $('//form[@id="default-values-form"]//input[@id="additional-income"]');
    }

    public get inputRetirementDuration(){
        return $('//form[@id="default-values-form"]//input[@id="retirement-duration"]');
    }

    public inputInflationInclusionChoice(choice: string){
        return $(`//form[@id="default-values-form"]//fieldset[@id="include-inflation-container"]//label[normalize-space(text())="${choice}"]`)
    }

    public get inputExpectedInflationRate(){
        return $('//form[@id="default-values-form"]//input[@id="expected-inflation-rate"]');
    }

    public get inputFinalRetirementAnnualIncome(){
        return $('//form[@id="default-values-form"]//input[@id="retirement-annual-income"]');
    }


    public get inputPreRetirementROI(){
        return $('//form[@id="default-values-form"]//input[@id="pre-retirement-roi"]');
    }

    public get inputPostRetirementROI(){
        return $('//form[@id="default-values-form"]//input[@id="post-retirement-roi"]');
    }

    public get btnSaveButton(){
        return $('//form[@id="default-values-form"]//button[normalize-space(text())="Save changes"]');
    }

    public get btnCancelButton(){
        return $('//form[@id="default-values-form"]//button[normalize-space(text())="Cancel"]');
    }

    // --------- Result Page selectors --------- //
    public get labelResult(){
        return $('//div[@id="calculator-results-container"]/h3');
    }

    // --------- Retirement Calculator Action Methods --------- //

    public async rejectCookies(): Promise<void>{
        try{
            await this.rejectCookiesBtn.waitForDisplayed({
                timeout: TIMEOUTS.ELEMENT_WAIT
            });
            await this.rejectCookiesBtn.click();
            console.log('Optional cookies rejected successfully');
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Cookie popup was not displayed or could not be found.');
        }
    }

    public async getPageHeading(): Promise<string>{
        await this.pageHeading.waitForDisplayed();
        const heading =  this.pageHeading.getText();
        console.log('Heading of page: '+heading);
        return heading;
    }

    public async getRequiredFieldAlertText(): Promise<string>{
        await this.requiredFieldAlert.waitForDisplayed();
        const requiredAlertText = this.requiredFieldAlert.getText();
        console.log('Alert: '+requiredAlertText);
        return requiredAlertText;
    }

    public async enterCurrentAge(age: string): Promise<void>{
        await this.inputCurrentAge.setValue(age);
    }
    public async enterRetirementAge(retirementAge: string): Promise<void>{
        await this.inputRetirementAge.setValue(retirementAge);
    }

    public async showAlertForInvalidAge(){
        await this.alertInvalidAge.waitForDisplayed();
        const ageErrorMessage = await this.alertInvalidAge.getText();
        console.log(`ErrorMessage: ${ageErrorMessage}`);
        return ageErrorMessage;
    }
    public async enterCurrentIncome(annualIncome: number): Promise<void>{
        try{
            await this.inputCurrentIncome.waitForDisplayed();
            await this.inputCurrentIncome.waitForEnabled();

            await this.inputCurrentIncome.click();
            await this.inputCurrentIncome.clearValue();
            await this.inputCurrentIncome.addValue(annualIncome);

            console.log(
                'Current Income entered:',
                await this.inputCurrentIncome.getValue()
            );
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Current income');
        }

    }
    public async enterSpouseIncome(spouseIncome: number): Promise<void>{
        try{
            await this.inputSpouseIncome.waitForDisplayed();
            await this.inputSpouseIncome.waitForEnabled();

            await this.inputSpouseIncome.click();
            await this.inputSpouseIncome.clearValue();
            await this.inputSpouseIncome.addValue(spouseIncome);

            console.log(
                'Spouse Income entered:',
                await this.inputSpouseIncome.getValue()
            );
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Spouse income');
        }

    }

    public async enterRetirementSavingsBalance(savingBalance: number): Promise<void>{
        try{
            await this.inputCurrentSavingsBalance.waitForDisplayed();
            await this.inputCurrentSavingsBalance.waitForEnabled();

            await this.inputCurrentSavingsBalance.click();
            await this.inputCurrentSavingsBalance.clearValue();
            await this.inputCurrentSavingsBalance.addValue(savingBalance);

            console.log(
                'Retirement Savings Balance entered:',
                await this.inputCurrentSavingsBalance.getValue()
            );
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Retirement savings');
        }

    }

    public async enterSavingEachYear(savingEachYear: string): Promise<void>{
        await this.inputCurrentlySavingEachYear.setValue(savingEachYear);
    }

    public async enterRateOfIncrease(rate: string): Promise<void>{
        await this.inputRateOfIncrease.setValue(rate);
    }

    public async selectSocialSecurityBenefits(choice: string): Promise<void>{

        try{
            const socialBenefitsChoice = this.inputSocialBenefits(choice);
            await socialBenefitsChoice.waitForDisplayed();
            await socialBenefitsChoice.waitForClickable();
            await socialBenefitsChoice.click();
        }
        catch(error){
            ExceptionUtility.handleException(error,'Social Security Benefits');
        }
    }


    public async verifySocialSecurityFields():Promise<{maritalStatusDisplayed: boolean,
        overrideAmountDisplayed: boolean}>{

        return {maritalStatusDisplayed: await this.labelMaritalStatus.isDisplayed(),
        overrideAmountDisplayed: await this.labelSocialSecurityOverrideAmount.isDisplayed()};
    }

    public async selectMaritalStatus(choice: string){
        try{
            Logger.info(`Marital Status selected: ${choice}`);
            const maritalStatusChoice = this.inputMaritalStatus(choice);
            await maritalStatusChoice.waitForDisplayed();
            await maritalStatusChoice.waitForClickable();
            await maritalStatusChoice.click();
        }
        catch(error){
            ExceptionUtility.handleException(error, 'Marital Status');
        }
    }


    public async enterSocialSecurityOverrideAmount(overrideAmount: number){
        try{
            await this.inputSocialSecurityOverrideAmount.waitForDisplayed();
            await this.inputSocialSecurityOverrideAmount.waitForEnabled();

            await this.inputSocialSecurityOverrideAmount.click();
            await this.inputSocialSecurityOverrideAmount.clearValue();
            await this.inputSocialSecurityOverrideAmount.addValue(overrideAmount);

            console.log(
                'Social Security Override Amount entered:',
                await this.inputSocialSecurityOverrideAmount.getValue()
            );
        }
        catch(error){
            ExceptionUtility.handleException(error,'Social Security Override Amount');
        }

    }

    // --------- Retirement Calculator Combined Form input --------- //
    public async fillRetirementCalculatorForm(data: {
        currentAge: string;
        retirementAge: string;
        currentIncome: number;
        spouseIncome: number;
        currentSavings: number;
        annualSavings: string;
        savingsIncreaseRate: string;

    }): Promise<void> {
        await this.enterCurrentAge(data.currentAge);
        await this.enterRetirementAge(data.retirementAge);
        await this.enterCurrentIncome(data.currentIncome);
        await this.enterSpouseIncome(data.spouseIncome);
        await this.enterRetirementSavingsBalance(data.currentSavings);
        await this.enterSavingEachYear(data.annualSavings);
        await this.enterRateOfIncrease(data.savingsIncreaseRate);
    }



    public async submitForm(){
        await this.calculateBtn.click();
    }

    public async clearForm(){
        await this.clearFormBtn.click();
    }

    // --------- Default Values actions--------- //

    public async clickAdjustDefaultValues(): Promise<void> {
        try{
            await this.adjustDefaultValuesLink.waitForDisplayed();
            await this.adjustDefaultValuesLink.waitForClickable();
            await this.adjustDefaultValuesLink.click();
            Logger.info('Default Values Modal opened.');
        }
        catch(error){
            ExceptionUtility.handleException(error,'Adjust Default Values link');
        }
    }


    public async getDefaultCalculatorValuesHeading(): Promise<string> {
        try{
            await this.defaultCalculatorValuesHeading.waitForDisplayed();
            return await this.defaultCalculatorValuesHeading.getText();
        }
        catch(error){
            ExceptionUtility.handleException(error, 'Default Values Modal Heading');
        }
    }

    public async enterAdditionalIncome(amount: string): Promise<void> {
        try{
            await this.inputAdditionalIncome.waitForDisplayed();
            await this.inputAdditionalIncome.click();
            await this.inputAdditionalIncome.clearValue();
            await this.inputAdditionalIncome.addValue(amount);
        }
        catch (error){
            ExceptionUtility.handleException(error,'Additional income text field');
        }


    }


    public async enterRetirementDuration(duration: string): Promise<void> {
        try{
            await this.inputRetirementDuration.waitForDisplayed();
            await this.inputRetirementDuration.click();
            await this.inputRetirementDuration.clearValue();
            await this.inputRetirementDuration.addValue(duration);
        }
        catch (error){
            ExceptionUtility.handleException(error,"Retirement Duration");
        }


    }
    public async selectInflationInclusion(choice: string): Promise<void> {

        try{
            Logger.info(`Selecting Inflation adjustment as: ${choice}`);
            const inflationChoice = this.inputInflationInclusionChoice(choice);

            await inflationChoice.waitForDisplayed();
            await inflationChoice.waitForClickable();
            await inflationChoice.click();
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Inflation Adjustment choice');
        }

    }


    public async enterExpectedInflationRate(rate: string): Promise<void> {
        try{
            await this.inputExpectedInflationRate.waitForDisplayed();
            await this.inputExpectedInflationRate.click();
            await this.inputExpectedInflationRate.clearValue();
            await this.inputExpectedInflationRate.addValue(rate);
        }
        catch (error){
            ExceptionUtility.handleException(error,"Expected inflation rate");
        }

    }
    public async enterFinalRetirementAnnualIncome(amount: string): Promise<void> {
        try{
            await this.inputFinalRetirementAnnualIncome.waitForDisplayed();
            await this.inputFinalRetirementAnnualIncome.click();
            await this.inputFinalRetirementAnnualIncome.clearValue();
            await this.inputFinalRetirementAnnualIncome.addValue(amount);
        }
        catch (error){
            ExceptionUtility.handleException(error,'Final Retirement Annual Income');
        }

    }
    public async enterPreRetirementROI(rate: string): Promise<void> {
        try{
            await this.inputPreRetirementROI.waitForDisplayed();
            await this.inputPreRetirementROI.click();
            await this.inputPreRetirementROI.clearValue();
            await this.inputPreRetirementROI.addValue(rate);
        }
        catch (error){
            ExceptionUtility.handleException(error,'Pre Retirement ROI');
        }

    }

    public async enterPostRetirementROI(rate: string): Promise<void> {
        try{

            await this.inputPostRetirementROI.waitForDisplayed();
            await this.inputPostRetirementROI.click();
            await this.inputPostRetirementROI.clearValue();
            await this.inputPostRetirementROI.addValue(rate);
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Post Retirement ROI')
        }
    }

    public async saveDefaultValues(): Promise<void> {
        try{
            await this.btnSaveButton.waitForDisplayed();
            await this.btnSaveButton.waitForClickable();
            await this.btnSaveButton.click();
            Logger.pass('Default values saved successfully');
        }
        catch (error){
            ExceptionUtility.handleException(error,'Default Value Save changes');
        }

    }


    public async cancelDefaultValues(): Promise<void> {
        await this.btnCancelButton.waitForDisplayed();
        await this.btnCancelButton.waitForClickable();
        await this.btnCancelButton.click();
    }

    // --------- Combined Default Values Form Input --------- //
    public async fillDefaultValuesForm(data: {
        additionalIncome: string;
        retirementDuration: string;
        inflationChoice: string;
        finalAnnualIncome: string;
        preRetirementROI: string;
        postRetirementROI: string;

    }): Promise<void> {
        await this.enterAdditionalIncome(data.additionalIncome);
        await this.enterRetirementDuration(data.retirementDuration);
        await this.selectInflationInclusion(data.inflationChoice);
        await this.enterFinalRetirementAnnualIncome(data.finalAnnualIncome);
        await this.enterPreRetirementROI(data.preRetirementROI);
        await this.enterPostRetirementROI(data.postRetirementROI);
    }

    // --------- Result Action Methods --------- //
    public async getResultHeading(){
        await this.labelResult.waitForDisplayed({timeout: 5000});
       const resultHeadingLabel =  await this.labelResult.getText();
       console.log("Results Heading text: "+ resultHeadingLabel);
       return resultHeadingLabel;
    }

    // --------- Navigation to Retirement Calculator page --------- //
    public open(){
        Logger.info('Navigating to Retirement Calculator')
        return super.open('/insights-tools/retirement-calculator.html');
        Logger.pass('Navigation to Retirement Calculator is completed sucessfully.')
    }


}
export default new RetirementCalculator();