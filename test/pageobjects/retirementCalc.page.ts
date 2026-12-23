import { $ } from '@wdio/globals'
import Page from './page.js';
import ElementUtility from '../utils/elementUtility.utils.js';
import ExceptionUtility from '../utils/exceptionUtility.utils.ts';
import Logger from '../utils/logger.ts';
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

    public get resultMessage() {
        return $('#result-message');
    }


    public get currentIncomeResult(){
        return $('#current-income');
    }
    public get retirementAmountResult() {
        return $('#retirement-amount-results');
    }

    public get currentSavingsResult() {
        return $('#current-savings-results');
    }

    // --------- Retirement Calculator Action Methods --------- //

    public async rejectCookies(): Promise<void> {
        try {
            const cookieButton = this.rejectCookiesBtn;

            if (await cookieButton.isDisplayed()) {
                await cookieButton.waitForClickable({
                    timeout: TIMEOUTS.ELEMENT_WAIT
                });

                await cookieButton.click();
                Logger.info('Optional cookies rejected successfully');
            } else {
                Logger.info('Cookie consent popup not displayed. Continuing.');
            }
        } catch (error) {
            ExceptionUtility.handleException(
                error,
                'Rejecting optional cookies'
            );
        }
    }


    public async getPageHeading(): Promise<string>{
        try{
            await this.pageHeading.waitForDisplayed();
            const heading = await this.pageHeading.getText();
            return heading;
        }
       catch (error){
            ExceptionUtility.handleException(error,'Page Heading');
       }
    }

    public async getRequiredFieldAlertText(): Promise<string>{
        try{
            await this.requiredFieldAlert.waitForDisplayed();
            const requiredAlertText = await this.requiredFieldAlert.getText();
            return requiredAlertText;
        }
        catch (error){
            ExceptionUtility.handleException(error,'Required Field Error Alert');
        }

    }

    public async enterCurrentAge(age: string): Promise<void>{
        await ElementUtility.setInputValue(this.inputCurrentAge,age,"Curret age")
    }

    public async enterRetirementAge(retirementAge: string): Promise<void>{

        await ElementUtility.setInputValue(this.inputRetirementAge,retirementAge,"Retirement Age")
    }

    public async showAlertForInvalidAge(): Promise<string>{
        try{
            await this.alertInvalidAge.waitForDisplayed();
            const ageErrorMessage = await this.alertInvalidAge.getText();
            return ageErrorMessage;
        }
        catch (error){
            ExceptionUtility.handleException(error, 'Invalid Age error alert');
        }

    }
    public async enterCurrentIncome(annualIncome: number): Promise<void>{

          await ElementUtility.setInputValue(this.inputCurrentIncome,annualIncome, 'Current Income');

    }
    public async enterSpouseIncome(spouseIncome: number): Promise<void>{

            await ElementUtility.setInputValue(this.inputSpouseIncome, spouseIncome, 'Spouse Income');

    }

    public async enterRetirementSavingsBalance(savingBalance: number): Promise<void>{

            await ElementUtility.setInputValue(
                this.inputCurrentSavingsBalance,savingBalance,'Retirement Savings Balance');

    }

    public async enterSavingEachYear(savingEachYear: string): Promise<void>{

        await ElementUtility.setInputValue(this.inputCurrentlySavingEachYear,savingEachYear,'Savings Each Year')
    }

    public async enterRateOfIncrease(rate: string): Promise<void>{

        await ElementUtility.setInputValue(this.inputRateOfIncrease,rate,'Rate of Increase')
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
            await ElementUtility.setInputValue(
                this.inputSocialSecurityOverrideAmount,overrideAmount, 'Social Security Override Amount');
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

    public async getCurrentIncomeValue():Promise<string>{
        return await this.currentIncomeResult.getText();
    }

    public async getRetirementAmount(): Promise<string> {
        return await this.retirementAmountResult.getText();
    }

    public async getCurrentSavings(): Promise<string> {
        return await this.currentSavingsResult.getText();
    }


    public async getSpouseIncomeValue(): Promise<string> {
        return await this.inputSpouseIncome.getValue();
    }

    public async getAnnualSavingsValue(): Promise<string> {
        return await this.inputCurrentlySavingEachYear.getValue(); //inputRateOfIncrease
    }
    public async getSavingsIncreaseRateValue(): Promise<string> {
        return await this.inputRateOfIncrease.getValue();
    }

    public async getSocialSecurityOverrideAmountValue(): Promise<string> {
        return await this.inputSocialSecurityOverrideAmount.getValue();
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

    public async isDefaultValuesModalDisplayed(): Promise<boolean> {
        return await this.defaultCalculatorValuesHeading
            .isDisplayed()
            .catch(() => false);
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
        await ElementUtility.setInputValue(this.inputAdditionalIncome, amount, 'Additional Income');
    }

    public async enterRetirementDuration(duration: string): Promise<void> {
        await ElementUtility.setInputValue(this.inputRetirementDuration,duration,'Retirement Duration');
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

    public async enterExpectedInflationRate(expectedInflationRate: string): Promise<void> {
            await ElementUtility.setInputValue(
                this.inputExpectedInflationRate,expectedInflationRate,'Expected Inflation Rate');
    }
    public async enterFinalRetirementAnnualIncome(finalRetirementAnnualAmount: string): Promise<void> {

            await ElementUtility.setInputValue(
                this.inputFinalRetirementAnnualIncome,finalRetirementAnnualAmount, 'Final Retirement Annual Income');
    }
    public async enterPreRetirementROI(preRetirementROI: string): Promise<void> {
            await ElementUtility.setInputValue(this.inputPreRetirementROI,preRetirementROI,'Pre Retirement ROI');

    }
    public async enterPostRetirementROI(postRetirementROI: string): Promise<void> {

            await ElementUtility.setInputValue(this.inputPostRetirementROI,postRetirementROI,'Post Retirement ROI');
    }

    public async getAdditionalIncomeValue(): Promise<string> {
        return await this.inputAdditionalIncome.getValue();
    }

    public async getRetirementDurationValue(): Promise<string> {
        return await this.inputRetirementDuration.getValue();
    }

    public async getFinalRetirementAnnualIncomeValue(): Promise<string> {
        return await this.inputFinalRetirementAnnualIncome.getValue();
    }

    public async getPreRetirementROIValue(): Promise<string> {
        return await this.inputPreRetirementROI.getValue();
    }

    public async getPostRetirementROIValue(): Promise<string> {
        return await this.inputPostRetirementROI.getValue();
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
    public async getResultHeading():Promise<string>{
        try{
            await this.labelResult.waitForDisplayed({timeout:TIMEOUTS.ELEMENT_WAIT});
            const resultHeadingLabel =  await this.labelResult.getText();
            return resultHeadingLabel;
        }
        catch (error){
            ExceptionUtility.handleException(error,'Result Page Heading')
        }

    }

    public async getResultMessage(): Promise<string> {
        await this.resultMessage.waitForDisplayed({
            timeout: TIMEOUTS.ELEMENT_WAIT
        });
        return await this.resultMessage.getText();
    }

    public async isResultHeadingDisplayed(): Promise<boolean> {
        return await this.labelResult.isDisplayed().catch(() => false);
    }




    // --------- Navigation to Retirement Calculator page --------- //
    public async navigateRetirementCalculator():Promise<void>{
        try{
            Logger.info('Navigating to Retirement Calculator')
            await super.open('/insights-tools/retirement-calculator.html');
            Logger.pass('Navigation to Retirement Calculator is completed sucessfully.');
        }
        catch (error){
            ExceptionUtility.handleException(
                error,'Securian Retirement Calculator open')
        }

    }


}
export default new RetirementCalculator();