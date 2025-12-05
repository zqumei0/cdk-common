# cdk-common

CDK Construct Library for personal usage

## Installation

```bash
npm install cdk-common
```

## Usage

```typescript
import { Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
// Import your constructs from this library
// import { MyConstruct } from 'cdk-common';

export class MyStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // Use your constructs here
    // new MyConstruct(this, 'MyConstruct', {
    //   // props
    // });
  }
}
```

## Development

### Useful commands

- `npm run build` - Compile TypeScript to JavaScript
- `npm run watch` - Watch for changes and compile
- `npm run test` - Run Jest unit tests
- `npm run lint` - Lint the code
- `npm run prettier` - Format the code

### Publishing

```bash
npm run build
npm test
npm publish
```
