// 1-masala
// function array(arr) {
//     for (let i = arr.length - 1; i >= 0; i--) {
//         let sum = 0;
//         for (let j = 0; j < arr.length; j++) {
//             sum += arr[j];
//         }
//
//         if (sum < 100) break;
//         arr.pop();
//     }
//     return arr;
// }
//
// let num = [20, 30, 40, 50];
// console.log(array(num));


// 2-masala

// function array(arr) {
//     arr.splice(-3);
//     return arr;
// }
//

// let num = [10, 20, 30, 40, 50, 60, 70, 80, 90];
// console.log(array(num));


// 3-masala

// function array(arr) {
//     arr.pop()
//     return arr
// }
//
// let num = [10, 20, 30, 80, 90]
// console.log(array(num))


// 4-masala

// function array(arr) {
//     for (let i = arr.length; i > 2; i--) {
//         arr.shift()
//     }
//     return arr
// }
//
// let num = ['Ali', 'Vali', 'Soli', 'Holi']
//
// console.log(array(num))

// 5-masala

// function array(arr) {
//     for (let i = arr.length; i > 1; i--) {
//         arr.shift(2)
//     }
//     return arr
// }
//
// let num = [1, 2, 3, 4, 5]
// console.log(array(num))

// 6-masala

// function array(arr) {
//     arr.shift()
//     for (let i = 0; i < arr.length; i++) {
//         arr[i] = arr[i] ** 2
//     }
//     return arr
// }
//
// let num = [1, 2, 3, 4, 5]
// console.log(array(num))

// 7-masala

// function array(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     while (sum <= 50) {
//         let son = Math.trunc(Math.random() * 10);
//         arr.unshift(son);
//         sum += son;
//     }
//     return arr;
// }
//
// let num = [5, 10];
// console.log(array(num));

// 8-masala

// function array(arr) {
//     arr.unshift('Olim');
//     if (arr.length > 5) {
//         arr.pop()
//     }
//     return arr
// }
//
// let num = ['Ali', 'Vali', 'Holiq', 'saodat', 'mlika']
// console.log(array(num))

// 9-masala

// function array(arr) {
//     let max;
//     arr.unshift(5, 6, 80, 450)
//     arr.sort((a, b) => a - b);
//     max = arr.pop()
//     return max
// }
//
// let num = [8, 5, 90, 44]
// console.log(array(num))

// 10-masala

// function array(arr) {
//     for (let i = arr.length; i <= 9; i++) {
//         arr.push(Math.trunc(Math.random() * 10));
//     }
//     return arr;
// }
//
// let num = [1, 2, 3, 4, 5];
// console.log(array(num))

// 11-masala

// function array(arr) {
//     arr.push(8, 5, 9)
//     arr.sort((a, b) => a - b)
//     return arr
// }
//
// let num = [4, 2, 3]
// console.log(array(num))

// 12-masala
// buni logikasini tushundim 50 foizini qilgandim ham lekin masivning ichidagi raqamlarni takrorlanishini qilalmadimda domla

// 13-masala

// function array(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         arr[i] = `*${arr[i]}*`;
//     }
//     return arr.toString()
// }
//
// let num = [5, 6, 7, 8, 52]
// let number = array(num)
// console.log(number)

// 14-masala

// function array(arr) {
//     let str = arr.toString()
//     if (str.includes('javascript')) {
//         return 'javascript bor'
//     }
// }
//
// let arr = ('html', 'css', 'javascript')
// let res = array(arr)
// console.log(res)

// 15-masala
// function array(arr) {
//     let uzun = arr[0].toString();
//
//     for (let i = 1; i < arr.length; i++) {
//         let str = arr[i].toString();
//         if (str.length > uzun.length) {
//             uzun = str;
//         }
//     }
//
//     return uzun;
// }
//
// const arr = ['salom', 'yaxshi', "hello"];
// console.log(array(arr));


// qiyin masalalar

// 1-masala

function sonniYozuvda(son) {
    if (son === 0) return "nol";

    const qismlar = ["", "ming", "million", "milliard"];
    let natija = "";
    let qismIndeksi = 0;

    function birlikniYozuvda(son) {
        switch (son) {
            case 1:
                return "bir";
            case 2:
                return "ikki";
            case 3:
                return "uch";
            case 4:
                return "to‘rt";
            case 5:
                return "besh";
            case 6:
                return "olti";
            case 7:
                return "yetti";
            case 8:
                return "sakkiz";
            case 9:
                return "to‘qqiz";
            default:
                return "";
        }
    }

    function onlikniYozuvda(son) {
        switch (son) {
            case 1:
                return "o‘n";
            case 2:
                return "yigirma";
            case 3:
                return "o‘ttiz";
            case 4:
                return "qirq";
            case 5:
                return "ellik";
            case 6:
                return "oltmish";
            case 7:
                return "yetmish";
            case 8:
                return "sakson";
            case 9:
                return "to‘qson";
            default:
                return "";
        }
    }

    function yuzlikniYozuvda(son) {
        switch (son) {
            case 1:
                return "bir yuz";
            case 2:
                return "ikki yuz";
            case 3:
                return "uch yuz";
            case 4:
                return "to‘rt yuz";
            case 5:
                return "besh yuz";
            case 6:
                return "olti yuz";
            case 7:
                return "yetti yuz";
            case 8:
                return "sakkiz yuz";
            case 9:
                return "to‘qqiz yuz";
            default:
                return "";
        }
    }
}

// 2-masala
// sortsiz qilolmadim