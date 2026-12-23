
import {
    RetirementCalculatorTestData,
    DefaultValuesTestData
} from '../testdata/types/testData.types.js';

class TestDataValidator {

    public static validateRetirementCalculatorData(
        data: RetirementCalculatorTestData[]
    ): void {

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error('Retirement calculator test data must be a non-empty array.');
        }

        data.forEach((item, index) => {

            const requiredStringFields = [
                'testCase',
                'scenario',
                'currentAge',
                'retirementAge',
                'annualSavings',
                'savingsIncreaseRate',
                'socialSecurityBenefits',
                'maritalStatus'
            ];

            requiredStringFields.forEach(field => {
                if (typeof item[field as keyof RetirementCalculatorTestData] !== 'string') {
                    throw new Error(
                        `Invalid ${field} in retirement calculator test data at index ${index}.`
                    );
                }
            });

            const requiredNumberFields = [
                'currentIncome',
                'spouseIncome',
                'currentSavings',
                'socialSecurityOverrideAmount'
            ];

            requiredNumberFields.forEach(field => {
                const value = item[field as keyof RetirementCalculatorTestData];

                if (typeof value !== 'number' || !Number.isFinite(value)) {
                    throw new Error(
                        `Invalid ${field} in retirement calculator test data at index ${index}.`
                    );
                }
            });

            if (!['Yes', 'No'].includes(item.socialSecurityBenefits)) {
                throw new Error(`Invalid Social Security choice at index ${index}.`);
            }

            if (!['Single', 'Married'].includes(item.maritalStatus)) {
                throw new Error(`Invalid marital status at index ${index}.`);
            }
        });
    }

    public static validateDefaultValuesData(
        data: DefaultValuesTestData[]
    ): void {

        if (!Array.isArray(data) || data.length === 0) {
            throw new Error('Default values test data must be a non-empty array.');
        }

        data.forEach((item, index) => {

            const requiredFields = [
                'testCase',
                'scenario',
                'additionalIncome',
                'retirementDuration',
                'includeInflationChoice',
                'finalPostRetirementAnnualIncome',
                'preRetirementROI',
                'postRetirementROI'
            ];

            requiredFields.forEach(field => {
                if (typeof item[field as keyof DefaultValuesTestData] !== 'string') {
                    throw new Error(
                        `Invalid ${field} in default values test data at index ${index}.`
                    );
                }
            });

            if (!['Yes', 'No'].includes(item.includeInflationChoice)) {
                throw new Error(`Invalid inflation choice at index ${index}.`);
            }
        });
    }
}

export default TestDataValidator;
