export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { pink: '#F8DCE8', lav: '#E9E1FA', cream: '#FFF9F3', ink: '#39323B' },
    fontFamily: { display: ['Pacifico', 'cursive'], body: ['Fredoka', 'system-ui', 'sans-serif'] },
    boxShadow: { soft: '0 10px 30px -10px rgba(57,50,59,.22)' },
    keyframes: {
      pop: { '0%': { transform: 'scale(.4)', opacity: 0 }, '35%': { transform: 'scale(1.12)', opacity: 1 }, '100%': { transform: 'scale(1)', opacity: 1 } },
      flash: { '0%': { opacity: 1 }, '100%': { opacity: 0 } },
      float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
    },
    animation: { pop: 'pop .6s ease-out', flash: 'flash .35s ease-out forwards', float: 'float 5s ease-in-out infinite' },
  } },
  plugins: [],
};
