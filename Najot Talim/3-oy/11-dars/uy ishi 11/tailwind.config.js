/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"], theme: {
        extend: {
            backgroundColor: {
                'headerColor': 'rgba(27, 28, 55, 1)', 'btnBgColor': 'rgba(117, 121, 255, 1)',
            }, textColor: {
                'headingColor': '#222145'
            }, fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
            }, screens: {
                'xsm': '480px', '2xsm': '0px',
            },
        },
    }, plugins: [

    ],
}