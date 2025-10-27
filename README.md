# Script for showing TVM instructions coverage

## Usage

0. Install `node`, `npm` ([instruction](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)) and `yarn` ([instruction](https://classic.yarnpkg.com/lang/en/docs/install)).
1. Install dependencies:
   ```
   yarn install
   ```
2. Run script:
   ```
    yarn ts-node index.ts <path-to-boc-file> <path-to-file-with-coverage>
   ```

File with coverage can be obtained, for example, with TSA option `--covered-instructions-list`.

## Coverage format

Text file. Each line contains two values: hash and offset. 

Example:

```
CCD13D21FA0531A25F3039281A41B654B96418CEB9426A3AD050E959C586078C 40
AA782CA96CF8C9CBC5AF81B9A462AB6AFBA0D68BF01692082B92F73D042D355C 0
AA782CA96CF8C9CBC5AF81B9A462AB6AFBA0D68BF01692082B92F73D042D355C 16
AA782CA96CF8C9CBC5AF81B9A462AB6AFBA0D68BF01692082B92F73D042D355C 24
AA782CA96CF8C9CBC5AF81B9A462AB6AFBA0D68BF01692082B92F73D042D355C 40
```
