# TickOff Pipeline Deployment Guide

This guide explains how to deploy the CodePipeline infrastructure for the TickOff application using AWS CodeConnections.

## Prerequisites

### 1. Create S3 Bucket and DynamoDB Table for Terraform State

Before deploying the pipeline, you need to create the S3 bucket and DynamoDB table for Terraform state management:

#### S3 Bucket for State
```bash
# Create S3 bucket for dev environment
aws s3 mb s3://tickoff-terraform-state-dev --region us-east-1

# Create S3 bucket for prod environment  
aws s3 mb s3://tickoff-terraform-state-prod --region us-east-1

# Enable versioning
aws s3api put-bucket-versioning --bucket tickoff-terraform-state-dev --versioning-configuration Status=Enabled
aws s3api put-bucket-versioning --bucket tickoff-terraform-state-prod --versioning-configuration Status=Enabled
```

#### DynamoDB Table for State Locking
```bash
# Create DynamoDB table for dev environment
aws dynamodb create-table \
  --table-name tickoff-terraform-locks-dev \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1

# Create DynamoDB table for prod environment
aws dynamodb create-table \
  --table-name tickoff-terraform-locks-prod \
  --attribute-definitions AttributeName=LockID,AttributeType=S \
  --key-schema AttributeName=LockID,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region us-east-1
```

### 2. AWS CodeConnection

Create an AWS CodeConnection for GitHub:

1. **Navigate to AWS CodePipeline Console**
   - Go to AWS CodePipeline service
   - In the navigation pane, choose **Connections**

2. **Create Connection**
   - Choose **Create connection**
   - Select **GitHub** as the provider
   - Choose **Connect to GitHub**

3. **Configure Connection**
   - Enter a connection name (e.g., `tickoff-github-connection`)
   - Click **Connect to GitHub**
   - You'll be redirected to GitHub to authorize the connection
   - Grant access to your repository

4. **Complete Setup**
   - Return to AWS Console
   - Click **Connect** to complete the connection
   - Note the **Connection ARN** for use in the CloudFormation template

**Note**: The connection will initially be in `PENDING` status. You need to update it to `AVAILABLE` by clicking **Update pending connection** and completing the authorization.

## Deployment Steps

### Deploy Both Pipelines (Single Stack)

```bash
# Deploy both dev and prod pipelines in a single stack
aws cloudformation create-stack \
  --stack-name tickoff-pipelines \
  --template-body file://pipeline.yaml \
  --parameters \
    ParameterKey=GitHubOwner,ParameterValue=your-github-username \
    ParameterKey=GitHubRepo,ParameterValue=tickoff \
    ParameterKey=CodeConnectionArn,ParameterValue=arn:aws:codeconnections:region:account:connection/your-connection-id \
  --capabilities CAPABILITY_NAMED_IAM \
  --region us-east-1
```

### Verify Deployment

```bash
# Check stack status
aws cloudformation describe-stacks --stack-name tickoff-pipelines --region us-east-1

# List created resources
aws cloudformation list-stack-resources --stack-name tickoff-pipelines --region us-east-1

# Check pipeline status
aws codepipeline get-pipeline-state --name tickoff-pipeline-dev --region us-east-1
aws codepipeline get-pipeline-state --name tickoff-pipeline-prod --region us-east-1
```

## Pipeline Configuration

### Environment Detection

The pipeline automatically detects the environment based on the Git branch:
- **`develop` branch** → **DEV environment** (terraform plan/apply with dev.tfvars)
- **`main` branch** → **PROD environment** (terraform plan/apply with prod.tfvars)

### Build Process

**CodeBuild (Backend Infrastructure)**:
1. **Install Phase**: Installs Terraform
2. **Pre-build Phase**: 
   - Determines environment based on Git branch
   - Initializes Terraform with S3 backend
3. **Build Phase**: Runs Terraform plan for the detected environment
4. **Post-build Phase**: Applies Terraform changes for backend infrastructure

**AWS Amplify (Frontend)**:
- Automatically builds frontend using `amplify.yml`
- Deploys to Amplify hosting
- Handles frontend-specific build process

### Terraform State Configuration

The `providers.tf` file should contain:

```hcl
terraform {
  required_version = ">= 1.0"
  
  backend "s3" {
    bucket         = "tickoff-terraform-state-${var.env}"
    key            = "infrastructure/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "tickoff-terraform-locks-${var.env}"
    encrypt        = true
  }
}

provider "aws" {
  region = "us-east-1"
}
```

## Repository Structure

Ensure your repository has the following structure:

```
tickoff-repo/
├── amplify.yml                        # Amplify frontend build configuration
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── infrastructure/
│   ├── terraform/
│   │   ├── buildspec.yml              # CodeBuild configuration (backend only)
│   │   ├── main.tf
│   │   ├── variables.tf
│   │   ├── outputs.tf
│   │   ├── providers.tf
│   │   ├── modules/
│   │   │   ├── appsync/
│   │   │   ├── dynamodb/
│   │   │   ├── cognito/
│   │   │   └── amplify/
│   │   └── config/
│   │       ├── dev.tfvars
│   │       └── prod.tfvars
│   └── pipeline/
│       └── pipeline.yaml
└── docs/
```

## Environment Configuration Files

### dev.tfvars
```hcl
env = "dev"
```

### prod.tfvars
```hcl
env = "prod"
```

## Monitoring

### CloudWatch Logs

- **Log Group**: `/aws/codebuild/tickoff-build-{environment}`
- **Retention**: 30 days
- **Stream**: `build-log`

### Pipeline Status

Monitor pipeline execution in the AWS Console:
- CodePipeline service
- Check build logs in CloudWatch
- Verify resource creation in respective services

## Troubleshooting

### Common Issues

1. **CodeConnection Issues**
   - Ensure connection is in `AVAILABLE` status
   - Verify GitHub authorization is complete
   - Check repository access permissions
   - Update pending connection if needed

2. **Terraform State Issues**
   - Verify S3 bucket exists and is accessible
   - Check DynamoDB table exists
   - Ensure IAM permissions are correct

3. **Build Failures**
   - Check CloudWatch logs for detailed error messages
   - Verify Node.js dependencies are correct
   - Ensure Terraform files are properly formatted

### Useful Commands

```bash
# Check pipeline status
aws codepipeline get-pipeline-state --name tickoff-pipeline-dev --region us-east-1
aws codepipeline get-pipeline-state --name tickoff-pipeline-prod --region us-east-1

# Get build logs
aws logs get-log-events --log-group-name "/aws/codebuild/tickoff-build-dev" --log-stream-name "build-log" --region us-east-1
aws logs get-log-events --log-group-name "/aws/codebuild/tickoff-build-prod" --log-stream-name "build-log" --region us-east-1

# List pipeline artifacts
aws s3 ls s3://tickoff-pipeline-artifacts-{ACCOUNT_ID}/ --region us-east-1
```

## Security Considerations

- **AWS CodeConnections**: More secure than Personal Access Tokens
- **No Token Storage**: No need to store sensitive tokens in CloudFormation
- **OAuth Integration**: Uses GitHub OAuth for secure authentication
- **S3 buckets have encryption enabled**
- **IAM roles follow least privilege principle**
- **CloudWatch logs are retained for 30 days**
- **All resources are in private subnets where applicable**

## Cost Optimization

- Use `BUILD_GENERAL1_SMALL` compute type for cost efficiency
- CloudWatch logs retention set to 30 days
- S3 lifecycle policies can be added for artifact cleanup
- Consider using Spot instances for builds if available
