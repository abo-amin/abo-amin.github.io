# Job Magnet Platform - Graduation Project Scope
**Version:** 1.0  
**Date:** November 12, 2025  
**Team:** Mohamed Amin Hassan & Team

---

## Executive Summary

This document defines the **feasible scope** for the Job Magnet Platform graduation project. From the original 108 use cases, we've identified **45 core use cases** that can be realistically implemented within a graduation project timeline while maintaining quality and demonstrating comprehensive full-stack development skills.

---

## Project Overview

**Job Magnet** is a professional recruitment and freelancing platform that connects:
- **Job Seekers** with **Companies**
- **Freelancers** with **Clients**

The platform includes community features, real-time messaging, and AI-powered matching capabilities.

---

## Technology Stack

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/ui** for component library
- **React Router** for navigation
- **Axios** for API calls
- **Socket.io-client** for real-time features

### Backend
- **ASP.NET Core 8.0** (C#)
- **Entity Framework Core** for ORM
- **SQL Server** for database
- **SignalR** for real-time communication
- **JWT** for authentication
- **Stripe API** for payments (sandbox mode)

### AI/ML (Optional Enhancement)
- **Python Flask** microservice for AI features
- **OpenAI API** or local models for resume parsing and matching

### DevOps
- **Git/GitHub** for version control
- **Docker** for containerization (optional)
- **Azure/AWS** for deployment (optional)

---

## User Types & Roles

### 1. Job Seeker
A user looking for full-time, part-time, or contract employment opportunities.

### 2. Company
An organization posting job openings and hiring employees.

### 3. Company Member
An employee of a company with specific roles (Owner, Admin, Recruiter, Member) and permissions.

### 4. Client
An individual or business posting freelance projects.

### 5. Freelancer
A professional offering services on a project basis.

### 6. Admin
Platform administrator with full system access.

---

## Feasible Use Cases for Graduation Project

### Phase 1: Core Authentication & User Management (8 Use Cases)

#### ✅ UC-001: Register New Account (Step 1 - Basic Info)
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Registration form with validation
- Email uniqueness check
- Password strength validation
- Account type selection (Job Seeker, Company, Client, Freelancer)
- Email verification token generation

#### ✅ UC-002: Register with OAuth (Google)
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Google OAuth 2.0 integration
- Automatic email verification for OAuth users
- Account type selection after OAuth

#### ✅ UC-003: Complete Profile (Step 2 - Job Seeker)
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Multi-section profile form
- Resume upload (PDF/DOCX)
- Work experience management
- Education management
- Skills selection with autocomplete
- Profile picture upload

#### ✅ UC-003B: Complete Profile (Step 2 - Company)
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Company information form
- Document upload (registration, tax documents)
- Logo upload
- Verification status tracking

#### ✅ UC-003D: Complete Profile (Step 2 - Freelancer)
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Professional profile form
- Skills and specializations
- Hourly rate setting
- Availability status

#### ✅ UC-004: User Login
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Email/password authentication
- JWT token generation
- "Remember Me" functionality
- Role-based redirection

#### ✅ UC-005: Activate Account via Email
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Email verification link
- Token validation (24-hour expiry)
- Account activation

#### ✅ UC-007: Logout
**Priority:** Critical  
**Complexity:** Low  
**Implementation:**
- JWT token invalidation
- Session cleanup
- Redirect to login

---

### Phase 2: Job Seeker Module (10 Use Cases)

#### ✅ UC-009: View Job Seeker Dashboard
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Dashboard with statistics
- Recent job recommendations
- Application status overview
- Quick actions

#### ✅ UC-010: View and Edit Profile
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- View mode and edit mode toggle
- Inline editing
- Profile completion percentage

#### ✅ UC-011: Add/Edit Work Experience
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Modal-based experience form
- Add, edit, delete operations
- "Currently working here" checkbox

#### ✅ UC-012: Upload and Manage Resume
**Priority:** High  
**Complexity:** High  
**Implementation:**
- File upload (PDF/DOCX)
- Resume storage
- Download functionality
- **Optional:** AI resume parsing (Phase 3)

#### ✅ UC-013: Search for Jobs
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Search bar with filters
- Location, job type, experience level filters
- Salary range filter
- Pagination/infinite scroll
- Sort options

#### ✅ UC-014: View Job Details and Apply
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Job details page
- Company information display
- Quick apply drawer
- Cover letter submission
- Application tracking

#### ✅ UC-015: Track Job Applications
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Applications list with status
- Filter by status
- Application details view
- Withdraw application

#### ✅ UC-016: Save Job to Favorites
**Priority:** Medium  
**Complexity:** Low  
**Implementation:**
- Save/unsave job functionality
- Saved jobs list
- Quick access to saved jobs

#### ✅ UC-018: Add Education
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Education form modal
- Add, edit, delete operations
- "Currently studying" checkbox

#### ✅ UC-019: Add Skills
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Skills autocomplete
- Proficiency level selection
- Years of experience
- Skill management

---

### Phase 3: Company Module (8 Use Cases)

#### ✅ UC-024: View Company Dashboard
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Dashboard with recruitment metrics
- Active jobs overview
- Applications statistics
- Quick actions

#### ✅ UC-026: Post New Job
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Multi-step job posting wizard
- Rich text editor for description
- Skills selection
- Salary range and deadline
- Job preview before publishing

#### ✅ UC-027: Manage Posted Jobs
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Jobs list with filters
- Edit, close, delete actions
- Application count display

#### ✅ UC-028: Review Job Applicants
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Applicants list with filters
- Match score display (if AI enabled)
- Sort by various criteria
- Quick actions

#### ✅ UC-029: View Applicant Profile
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Full candidate profile view
- Resume download
- Experience and education display
- Skills and portfolio

#### ✅ UC-030: Change Application Status
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Status dropdown (Pending, Under Review, Shortlisted, Interview, Accepted, Rejected)
- Optional notes
- Notification to job seeker

#### ✅ UC-033: Rate Job Seeker
**Priority:** Medium  
**Complexity:** Low  
**Implementation:**
- Star rating (1-5)
- Review text
- Rating display on profile

#### ✅ UC-034: Manage Team Members
**Priority:** Medium  
**Complexity:** Medium  
**Implementation:**
- Team members list
- Invite new members
- Role assignment (Owner, Admin, Recruiter, Member)
- Remove members

---

### Phase 4: Client & Freelancer Module (8 Use Cases)

#### ✅ UC-036: View Client Dashboard
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Dashboard with project metrics
- Active projects overview
- Pending proposals count

#### ✅ UC-037: Post New Project
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Multi-step project posting wizard
- Budget type selection (Fixed/Hourly)
- Skills and requirements
- File attachments
- Project preview

#### ✅ UC-038: Manage Posted Projects
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Projects list with filters
- Edit, close, delete actions
- Proposal count display

#### ✅ UC-039: Review Freelancer Proposals
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Proposals list with filters
- Freelancer information display
- Budget and timeline comparison
- Accept/reject actions

#### ✅ UC-050: View Freelancer Dashboard
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Dashboard with freelance metrics
- Active contracts
- Pending proposals
- Earnings overview

#### ✅ UC-051: Search and Browse Projects
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Project search with filters
- Budget, skills, duration filters
- Sort options
- Pagination

#### ✅ UC-052: View Project Details
**Priority:** Critical  
**Complexity:** Medium  
**Implementation:**
- Project details page
- Client information
- Requirements and skills
- Submit proposal button

#### ✅ UC-053: Submit Proposal
**Priority:** Critical  
**Complexity:** High  
**Implementation:**
- Proposal form
- Budget and timeline input
- Cover letter
- Portfolio items selection

---

### Phase 5: Communication Module (4 Use Cases)

#### ✅ UC-063: Start Direct Conversation
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- One-on-one chat initiation
- Conversation creation
- Participant management

#### ✅ UC-064: Send and Receive Messages
**Priority:** High  
**Complexity:** High  
**Implementation:**
- Real-time messaging with SignalR
- Message history
- Read/unread status
- Typing indicators

#### ✅ UC-068: Share Files in Chat
**Priority:** Medium  
**Complexity:** Medium  
**Implementation:**
- File upload in chat
- File preview
- Download functionality

#### ✅ UC-069: Search Messages
**Priority:** Low  
**Complexity:** Medium  
**Implementation:**
- Message search functionality
- Search by content
- Filter by conversation

---

### Phase 6: Community Module (4 Use Cases)

#### ✅ UC-073: View Community Feed
**Priority:** Medium  
**Complexity:** Medium  
**Implementation:**
- Personalized feed
- Post types (Text, Image, Link)
- Infinite scroll

#### ✅ UC-074: Create Post
**Priority:** Medium  
**Complexity:** Medium  
**Implementation:**
- Post creation form
- Text editor
- Image upload
- Audience selection

#### ✅ UC-075: Like, Comment, and Share Posts
**Priority:** Medium  
**Complexity:** Medium  
**Implementation:**
- Like functionality
- Comment system
- Share post feature
- Engagement notifications

#### ✅ UC-076: Follow/Unfollow Users
**Priority:** Medium  
**Complexity:** Low  
**Implementation:**
- Follow/unfollow button
- Following/followers count
- Network building

---

### Phase 7: Admin Panel (3 Use Cases)

#### ✅ UC-093: Admin Login and Dashboard
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Admin authentication
- Dashboard with system metrics
- User statistics
- Activity overview

#### ✅ UC-094: Manage Users (Admin)
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- User list with search and filters
- View user details
- Suspend/ban users
- User activity logs

#### ✅ UC-095: Verify Company Documents
**Priority:** High  
**Complexity:** Medium  
**Implementation:**
- Pending verifications queue
- Document review interface
- Approve/reject actions
- Notification to company

---

## Use Cases EXCLUDED from Graduation Project

### Excluded Due to Complexity/Time Constraints:

#### Payment & Financial System (5 Use Cases)
- ❌ UC-040: Accept Proposal and Create Contract
- ❌ UC-041: Deposit Funds to Escrow
- ❌ UC-042: Review Delivered Work
- ❌ UC-043: Release Escrow Payment
- ❌ UC-059: Withdraw Funds from Wallet

**Reason:** Full payment integration with Escrow system requires extensive financial compliance, security measures, and third-party integrations (Stripe Connect, bank transfers). This is beyond graduation project scope.

**Alternative:** Implement a **simplified contract system** without real payments, showing the workflow conceptually.

---

#### Advanced AI Features (4 Use Cases)
- ❌ UC-087: Resume Analysis with AI (detailed feedback)
- ❌ UC-088: AI Interview Simulation
- ❌ UC-089: AI Job Description Writer
- ❌ UC-090: AI Candidate Screening

**Reason:** These require sophisticated NLP models, training data, and significant AI/ML expertise.

**Alternative:** Implement **basic AI matching** (UC-104) using simple algorithms based on skills, experience, and location matching.

---

#### Video/Voice Communication (2 Use Cases)
- ❌ UC-031: Schedule Interview (with calendar integration)
- ❌ UC-032: Conduct Virtual Interview (WebRTC)

**Reason:** WebRTC implementation, video streaming, and calendar integrations are complex and time-consuming.

**Alternative:** Implement **interview scheduling** with date/time selection and meeting link (external Zoom/Google Meet link).

---

#### Advanced Community Features (5 Use Cases)
- ❌ UC-065: Create Group Chat
- ❌ UC-077: Join Groups
- ❌ UC-078: Participate in Groups
- ❌ UC-081: Create Poll
- ❌ UC-082: Share External Links (with rich preview)

**Reason:** These are nice-to-have features that add complexity without being core to the platform's value proposition.

**Alternative:** Focus on **basic community feed** with posts, likes, and comments.

---

#### Dispute Resolution (1 Use Case)
- ❌ UC-045: Open Dispute

**Reason:** Requires complex mediation workflow and admin intervention system.

---

#### Advanced Analytics (2 Use Cases)
- ❌ UC-021: View Earnings Analytics (Job Seeker)
- ❌ UC-062: View Earnings Analytics (Freelancer)
- ❌ UC-035: View Company Analytics

**Reason:** Advanced analytics with charts and trends require significant data and visualization work.

**Alternative:** Show **basic statistics** on dashboards (counts, totals).

---

#### Miscellaneous (6 Use Cases)
- ❌ UC-006: Reset Password (can be added if time permits)
- ❌ UC-017: View Interview Schedule
- ❌ UC-020: Manage Portfolio (Freelancer)
- ❌ UC-023: Rate Company (by Job Seeker)
- ❌ UC-044: Rate Freelancer (by Client)
- ❌ UC-046: Track Contract Progress
- ❌ UC-047: Request Work Revisions
- ❌ UC-048: Cancel Project
- ❌ UC-049: Download Invoices/Receipts
- ❌ UC-054: Track My Proposals (Freelancer)
- ❌ UC-055: Accept Contract Offer
- ❌ UC-056: Deliver Project Work
- ❌ UC-057: Handle Revision Requests
- ❌ UC-058: Manage Availability Status
- ❌ UC-060: Rate Client
- ❌ UC-061: Manage Portfolio Items
- ❌ UC-066: Manage Group Members
- ❌ UC-067: Initiate Voice/Video Call
- ❌ UC-070: Manage Conversation Settings
- ❌ UC-071: Receive Notifications
- ❌ UC-072: Block/Unblock Users
- ❌ UC-079: Report Inappropriate Content
- ❌ UC-080: Search Users/Content
- ❌ UC-083: View Trending Content
- ❌ UC-084: Manage Notifications
- ❌ UC-085: Access AI Chatbot
- ❌ UC-086: Get Job Recommendations (AI)
- ❌ UC-091: AI Project Requirements Helper
- ❌ UC-092: AI Freelancer Matcher
- ❌ UC-096: Moderate Content and Handle Reports
- ❌ UC-097: Manage Disputes (Admin)
- ❌ UC-098: View Analytics and Reports (Admin)
- ❌ UC-099: View Audit Logs
- ❌ UC-100: Manage System Settings
- ❌ UC-101: Send Bulk Notifications
- ❌ UC-102: Export Data

---

## Database Schema (Simplified for Graduation Project)

### Core Tables

```sql
-- User Management
User (Id, Uuid, FullName, Email, HashedPassword, PhoneNumber, AccountType, 
      Status, IsEmailVerified, ProfilePictureUrl, CreatedAt, UpdatedAt)

EmailVerificationToken (Id, UserId, Token, CreatedAt, ExpiresAt, IsUsed)

-- Job Seeker
JobSeekerProfile (Id, UserId, Bio, CurrentJobTitle, PreferredJobType, 
                  ExpectedSalary, IsAvailable, ResumeUrl, CreatedAt, UpdatedAt)

Experience (Id, UserId, CompanyName, JobTitle, Description, 
            StartDate, EndDate, IsCurrent, CreatedAt, UpdatedAt)

Education (Id, UserId, InstitutionName, Degree, FieldOfStudy, 
           StartDate, EndDate, Grade, IsCurrent, CreatedAt, UpdatedAt)

Skill (Id, Uuid, Name, Category, CreatedAt)

UserSkill (UserId, SkillId, ProficiencyLevel, YearsOfExperience)

-- Company
Company (Id, Uuid, Name, Industry, CompanySize, Location, Description, 
         WebsiteUrl, LogoUrl, TaxNumber, CommercialRegistrationID, 
         CommercialRegistrationPhotoUrl, ContactEmail, ContactPhone, 
         VerificationStatus, IsGovernmentVerified, CreatedAt, UpdatedAt)

CompanyMember (UserId, CompanyId, Role, Permissions, JoinedAt)

-- Jobs
Job (Id, Uuid, CompanyId, PostedByUserId, Title, Description, Requirements, 
     Location, JobType, ExperienceLevel, Salary, PostedAt, ExpiresAt, Status)

JobRequiredSkill (JobId, SkillId, ImportanceLevel)

JobApplication (Id, Uuid, JobId, JobSeekerId, CoverLetter, ResumeUrl, 
                Status, AppliedAt, UpdatedAt)

SavedJob (UserId, JobId, SavedAt)

-- Freelance
Project (Id, Uuid, ClientId, Title, Description, Category, Budget, 
         BudgetType, ExpectedDeliveryDate, PostedAt, Status)

ProjectRequiredSkill (ProjectId, SkillId, ImportanceLevel)

FreelancerProfile (Id, UserId, Title, Bio, HourlyRate, Availability, 
                   CompletedProjects, Rating, CreatedAt, UpdatedAt)

Proposal (Id, Uuid, ProjectId, FreelancerId, ProposedBudget, 
          EstimatedDuration, CoverLetter, Status, SubmittedAt)

-- Communication
Conversation (Id, Title, Type, CreatedAt, LastMessageAt)

ConversationParticipant (ConversationId, UserId, JoinedAt, IsMuted)

Message (Id, ConversationId, SenderId, Content, SentAt, IsRead)

-- Community
Post (Id, Uuid, AuthorId, Content, MediaUrls, Audience, Status, 
      PostedAt, LikesCount, CommentsCount, SharesCount)

PostLike (PostId, UserId, LikedAt)

Comment (Id, Uuid, PostId, AuthorId, Content, PostedAt)

Follow (FollowerId, FollowingId, FollowedAt)

-- Ratings
Rating (Id, RatedUserId, RaterUserId, Rating, Review, CreatedAt)

-- Admin
Admin (Id, Email, HashedPassword, Role, Permissions, Status, CreatedAt)

AuditLog (Id, UserId, Action, EntityType, EntityId, Timestamp, IPAddress)
```

---

## Implementation Phases & Timeline

### Phase 1: Foundation (Weeks 1-2)
- Project setup (React + ASP.NET Core)
- Database design and creation
- Authentication system (Register, Login, Logout)
- Email verification
- Basic profile completion

### Phase 2: Job Seeker & Company Core (Weeks 3-5)
- Job Seeker dashboard and profile management
- Company dashboard and profile
- Job posting functionality
- Job search and filtering
- Job application system

### Phase 3: Freelance Module (Weeks 6-7)
- Client and Freelancer profiles
- Project posting
- Project search
- Proposal submission
- Proposal review

### Phase 4: Communication (Week 8)
- Real-time messaging with SignalR
- Conversation management
- File sharing in chat

### Phase 5: Community (Week 9)
- Community feed
- Post creation
- Like, comment, share
- Follow system

### Phase 6: Admin Panel (Week 10)
- Admin dashboard
- User management
- Company verification

### Phase 7: Polish & Testing (Weeks 11-12)
- UI/UX improvements
- Bug fixes
- Testing (unit, integration)
- Documentation
- Deployment

---

## Key Features Summary

### ✅ Implemented Features (45 Use Cases)

1. **Authentication & User Management**
   - Registration (Email + OAuth)
   - Login/Logout
   - Email verification
   - Profile completion for all user types

2. **Job Seeker Features**
   - Dashboard
   - Profile management (Experience, Education, Skills)
   - Resume upload
   - Job search with filters
   - Job application
   - Application tracking
   - Save jobs

3. **Company Features**
   - Dashboard
   - Job posting (multi-step wizard)
   - Manage jobs
   - Review applicants
   - Change application status
   - Team member management
   - Rate job seekers

4. **Client Features**
   - Dashboard
   - Project posting
   - Manage projects
   - Review proposals

5. **Freelancer Features**
   - Dashboard
   - Project search
   - Submit proposals

6. **Communication**
   - Real-time messaging
   - File sharing
   - Message search

7. **Community**
   - Feed
   - Posts (create, like, comment, share)
   - Follow users

8. **Admin Panel**
   - Dashboard
   - User management
   - Company verification

---

## Success Metrics

### Technical Achievements
- ✅ Full-stack application (React + ASP.NET Core)
- ✅ RESTful API design
- ✅ Real-time communication (SignalR)
- ✅ Database design and optimization
- ✅ Authentication & authorization (JWT)
- ✅ File upload and management
- ✅ Responsive UI design
- ✅ Role-based access control

### Functional Achievements
- ✅ Complete job posting and application workflow
- ✅ Complete freelance project and proposal workflow
- ✅ User profile management
- ✅ Real-time messaging
- ✅ Community engagement features
- ✅ Admin moderation capabilities

---

## Future Enhancements (Post-Graduation)

1. **Payment Integration**
   - Stripe Connect for Escrow
   - Wallet system
   - Invoice generation

2. **Advanced AI Features**
   - Resume parsing and analysis
   - AI-powered job matching
   - Interview simulation
   - Chatbot assistant

3. **Video Communication**
   - WebRTC video interviews
   - Screen sharing
   - Recording

4. **Advanced Analytics**
   - Earnings dashboards
   - Performance metrics
   - Trend analysis

5. **Mobile Applications**
   - iOS app
   - Android app

6. **Advanced Community**
   - Groups
   - Polls
   - Events
   - Rich link previews

---

## Conclusion

This graduation project scope includes **45 carefully selected use cases** that demonstrate:

- **Full-stack development** skills
- **Database design** expertise
- **Real-time communication** implementation
- **Authentication & security** best practices
- **Complex business logic** handling
- **User experience** design
- **API development** proficiency

The excluded features (63 use cases) are either:
- Too complex for graduation timeline
- Require third-party integrations beyond scope
- Nice-to-have features that don't impact core functionality

This scope is **realistic, achievable, and impressive** for a graduation project while leaving room for future expansion.

---

**Prepared by:** Mohamed Amin Hassan  
**Date:** November 12, 2025  
**Status:** Ready for Implementation
