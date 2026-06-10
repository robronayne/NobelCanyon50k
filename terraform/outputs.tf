output "website_url" {
  description = "S3 static website URL"
  value       = "http://${aws_s3_bucket.training_plan.bucket}.s3-website-${var.aws_region}.amazonaws.com"
}

output "bucket_name" {
  description = "S3 bucket name"
  value       = aws_s3_bucket.training_plan.id
}

output "bucket_arn" {
  description = "S3 bucket ARN"
  value       = aws_s3_bucket.training_plan.arn
}
