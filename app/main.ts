//------------------------------------
// Function to get your web app's info
//------------------------------------
export const getAppInfo = async () => {
  const response = await fetch('./metadata.json');
  const info = await response.json();
  return info;
};

const app = async () => {
  const appInfo = await getAppInfo();
  console.log(appInfo, 'cool');
  console.log(`Running version ${appInfo.version} built on ${appInfo.buildDate}`);

  //-------------------------------------------------
  // This module loads immediately the web page loads
  //-------------------------------------------------
  const { dummyConsole } = await import(
    /* webpackChunkName: "dummy.console" */
    /* webpackExclude: /\.d\.ts$/ */
    './dummy/console'
  );
  dummyConsole();

  //----------------------------------------------------------
  // This module will not be loaded until you click the button
  //----------------------------------------------------------
  const lazyLoadButton = document.querySelector('#lazy-load-me');
  lazyLoadButton?.addEventListener('click', async () => {
    const { dummyLazyLoadExample } = await import(
      /* webpackChunkName: "dummy.example" */
      /* webpackExclude: /\.d\.ts$/ */
      './dummy/example'
    );
    dummyLazyLoadExample();
  });
};

app();
