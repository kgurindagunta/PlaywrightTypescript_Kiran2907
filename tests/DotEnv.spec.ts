import {test, expect} from '@playwright/test';

test('should load environment variables from .env file', async ({page}) => {
  // Assuming you have a .env file with BASE_URL and HEADLESS variables
  const baseURL = process.env.BASE_URL;
  const headless = process.env.HEADLESS;

  console.log('BASE_URL:', baseURL);
  console.log('HEADLESS:', headless);
    // Validate that the environment variables are loaded correctly 
})