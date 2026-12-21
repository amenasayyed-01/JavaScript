// Async and await make asynchronous code easier to write and understand.

async function greet() {
    let result = await Promise.resolve("Hello JavaScript");

    console.log(result);
}

greet();