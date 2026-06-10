# Nobel Canyon 50k Training Plan - AWS Infrastructure

This Terraform configuration deploys your training plan as a static website on AWS S3.

## Prerequisites

1. **AWS CLI configured** with credentials:
   ```bash
   aws configure
   ```

2. **Terraform installed**:
   ```bash
   brew install terraform  # macOS
   ```

## Deployment Steps

### 1. Initialize Terraform
```bash
cd terraform
terraform init
```

### 2. Preview Changes
```bash
terraform plan
```

### 3. Deploy
```bash
terraform apply
```

Type `yes` when prompted.

### 4. Get Website URL
After deployment completes, Terraform will output your website URL:
```
website_url = "http://nobel-canyon-training-plan.s3-website-us-east-1.amazonaws.com"
```

Visit this URL in your browser!

## Customization

### Change Bucket Name
Edit `variables.tf` or create `terraform.tfvars`:
```hcl
bucket_name = "my-custom-bucket-name"
aws_region  = "us-west-2"
```

**Note:** S3 bucket names must be globally unique across all AWS accounts.

### Change Region
Edit `variables.tf` and change the default region:
```hcl
variable "aws_region" {
  default = "us-west-2"  # Change to your preferred region
}
```

## Update Website Content

After making changes to your HTML/JS files:

```bash
terraform apply
```

Terraform will detect file changes (via MD5 hash) and re-upload only modified files.

## Cost

**Estimated monthly cost:** ~$0.01 - $0.10 for low traffic

- S3 storage: ~$0.00 (files are tiny)
- S3 requests: $0.0004 per 1,000 GET requests
- Data transfer: First 1 GB/month free, then $0.09/GB

## Tear Down

To delete all resources and stop incurring charges:

```bash
terraform destroy
```

Type `yes` when prompted.

## Troubleshooting

### "Bucket name already exists"
S3 bucket names are globally unique. Change `bucket_name` in `variables.tf` to something unique:
```hcl
bucket_name = "nobel-canyon-training-YOUR-NAME"
```

### "Access Denied" when visiting URL
Wait 1-2 minutes after `terraform apply` completes. S3 policies can take a moment to propagate.

### Files not updating
Terraform uses file MD5 hashes to detect changes. If you're still seeing old content:
1. Clear your browser cache
2. Run `terraform apply -replace=aws_s3_object.index_html`

## Next Steps

To add HTTPS and a custom domain, consider upgrading to CloudFront (Option 2). Let me know if you want that Terraform config!
