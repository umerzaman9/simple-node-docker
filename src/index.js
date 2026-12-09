console.log(`Hello, Docker! The current date and time is: ${new Date()
        .toLocaleString('en-US',
            { 
                dateStyle: 'medium', 
                timeStyle: 'medium', 
                hour12: true,
                timeZone: 'Asia/Karachi'
            })}`);
