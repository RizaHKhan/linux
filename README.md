# Linux box

Quickly scaffold an EC2 instance on AWS for testing, experimenting, or learning Linux in a remote environment — then tear it down when you're done. No forgotten resources, no surprise bills.

## Useful commands

- `npm run build` compile typescript to js
- `npm run watch` watch for changes and compile
- `npm run test` perform the jest unit tests
- `npx cdk deploy` deploy this stack to your default AWS account/region
- `npx cdk diff` compare deployed stack with current state
- `npx cdk synth` emits the synthesized CloudFormation template

## Connecting to EC2 Instance via SSM

```bash
aws ssm start-session --target {id} --profile ops
```
