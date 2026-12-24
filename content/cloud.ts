export type Service = { name: string; logo?: string; icon?: string };

export const stepLogos = ["sqs", "lambda", "bedrock", "batch", "ec2", "cloudfront"];

export const speechModels = "speech-models";

export const stepServices: Service[][] = [
  [
    { name: "SQS", logo: "sqs" },
    { name: "Step Functions", logo: "step-functions" },
    { name: "S3", logo: "s3" },
  ],
  [
    { name: "Lambda", logo: "lambda" },
    { name: speechModels, icon: "audio-lines" },
  ],
  [
    { name: "Bedrock", logo: "bedrock" },
    { name: "OpenAI", icon: "openai" },
    { name: "Lambda", logo: "lambda" },
  ],
  [
    { name: "Batch", logo: "batch" },
    { name: "OpenCV", icon: "opencv" },
    { name: "YuNet", icon: "scan-face" },
  ],
  [
    { name: "EC2", logo: "ec2" },
    { name: "ECR", logo: "ecr" },
    { name: "Remotion", icon: "clapperboard" },
    { name: "FFmpeg", icon: "ffmpeg" },
  ],
  [
    { name: "CloudFront", logo: "cloudfront" },
    { name: "WAF", logo: "waf" },
    { name: "Lambda", logo: "lambda" },
  ],
];

export const serviceGroups: { name: string; logo: string }[][] = [
  [
    { name: "Lambda", logo: "lambda" },
    { name: "Batch", logo: "batch" },
    { name: "ECR", logo: "ecr" },
    { name: "Bedrock", logo: "bedrock" },
  ],
  [
    { name: "Aurora", logo: "aurora" },
    { name: "RDS", logo: "rds" },
    { name: "DynamoDB", logo: "dynamodb" },
    { name: "S3", logo: "s3" },
  ],
  [
    { name: "SQS", logo: "sqs" },
    { name: "SNS", logo: "sns" },
    { name: "EventBridge", logo: "eventbridge" },
    { name: "Step Functions", logo: "step-functions" },
  ],
  [
    { name: "CloudFront", logo: "cloudfront" },
    { name: "Load Balancing", logo: "elb" },
    { name: "API Gateway", logo: "api-gateway" },
    { name: "VPC", logo: "vpc" },
  ],
  [
    { name: "WAF", logo: "waf" },
    { name: "IAM", logo: "iam" },
    { name: "Secrets Manager", logo: "secrets-manager" },
    { name: "CloudWatch", logo: "cloudwatch" },
  ],
];

export const infrastructureLogos = [
  "terraform-icon",
  "cloudflare-icon",
  "docker-icon",
  "new-relic-icon",
];
export const productionIcons = ["brain", "modelcontextprotocol", "opencv", "audio-lines"];
export const studyIcons = ["langchain", "huggingface", "tensorflow"];

export const waveform = [
  18, 88, 31, 38, 24, 52, 64, 66, 82, 41, 48, 18, 52, 25, 91, 46, 75, 42, 24, 37, 46, 83, 41, 87,
  20, 37, 21, 60, 49, 82, 67, 55, 42, 20, 52, 30, 94, 23, 80, 30, 24, 33, 60, 73, 62, 79,
];
