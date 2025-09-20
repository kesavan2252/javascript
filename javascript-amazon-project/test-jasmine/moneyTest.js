import { formatCurrency } from "../scripts/utils/money.js";


describe('test Suite : format Currency', () =>{
    it('converts cents into dollars',() =>{
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('test with 0 ', () => {
        expect(formatCurrency(0)).toEqual('0.00');
    });
});