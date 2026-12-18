const promise1 =new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve({
            username: "FO - Sarthak",
            location: "IFA"
        });
    } else {
        reject(new Error("User not found"));
    }
});
const promise2 =new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve({
            orderno: "3009",
            product: "MIG-27"
    });
    } else {
        reject(new Error("order not found"));
    }
});
// Promise.all([promise1,promise2]).then((response) => {
//    console.log(response);
// })
// .catch((error) => {
//    console.log(error.name)
// });
// Promise.race([promise1,promise2]).then((response) => {
//     console.log(response);
// })
// .catch((error) => {
//     console.log(error.name)
// });
// Promise.allSettled([promise1,promise2]).then((response) => {
//    console.log(response);
// })
// .catch((error) => {
//    console.log(error.name)
// });
Promise.any([promise1,promise2]).then((response) => {
   console.log(response);
})
.catch((error) => {
   console.log(error.message)
});