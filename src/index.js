console.log(`Hello, Docker! Current date and time is: ${new Date()
        .toLocaleString('en-US',
            { 
                dateStyle: 'medium', 
                timeStyle: 'medium', 
                hour12: true,
                timeZone: 'Asia/Karachi'
            })}`);
