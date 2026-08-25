# CivicTrack Database Schema & Indexing Guide

## Primary Entities
- `District`: Administrative state region (`name`, `code`, `stateName`).
- `Municipality`: Municipal body (`name`, `districtId`, `code`).
- `Ward`: Local ward area (`wardNumber`, `municipalityId`, `polygonBounds`).
- `Department`: Department entity (`name`, `code`, `municipalityId`).
- `User`: Administrative & Field user accounts (`email`, `passwordHash`, `role`, `municipalityId`, `departmentId`).
- `Complaint`: Primary grievance entity (`publicTrackingCode`, `categoryId`, `status`, `priority`, `photoUrl`, `latitude`, `longitude`, `assignedEmployeeId`, `slaHours`, `deadline`, `slaStatus`, `isDuplicate`, `isRecurring`).
- `WorkUpdate`: Status progress log (`complaintId`, `employeeId`, `status`, `notes`, `photoUrl`, `evidenceHash`).
- `CitizenVerification`: Citizen verification record (`complaintId`, `isResolved`, `rating`, `feedback`, `rejectionReason`).
- `AuditLog`: Immutable operational log (`actorId`, `actorRole`, `action`, `entity`, `entityId`, `metadataJson`).

## Indexed Fields for High-Performance Queries
- `Complaint.publicTrackingCode` (Unique lookups)
- `Complaint.status` (Dashboard filtering)
- `Complaint.municipalityId` (Multi-tenant jurisdiction isolation)
- `Complaint.wardId` (Ward filter)
- `Complaint.assignedEmployeeId` (Field officer dispatches)
- `Complaint.createdAt` (Analytics & report generation)
