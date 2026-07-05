# Linux box

Quickly scaffold an EC2 instance on AWS for testing, experimenting, or learning Linux in a remote environment — then tear it down when you're done. No forgotten resources, no surprise bills.

## Zero Spend

A zero-spend budget is included to alert you if you accidentally leave resources running. Create it with:

```bash
aws budgets create-budget --account-id {account-id} --budget file://budget.json
```

The `$0.01` limit is intentional — AWS doesn't accept `$0.00`.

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
