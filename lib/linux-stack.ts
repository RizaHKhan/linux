import { Stack, StackProps } from "aws-cdk-lib/core";
import { Construct } from "constructs";
import { Networking, Compute } from "./constructs";

export class LinuxStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const name = "SessionManagerApp";

    const { vpc, securityGroup } = Networking(this, name);
    Compute(this, name, { vpc, securityGroup });
  }
}
