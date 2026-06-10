terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

resource "aws_s3_bucket" "training_plan" {
  bucket = var.bucket_name

  tags = {
    Name        = "Nobel Canyon Training Plan"
    Environment = "production"
  }
}

resource "aws_s3_bucket_public_access_block" "training_plan" {
  bucket = aws_s3_bucket.training_plan.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_website_configuration" "training_plan" {
  bucket = aws_s3_bucket.training_plan.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

resource "aws_s3_bucket_policy" "training_plan" {
  bucket = aws_s3_bucket.training_plan.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.training_plan.arn}/*"
      }
    ]
  })

  depends_on = [aws_s3_bucket_public_access_block.training_plan]
}

resource "aws_s3_object" "index_html" {
  bucket       = aws_s3_bucket.training_plan.id
  key          = "index.html"
  source       = "../src/training-plan.html"
  content_type = "text/html"
  etag         = filemd5("../src/training-plan.html")
}

resource "aws_s3_object" "training_plan_js" {
  bucket       = aws_s3_bucket.training_plan.id
  key          = "training-plan.js"
  source       = "../src/training-plan.js"
  content_type = "application/javascript"
  etag         = filemd5("../src/training-plan.js")
}

resource "aws_s3_object" "nobel_webp" {
  bucket       = aws_s3_bucket.training_plan.id
  key          = "nobel.webp"
  source       = "../src/nobel.webp"
  content_type = "image/webp"
  etag         = filemd5("../src/nobel.webp")
}
