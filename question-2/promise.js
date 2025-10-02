function resolvedPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Delayed success!');
    }, 500);
  });
}

function rejectedPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject('Delayed exception!');
    }, 500);
  });
}
resolvedPromise()
  .then(message => console.log('Resolved:', message))
  .catch(error => console.log('Error:', error));
rejectedPromise()
  .then(message => console.log('Resolved:', message))
  .catch(error => console.log('Rejected:', error));
