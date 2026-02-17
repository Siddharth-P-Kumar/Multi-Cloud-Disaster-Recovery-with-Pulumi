import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const primary_apprunner = new aws.apprunner.Service("primary-apprunner", {
    autoScalingConfigurationArn: "arn:aws:apprunner:us-east-1:606639739740:autoscalingconfiguration/DefaultConfiguration/1/00000000000000000000000000000001",
    healthCheckConfiguration: {
        interval: 10,
        protocol: "TCP",
        timeout: 5,
    },
    networkConfiguration: {
        egressConfiguration: {
            egressType: "DEFAULT",
        },
        ingressConfiguration: {
            isPubliclyAccessible: true,
        },
        ipAddressType: "IPV4",
    },
    observabilityConfiguration: {
        observabilityEnabled: false,
    },
    region: "us-east-1",
    serviceName: "multi-region-app-east",
    sourceConfiguration: {
        authenticationConfiguration: {
            connectionArn: "arn:aws:apprunner:us-east-1:606639739740:connection/github-connection-east4/95700ba5b6b54974a7e2a78dc6d024c5",
        },
        codeRepository: {
            codeConfiguration: {
                codeConfigurationValues: {
                    buildCommand: "npm install",
                    runtime: "NODEJS_22",
                    startCommand: "npm start",
                },
                configurationSource: "API",
            },
            repositoryUrl: "https://github.com/Siddharth-P-Kumar/multi-region-app",
            sourceCodeVersion: {
                type: "BRANCH",
                value: "main",
            },
            sourceDirectory: "/",
        },
    },
}, {
    protect: true,
});

const primaryServiceName = primary_apprunner.serviceName;
const primaryServiceId = primary_apprunner.id.apply((id) => id.split("/").pop() ?? id);

const dr_dashboard = new aws.cloudwatch.Dashboard("dr-dashboard", {
    dashboardName: "multi-cloud-dr-dashboard",
    dashboardBody: pulumi.interpolate`{
  "widgets": [
    {
      "type": "metric",
      "x": 0,
      "y": 0,
      "width": 12,
      "height": 6,
      "properties": {
        "title": "ActiveInstances",
        "region": "us-east-1",
        "period": 60,
        "stat": "Average",
        "metrics": [
          ["AWS/AppRunner", "ActiveInstances", "ServiceName", "${primaryServiceName}", "ServiceID", "${primaryServiceId}"]
        ]
      }
    }
  ]
}`,
});

const secondary_apprunner = new aws.apprunner.Service("secondary-apprunner", {
    autoScalingConfigurationArn: "arn:aws:apprunner:us-west-2:606639739740:autoscalingconfiguration/DefaultConfiguration/1/00000000000000000000000000000001",
    healthCheckConfiguration: {
        interval: 10,
        protocol: "TCP",
        timeout: 5,
    },
    networkConfiguration: {
        egressConfiguration: {
            egressType: "DEFAULT",
        },
        ingressConfiguration: {
            isPubliclyAccessible: true,
        },
        ipAddressType: "IPV4",
    },
    observabilityConfiguration: {
        observabilityEnabled: false,
    },
    region: "us-west-2",
    serviceName: "multi-region-app-west",
    sourceConfiguration: {
        authenticationConfiguration: {
            connectionArn: "arn:aws:apprunner:us-west-2:606639739740:connection/github-connection-west3/22d5ae6536f94ad6aaf642593eb617f1",
        },
        codeRepository: {
            codeConfiguration: {
                codeConfigurationValues: {
                    buildCommand: "npm install",
                    runtime: "NODEJS_22",
                    startCommand: "npm start",
                },
                configurationSource: "API",
            },
            repositoryUrl: "https://github.com/Siddharth-P-Kumar/multi-region-app",
            sourceCodeVersion: {
                type: "BRANCH",
                value: "main",
            },
            sourceDirectory: "/",
        },
    },
}, {
    protect: true,
});

