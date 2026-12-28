import { assert } from '@quenk/test/lib/assert';
import {
    apply,
    apply3,
    apply4,
    apply5,
    curry,
    curry3,
    curry4,
    curry5,
    flip,
    memoize
} from '../../src/data/function';

describe('function', () => {
    const f = (...xs: number[]) => xs.reduce((s, x) => s * x);

    describe('memoize', () => {
        it('should cache each input separately for each wrapper', () => {
            let calls = 0;
            const double = (n: number) => {
                calls++;
                return n * 2;
            };
            const cached = memoize(double);

            assert(cached(0)).equal(0);
            assert(cached(2)).equal(4);
            assert(cached(0)).equal(0);
            assert(calls).equal(2);
            assert(memoize(double)(0)).equal(0);
            assert(calls).equal(3);
        });

        it('should cache undefined and compare objects by reference', () => {
            let calls = 0;
            const read = memoize((input: { value?: number }) => {
                calls++;
                return input.value;
            });
            const key = {};

            assert(read(key)).undefined();
            assert(read(key)).undefined();
            assert(read({})).undefined();
            assert(calls).equal(2);
        });

        it('should retry an input after a thrown error', () => {
            let calls = 0;
            const cached = memoize((n: number) => {
                if (++calls === 1) throw new Error('first call');
                return n;
            });

            assert(() => cached(4)).throw();
            assert(cached(4)).equal(4);
            assert(cached(4)).equal(4);
            assert(calls).equal(2);
        });
    });

    describe('curry', () => {
        it('should work', () => {
            assert(curry(f)(1)(2)).equal(2);
            assert(curry3(f)(1)(2)(3)).equal(6);
            assert(curry4(f)(1)(2)(3)(4)).equal(24);
            assert(curry5(f)(1)(2)(3)(4)(5)).equal(120);
        });
    });

    describe('flip', () => {
        it('should flip arguments', () => {
            let f = (n: number) => (s: string) => [s, n];
            let flipped = flip(f);

            assert(flipped('num')(1)).equate(['num', 1]);
        });
    });

    describe('apply', () => {
        it('should apply arguments', () => {
            let f = apply((a: number, b: number) => a + b, 10);
            assert(typeof f === 'function').true();
            assert(f(10)).equal(20);
        });
    });

    describe('apply3', () => {
        it('should apply arguments', () => {
            let f = apply3(
                (a: number, b: number, c: number) => a + b + c,
                10,
                20
            );
            assert(typeof f === 'function').true();
            assert(f(30)).equal(60);
        });
    });

    describe('apply4', () => {
        it('should apply arguments', () => {
            let f = apply4(
                (a: number, b: number, c: number, d: number) => a + b + c + d,
                10,
                20,
                30
            );
            assert(typeof f === 'function').true();
            assert(f(60)).equal(120);
        });
    });

    describe('apply5', () => {
        it('should apply arguments', () => {
            let f = apply5(
                (a: number, b: number, c: number, d: number, e: number) =>
                    a + b + c + d + e,
                10,
                20,
                30,
                40
            );
            assert(typeof f === 'function').true();
            assert(f(100)).equal(200);
        });
    });
});
