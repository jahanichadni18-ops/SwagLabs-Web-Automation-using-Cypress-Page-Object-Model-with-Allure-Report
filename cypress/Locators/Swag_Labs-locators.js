class Swag_Labs_locatorsPage {
  /******************************************
     *  Case Register locators  *
     * ****************************************/
  
  Username = "//input[@id='user-name']"
  Password = "//input[@id='password']"
  Login = "//input[@id='login-button']"
  Products = "//span[@class='title']"

  Filter = "//select[@class='product_sort_container']"

  AddToCart1 = "//button[@id='add-to-cart-sauce-labs-backpack']"
  AddToCart2 = "//button[@id='add-to-cart-sauce-labs-bike-light']"
  AddToCart3 = "//button[@id='add-to-cart-sauce-labs-bolt-t-shirt']"
  Shopping = "//a[@class='shopping_cart_link']"

  Remove = "(//button[@class='btn btn_secondary btn_small cart_button'])[2]"

  Checkout = "//button[@id='checkout']"
  FirstName = "//input[@id='first-name']"
  LastName = "//input[@id='last-name']"
  PostalCode = "//input[@id='postal-code']"
  Continue = "//input[@id='continue']"
  Finish = "//button[@id='finish']"
  
  ThreeDot = "//button[@id='react-burger-menu-btn']"
  Logout = "//a[@id='logout_sidebar_link']"
}
export default Swag_Labs_locatorsPage;