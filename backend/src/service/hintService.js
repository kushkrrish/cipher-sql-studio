const Groq = require("groq-sdk");
const { GROQ_API_KEY } = require("../config/serverConfig");
const groq = new Groq({ 
  apiKey: GROQ_API_KEY 
});

const getHint = async (question, userSql, errorMessage = null,sampleTables) => {
  
  
 const tableInfo = sampleTables.map(table => {
    const columns = table.columns.map(c => `${c.columnName} (${c.dataType})`).join(", ")
    return `Table "${table.tableName}": ${columns}`
  }).join("\n")

  const userContent = errorMessage
    ? `Assignment question: "${question}"
       Available tables:
       ${tableInfo}
       Student's SQL: "${userSql}"
       Error they got: "${errorMessage}"
       Explain what went wrong simply and give a small nudge to fix it.`
    : `Assignment question: "${question}"
       Available tables:
       ${tableInfo}
       Student's SQL so far: "${userSql || "nothing written yet"}"
       Give a helpful hint.`

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are a friendly SQL tutor.
                  Rules:
                  - NEVER give the full solution or write SQL for the student
                  - Max 2-3 sentences only
                  - Use the actual table and column names from the schema when hinting
                  - If there is an error, explain it simply and nudge to fix it
                  - Be encouraging and direct`
      },
      {
        role: "user",
        content: userContent
      }
    ],
    max_tokens: 100,
    temperature: 0.3,
  })

  return response.choices[0].message.content
}

module.exports = { getHint };

