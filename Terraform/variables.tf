variable "aws_region" {
  description = "AWS region where the EKS cluster will be created."
  type        = string
  default     = "us-east-1"
}

variable "cluster_name" {
  description = "Name of the EKS cluster."
  type        = string
  default     = "springboot-eks-cluster"
}

variable "instance_type" {
  description = "EC2 instance type for the EKS managed node group."
  type        = string
  default     = "t3.medium"
}

variable "frontend_ecr_repository_name" {
  description = "Name of the Amazon ECR repository for the frontend image."
  type        = string
  default     = "library-frontend"
}

variable "backend_ecr_repository_name" {
  description = "Name of the Amazon ECR repository for the backend image."
  type        = string
  default     = "library-backend"
}

variable "ecr_image_tag_mutability" {
  description = "Tag mutability setting for the ECR repositories."
  type        = string
  default     = "MUTABLE"
}

variable "ecr_scan_on_push" {
  description = "Whether to enable image scanning on push for ECR repositories."
  type        = bool
  default     = true
}