const main_cdn = new aws.cloudfront.Distribution("main-cdn", {
    defaultCacheBehavior: {
        allowedMethods: [
            "GET",
            "HEAD",
            "OPTIONS",
        ],
        cachePolicyId: "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",
        cachedMethods: [
            "GET",
            "HEAD",
        ],
        compress: true,
        originRequestPolicyId: "b689b0a8-53d0-40ab-baf2-68738e2966ac",
        responseHeadersPolicyId: "60669652-455b-4ae9-85a4-c4c02393f86c",
        targetOriginId: "failover-group",
        viewerProtocolPolicy: "https-only",
    },
    enabled: true,
    httpVersion: "http2",
    isIpv6Enabled: true,
    originGroups: [{
        failoverCriteria: {
            statusCodes: [
                404,
                500,
                502,
                503,
                504,
            ],
        },
        members: [
            {
                originId: "gw3k35wmha.us-east-1.awsapprunner.com-mlqaz7j3pbf",
            },
            {
                originId: "secondary-us-west-2",
            },
        ],
        originId: "failover-group",
    }],
    origins: [
        {
            customOriginConfig: {
                httpPort: 80,
                httpsPort: 443,
                ipAddressType: "ipv4",
                originProtocolPolicy: "https-only",
                originSslProtocols: ["TLSv1.2"],
            },
            domainName: "gw3k35wmha.us-east-1.awsapprunner.com",
            originId: "gw3k35wmha.us-east-1.awsapprunner.com-mlqaz7j3pbf",
        },
        {
            customOriginConfig: {
                httpPort: 80,
                httpsPort: 443,
                ipAddressType: "ipv4",
                originProtocolPolicy: "https-only",
                originSslProtocols: ["TLSv1.2"],
            },
            domainName: "rsf9pvvm3y.us-west-2.awsapprunner.com",
            originId: "secondary-us-west-2",
        },
    ],
    priceClass: "PriceClass_All",
    restrictions: {
        geoRestriction: {
            restrictionType: "none",
        },
    },
    tags: {
        Name: "primary-us-east-1",
    },
    viewerCertificate: {
        cloudfrontDefaultCertificate: true,
        minimumProtocolVersion: "TLSv1",
    },
}, {
    protect: true,
});

import * as gcp from "@pulumi/gcp";

const gcp_cloudrun = new gcp.cloudrun.Service("gcp-cloudrun", {
    location: "us-central1",
    metadata: {
        namespace: "spartan-archive-476106-i5",
    },
    name: "multi-region-app",
    project: "spartan-archive-476106-i5",
    template: {
        metadata: {
            annotations: {
                "autoscaling.knative.dev/maxScale": "3",
                "run.googleapis.com/client-name": "gcloud",
                "run.googleapis.com/client-version": "556.0.0",
                "run.googleapis.com/startup-cpu-boost": "true",
            },
            labels: {
                "client.knative.dev/nonce": "aryvokkbhf",
                "run.googleapis.com/startupProbeType": "Default",
            },
        },
        spec: {
            containerConcurrency: 80,
            containers: [{
                image: "us-central1-docker.pkg.dev/spartan-archive-476106-i5/cloud-run-source-deploy/multi-region-app@sha256:b1efbc16fa3e64d44d0af7e84b731881755d67bd5c9b42810088c82fc6c8bc08",
                ports: [{
                    containerPort: 8080,
                    name: "http1",
                }],
                resources: {
                    limits: {
                        cpu: "1000m",
                        memory: "512Mi",
                    },
                },
                startupProbe: {
                    failureThreshold: 1,
                    periodSeconds: 240,
                    tcpSocket: {
                        port: 8080,
                    },
                    timeoutSeconds: 240,
                },
            }],
            serviceAccountName: "810705246313-compute@developer.gserviceaccount.com",
            timeoutSeconds: 300,
        },
    },
    traffics: [{
        latestRevision: true,
        percent: 100,
    }],
}, {
    protect: true,
});
