Modificar archivos:
- app.config.ts ->
  providers: [provideExperimentalZonelessChangeDetection()]
  withComponentInputBinding()
  provideHttpClient(withFetch())
- angular.json -> agregar "changeDetection": "OnPush"
- tsconfig.json ->
  "baseUrl": "./",
  //Esto es para las importaciones en vez del import largo solo la carpeta
  "paths": {
  "@app/*":[
    "src/app/*"
  ]}
  //ahi mismo puede configurarse los environmet, core, shared
