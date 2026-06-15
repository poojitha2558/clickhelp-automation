const axios = require("axios");

async function createTopic() {
  try {
    const username = process.env.CLICKHELP_USERNAME;
    const apiKey = process.env.CLICKHELP_API_KEY;

    const authToken = Buffer.from(
      `${username}:${apiKey}`
    ).toString("base64");

    const prTitle = process.env.PR_TITLE || "No Title";
    const prBody = process.env.PR_BODY || "No Description";
    const prAuthor = process.env.PR_AUTHOR || "Unknown";
    const prUrl = process.env.PR_URL || "";

    const topicId = `pr-${Date.now()}`;

    const clickHelpBody = `
      <h1>${prTitle}</h1>

      <h2>Summary</h2>
      <p>${prBody}</p>

      <h2>Pull Request Details</h2>

      <ul>
        <li><b>Author:</b> ${prAuthor}</li>
        <li><b>PR URL:</b> <a href="${prUrl}">${prUrl}</a></li>
      </ul>

      <h2>Implementation Notes</h2>

      <p>
        This topic was automatically generated
        from a GitHub Pull Request.
      </p>
    `;

    const response = await axios.post(
      "https://poojithameinfinity.try.clickhelp.co/api/v1/projects/project-sample-project/articles",
      {
        id: topicId,

        projectId: "project-sample-project",

        tocNodeId:
          "68a599dc-8f1c-4199-b48b-84a02f4997df",

        title: prTitle,

        body: clickHelpBody
      },
      {
        headers: {
          Authorization: `Basic ${authToken}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("TOPIC CREATED");
    console.log(response.data);

  } catch (error) {
    console.error(
      "ERROR:",
      JSON.stringify(
        error.response?.data,
        null,
        2
      )
    );

    process.exit(1);
  }
}

createTopic();//testing commit