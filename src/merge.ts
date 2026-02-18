export function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {

    const result: number[] = [];

    // Reverse collection_3 from max -> min to min -> max
    const reverse_3 = collection_3.reverse();

    let c1=0;
    let c2=0;
    let c3=0;

    while (
        c1 < collection_1.length ||
        c2 < collection_2.length ||
        c3 < reverse_3.length
    ) {
        const val1 = c1 < collection_1.length ? collection_1[c1] ?? Infinity: Infinity;
        const val2 = c2 < collection_2.length ? collection_2[c2] ?? Infinity: Infinity;
        const val3 = c3 < reverse_3.length ? reverse_3[c3] ?? Infinity: Infinity;

        const min = Math.min(val1, val2, val3);

        result.push(min);

        if(min === val1) 
            c1++;
        else if (min === val2)
            c2++;
        else 
            c3++;

    }

    return result;
}