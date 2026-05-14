import {test} from './Fixtures';

test('Fixtures use', async({login,logout})=>{
    await login.goto();
    await login.login("Admin","admin123");
    await logout.logout();
})