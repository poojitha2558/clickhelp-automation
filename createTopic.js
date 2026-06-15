const axios = require("axios");

async function test() {
  try {
    const username = process.env.CLICKHELP_USERNAME;
    const apiKey = process.env.CLICKHELP_API_KEY;

    const authToken = Buffer.from(
      `${username}:${apiKey}`
    ).toString("base64");

    const response = await axios.get(
      "https://poojithameinfinity.try.clickhelp.co/api/v1/projects",
      {
        headers: {
          Authorization: `Basic ${authToken}`
        }
      }
    );

    console.log(
      JSON.stringify(response.data, null, 2)
    );
  } catch (error) {
    console.error(
      error.response?.data || error.message
    );
  }
}

test();//replace with your own code to create a topic using the ClickHelp API. The above code is just an example of how to authenticate and make a GET request to retrieve projects. You can modify it to make a POST request to create a topic.
//just for testing