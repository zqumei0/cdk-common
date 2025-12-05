import { App, Stack } from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { ExampleConstruct } from "../lib/example-construct";

describe("ExampleConstruct", () => {
  test("creates construct", () => {
    const app = new App();
    const stack = new Stack(app, "TestStack");

    new ExampleConstruct(stack, "TestConstruct", {
      exampleProp: "test",
    });

    Template.fromStack(stack);

    // Add your assertions here
    // Example: template.resourceCountIs('AWS::S3::Bucket', 1);
  });
});
