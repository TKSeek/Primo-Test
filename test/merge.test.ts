import {merge} from '../src/merge';

describe('merge function', () => {

    test('merge normal arrays', () => {
        const c1=[1, 8, 11, 15];
        const c2=[2, 7, 13, 14];
        const c3=[20, 11, 5, 3];

        const result = merge(c1, c2, c3);

        expect(result).toEqual([1,2,3,5,7,8,11,11,13,14,15,20]);
    });

    test('merge empty arrays', () => {

        const result = merge([], [], []);

        expect(result).toEqual([]);
    });

    test('merge some arrays are empty', () => {

        const c2=[2, 7, 13, 14];

        const result = merge([], c2, []);

        expect(result).toEqual([2,7,13,14]);
    });

    test('merge with negatives', () => {

        const c1=[-11,-8,-1];
        const c2=[-12,-7,-2];
        const c3=[-20,-15,1];

        const result = merge(c1, c2, c3);

        expect(result).toEqual([-20,-15,-12,-11,-8,-7,-2,-1,1]);
    });
})