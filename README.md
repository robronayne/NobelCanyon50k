# Nobel Canyon 50k Training Plan

![Nobel Canyon](src/nobel.webp)

A 12-week training plan for the Nobel Canyon 50k race (September 5, 2026) in San Diego, CA. The plan includes elevation training, interval workouts, heat adaptation, and race-day strategy.

**Race Details:**
- Distance: 31 miles (50k)
- Elevation Gain: 4,180 ft
- Expected Temperature: ~80°F
- Peak Weekly Mileage: 50-55 miles
- Peak Long Run: 24 miles

## How It Works

The training plan is built as a static website with an interactive calendar. Open `training-plan.html` in your browser to view:

- All 12 weeks of daily workouts
- Workout glossary explaining terms like dynamic drills, power hiking, and strides
- Phase-based filtering (Base, Build, De-load, Peak, Taper)
- Race day strategy and nutrition guidance

The plan data lives in `src/training-plan.js` as a JavaScript object. The HTML file reads this data and renders it with collapsible sections and filtering controls.

## Running Locally

Open `src/training-plan.html` in any web browser. No build step or dependencies required.

```bash
open src/training-plan.html
```

## Deploying to AWS

The `terraform/` directory contains infrastructure-as-code to host the plan on AWS S3 as a static website.

**Prerequisites:**
- AWS CLI configured with valid credentials
- Terraform installed (or use the local binary at `terraform-bin/terraform`)

**Deploy:**

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

After deployment, Terraform outputs your website URL:
```
website_url = "http://nobel-canyon-training-plan.s3-website-us-east-1.amazonaws.com"
```

**Cost:** Approximately $0.01-$0.10/month for low traffic.

See [terraform/README.md](terraform/README.md) for more details.

## Customizing the Plan

To modify workouts, paces, or dates:

1. Edit `src/training-plan.js`
2. Refresh `src/training-plan.html` in your browser to see changes
3. If deployed to AWS, run `terraform apply` to update the hosted version

## Project Structure

```
50k/
├── src/
│   ├── training-plan.html      # Main viewer
│   ├── training-plan.js        # Training data
│   └── nobel.webp             # Race image
├── terraform/                  # AWS deployment config
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── README.md
└── README.md
```
