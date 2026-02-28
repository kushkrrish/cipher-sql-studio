function formatErrorMesssage(error) {
    const message = error.message || error ||'';

    if (message.includes('relation') && message.includes('does not exist')) {
        const table = message.match(/"([^"]+)"/)?.[1] || 'unknown';

        return `The table "${table}" does not exist. Please check your query and ensure the table name is correct.`;


    }


    if (message.includes('column') && message.includes('does not exist')) {
        const col = message.match(/"([^"]+)"/)?.[1] || 'unknown';
        return `The column "${col}" does not exist. Please check your query and ensure the column name is correct.`;


    }

    if (message.includes('syntax error')) {
        return `SQL syntax error-- Please check your query for any syntax issues and try again.`
    }

    if (message.includes('Only SELECT')) {
        return `Only SELECT queries are allowed. DROP, DELETE, INSERT etc. are blocked.`
    }

   if (message.includes('ambiguous')) {
    return `Ambiguous column name — specify the table like "tablename.columnname".`
  } 

    if(message.includes('Dangerous')){
        return `Your query contains potentially dangerous operations (like DROP, DELETE, INSERT, UPDATE, ALTER, TRUNCATE, CREATE, GRANT, REVOKE). Please revise your query to only include SELECT statements.`
    }
    return message;
}

module.exports = { formatErrorMesssage };