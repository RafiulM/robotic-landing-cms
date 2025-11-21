flowchart TD
  Landing[Landing Page] --> BlogList[Public Blog List]
  BlogList --> BlogDetail[Public Blog Detail]
  Landing --> SignIn[Sign In]
  SignIn --> Auth{Authenticated}
  Auth -->|Yes| Dashboard[Admin Dashboard]
  Auth -->|No| SignIn
  Dashboard --> ManageList[Manage Blog List]
  ManageList --> CreateNew[Create New Post]
  ManageList --> EditExisting[Edit Existing Post]
  CreateNew --> Editor[Markdown Editor]
  EditExisting --> Editor
  Editor --> SaveAction[Save Post]
  SaveAction --> ManageList
  Dashboard --> SignOut[Sign Out]