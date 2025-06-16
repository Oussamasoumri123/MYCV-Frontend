import React from 'react'

const CvStyles = React.memo(() => {
    const styles = `
            @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');
            .font-montserrat {
                font-family: "Montserrat", serif;
                font-optical-sizing: auto;
                font-weight: 400;
                font-style: normal;
            }
            .font-montserrat-medium {
                font-family: "Montserrat", serif;
                font-optical-sizing: auto;
                font-weight: 500;
                font-style: normal;
            }
            .font-montserrat-bold {
                font-family: "Montserrat", serif;
                font-optical-sizing: auto;
                font-weight: 700;
                font-style: normal;
            }
            .font-montserrat-semibold {
                font-family: "Montserrat", serif;
                font-optical-sizing: auto;
                font-weight: 600;
                font-style: normal;
            }
    `
    return (
        <style>
            {styles}
        </style>
    )
})

export default CvStyles