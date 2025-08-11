// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { trace } from 'console';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  
  
  //Here you specify execution directory
  testDir: './tests',


//This is default global timeout
 timeout:120000,


 //This timeout applied to expect statement
 expect:{
  timeout:120000
 },

 //Reporter to use
 reporter:'html',
  

  use: {
    
    browserName:'chromium',
     //browserName:'firefox',
      //browserName:'webkit',
      headless : false, // This forces browser to run in headed mode by default
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    
    screenshot:'on',

     video: 'on',
    trace:'retain-on-failure' //off,on
  },


});

module.exports = config

