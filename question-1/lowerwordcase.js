function lowerCaseWords(arr) {
  return new Promise((resolve, reject) => {
    try {
      const result = arr
        .filter(item => typeof item === 'string')
        .map(word => word.toLowerCase());
      resolve(result);
    } catch (error) {
      reject(error);
    }
  });
}
const mixedArray = ['PIZZA', 10, true, 25, false, 'Wings'];
lowerCaseWords(mixedArray)
  .then(result => console.log(result)) 
  .catch(error => console.error(error));
