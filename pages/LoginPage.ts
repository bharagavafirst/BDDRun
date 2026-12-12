import { BasePage } from './BasePage';
import { expect} from '@playwright/test'
export class LoginPage extends BasePage {

    username = '#identifier-11';
    password = '#password-14';
    //loginButton = '#Login'; 
    
    validationmessage = '#error-message-unique-id-14';
    url = 'https://login.salesforce.com/';

    async geturl()
    {
     await expect(this.page).toHaveURL(this.url);
    }
  
    async getvalidationmesage(validation:string)
    {
     await expect(this.page.locator(this.validationmessage)).toHaveText(validation);

    }

    async login(user: string, pass: string) {
        await this.type(this.username, user);
        await this.page.getByRole('button', { name: 'Continue' }).click();
        await this.page.waitForTimeout(5000);
        await this.type(this.password, pass);
        await this.page.getByRole('button', { name: 'Log In' }).click();
        await this.page.waitForTimeout(5000);
    }

  

    
}