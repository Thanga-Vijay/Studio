output "cluster_name" {
  description = "EKS cluster name."
  value       = aws_eks_cluster.this.name
}

output "cluster_endpoint" {
  description = "Kubernetes API server endpoint."
  value       = aws_eks_cluster.this.endpoint
}

output "vpc_id" {
  description = "VPC ID used by the EKS cluster."
  value       = aws_vpc.eks_vpc.id
}

output "private_subnet_ids" {
  description = "Private subnet IDs used by the EKS control plane and worker nodes."
  value       = aws_subnet.private[*].id
}

output "public_subnet_ids" {
  description = "Public subnet IDs used for NAT gateways and public load balancers."
  value       = aws_subnet.public[*].id
}

output "frontend_ecr_repository_name" {
  description = "Frontend Amazon ECR repository name."
  value       = aws_ecr_repository.frontend.name
}

output "frontend_ecr_repository_url" {
  description = "Frontend Amazon ECR repository URL."
  value       = aws_ecr_repository.frontend.repository_url
}

output "backend_ecr_repository_name" {
  description = "Backend Amazon ECR repository name."
  value       = aws_ecr_repository.backend.name
}

output "backend_ecr_repository_url" {
  description = "Backend Amazon ECR repository URL."
  value       = aws_ecr_repository.backend.repository_url
}
