#!/usr/bin/env node
import { App } from "aws-cdk-lib/core";
import { LinuxStack } from "../lib/linux-stack";

const app = new App();

new LinuxStack(app, "LinuxStack", {});
