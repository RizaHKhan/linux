import { App } from 'aws-cdk-lib/core';
import { Template } from 'aws-cdk-lib/assertions';
import * as Linux from '../lib/linux-stack';

test('EC2 instance created', () => {
  const app = new App();
  const stack = new Linux.LinuxStack(app, 'MyTestStack');
  const template = Template.fromStack(stack);

  template.hasResourceProperties('AWS::EC2::Instance', { });
});
