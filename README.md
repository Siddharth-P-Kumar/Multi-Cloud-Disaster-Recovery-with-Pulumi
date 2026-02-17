<img src="https://cdn.prod.website-files.com/677c400686e724409a5a7409/6790ad949cf622dc8dcd9fe4_nextwork-logo-leather.svg" alt="NextWork" width="300" />

# Multi-Cloud Disaster Recovery with Pulumi

**Project Link:** [View Project](http://learn.nextwork.org/projects/ai-disaster-recovery-pulumi)

**Author:** siddharthpk nextwork  
**Email:** siddharthpknextwork@gmail.com

---

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_k5j9m2v7)

---

## Introducing Today's Project!

I will use Pulumi to manage AWS and GCP infrastructure with a single codebase. Multi-cloud disaster recovery is important because it provides true resilience against single-cloud outages, ensuring my application remains available even if one cloud provider experiences issues. Infrastructure as Code helps by defining my infrastructure in version-controlled files, making every change tracked, reproducible, and consistent across environments.

### Key tools and concepts

I'm going to install the Pulumi CLI and initialize a new TypeScript project. Importing infrastructure means bringing existing cloud resources, like my App Runner services and CloudFront distribution, under Pulumi's management by generating TypeScript code that matches them without recreating them. This is useful because it allows me to manage existing infrastructure as code, making changes tracked, reproducible, and consistent, and enabling migration to Infrastructure as Code without starting from scratch.

### Challenges and wins

I'm going to deploy to GCP Cloud Run which will host my application, making it run on two major cloud providers. Multi-cloud is important because it provides true resilience against single-cloud outages, ensuring my application remains available even if one cloud provider experiences issues. I'll import it into Pulumi so I can manage the entire multi-cloud infrastructure from a single codebase.

---

## Initializing a Pulumi TypeScript Project

I created a Pulumi project by running pulumi new aws-typescript. The stack name I chose was dev. Pulumi stores state in the Pulumi Cloud backend, which keeps a record of my deployed resources.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_x4c7z1y9)

### Importing existing AWS infrastructure

I imported my App Runner services by running pulumi import for both the primary (us-east-1) and secondary (us-west-2) services, then pasting the generated TypeScript code into my index.ts file. The pulumi preview command showed no changes. This confirms that my TypeScript code exactly matches the deployed infrastructure.

---

## Deploying to GCP Cloud Run

I'm going to deploy to GCP Cloud Run which will host my application, making it run on two major cloud providers. Multi-cloud is important because it provides true resilience against single-cloud outages, ensuring my application remains available even if one cloud provider experiences issues. I'll import it into Pulumi so I can manage the entire multi-cloud infrastructure from a single codebase. I deployed to Cloud Run by running... The response shows... This confirms my app is running on two major cloud providers.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_q3r7t1u5)

### Managing multi-cloud infrastructure with Pulumi

I imported Cloud Run into Pulumi by running `pulumi import` with the service details and adding the generated TypeScript code to my `index.ts` file. Now my Pulumi code manages infrastructure across both AWS and GCP. This is multi-cloud IaC because it allows me to manage resources on multiple cloud providers from a single codebase, providing true resilience against single-cloud outages.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_a1b5c8e3)

---

## Configuring CloudFront Multi-Cloud Failover

In this step, I'm going to configure CloudFront to use GCP Cloud Run as the failover target instead of us-west-2. Failover works by CloudFront's origin groups automatically routing traffic to the secondary origin when the primary origin returns an error. This gives me disaster recovery because it provides true multi-cloud failover, ensuring my application remains available even if AWS experiences a complete regional or global outage.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_g5h8j3k7)

### Setting up origin groups for automatic failover

I configured the origin group with the name failover-group. The primary origin is my us-east-1 App Runner service, and the secondary origin is my gcp-cloud-run service. Failover triggers when CloudFront receives 500, 502, 503, or 504 errors from the primary origin.

---

## Testing Multi-Cloud Disaster Recovery

I tested failover by pausing the AWS App Runner service in us-east-1. When AWS was paused, CloudFront automatically routed traffic to GCP Cloud Run, displaying "Hello from GCP Cloud Run!". This proves my DR setup works because it demonstrates that my application successfully failed over from AWS to GCP when the primary AWS origin became unavailable, ensuring continuous service availability.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_r2s5t8u1)

---

## Building a CloudWatch Monitoring Dashboard

In this secret mission, I'm going to use Cursor to create a CloudWatch dashboard with Pulumi. The dashboard will show my entire DR setup at a glance, providing real-time visibility into the health and status of my multi-cloud infrastructure. This helps with DR because it allows me to monitor my system and quickly identify any issues, ensuring continuous service availability and effective management of my production system.

![Image](http://learn.nextwork.org/mischievous_red_fierce_pony/uploads/ai-disaster-recovery-pulumi_j8k2l5m9)

### Real-time observability for disaster recovery

I deployed the dashboard using Cursor and Pulumi to create a CloudWatch dashboard. It shows my entire DR setup at a glance, providing real-time visibility into the health and status of my multi-cloud infrastructure. When I tested failover, the metric would show the traffic shifting from AWS to GCP. This helps with DR because it allows me to monitor my system and quickly identify any issues, ensuring continuous service availability and effective management of my production system.

---

---
