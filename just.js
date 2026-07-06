let arr = [10, 4, 5, 78, 999, 44, 25, 49, 800 , 32, 195];
           

let FhighNum = arr[0];
let ShighNum = -Infinity;
console.log(ShighNum);
for (let x = 1; x < arr.length; x++) {

    if (arr[x] > FhighNum) {  // 4>10
        ShighNum = FhighNum;
        FhighNum = arr[x];
    }

    else if (arr[x] > ShighNum && arr[x] < FhighNum) {  // 78>10  78<78
        ShighNum = arr[x];
    }
}
console.log(FhighNum);
console.log(ShighNum);