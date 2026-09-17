export const environment = {
  production: true,
  imageUrlBase: 'assets/images/',
  loginAPI: 'http://localhost/login.API/api/Login',
  loginAPIUser: 'http://localhost/login.API/api/Login/LoginUser',
  signUpAPIUser: 'https://localhost:7059/api/SignUp/signUpUser'
};

// production or distribution build
// ng build --aot --base-href /golf-scoring-app/ --configuration production
// ng build --aot --base-href /golf-scoring-app/ --configuration production --watch
// ng build --aot --base-href /golf-scoring-app/ --configuration production --watch --poll=2000
// ng build --aot --base-href /golf-scoring-app/ --configuration production --output-path ../golf-scoring-app
