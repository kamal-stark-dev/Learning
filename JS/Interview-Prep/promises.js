// Promises

async function getData() {
  try {
    let resultFromServer = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );

    if (!resultFromServer.ok) {
      throw new Error(`HTTP Error: ${resultFromServer.status}`);
    }

    let data = await resultFromServer.json();

    console.log(data);
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

getData();

let a = 10,
  b = 10;

console.log(a + b);

// creating a promise

const testPromise = new Promise((resolve, reject) => {
  const result = 5 + 5;

  if (result === 10) {
    resolve("Fulfilled");
  } else {
    reject("Rejected");
  }
});

testPromise
  .then((message) => {
    console.log(message);
  })
  .catch((message) => console.error(message));
