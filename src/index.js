console.log(`Hello, Docker! Current day and date: ${new Date()
        .toLocaleString('en-US',
            { 
                dateStyle: 'medium', 
                timeStyle: 'medium', 
                hour12: true,
                timeZone: 'Asia/Karachi'
            })}`);
