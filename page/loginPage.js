class LoginPage{
    constructor(page) {
        this.page= page;
        this.usernameinput= page.locator('[data-test="username"]');
        this.passwordinput= page.locator('[data-test="password"]');
        this.buttonlogin= page.locator('[data-test="login-button"]');

        this.errormessage= page.locator('[data-test="error"]');
        
    }
    async goto(){
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username,password){
        await this.usernameinput.fill(username);
        await this.passwordinput.fill(password);
        await this.buttonlogin.click();
    }

    async geterrormessage(){
        return await this.errormessage.textContent();
    }

}
module.exports = {LoginPage};

class Loginsauce{
    constructor(page) {
        this.page=page;
        this.usernameinput= page.locator('[data-test="username"]');
        this.passwordinput= page.locator('[data-test="password"]');
        this.buttonlogin=page.locator('[data-test="login-button"]');
        this.errormessage= page.locator('[data-test="error"]');
    }
    async goto(){
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username,password){
        await this.usernameinput.fill(username);
        await this.passwordinput.fill(password);
        await this.buttonlogin.click();
    }
    async get_error(){
        return await this.errormessage.textContent();
    }
}
module.exports = {Loginsauce};

