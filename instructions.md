### ⚠️ Important Security Notice (StackBlitz Users)

If you are working on this task using StackBlitz, remember to delete your firebase.js file before submitting your code.

#### Why?

Your Firebase configuration contains sensitive credentials. When working on StackBlitz, these files can be publicly exposed, which may lead to security risks such as unauthorized access to your Firebase project.

### Before submission:

- Remove firebase.js

For in-person (IRL) classes, it is recommended to download the project and run it locally for better security.

### Upload and Display Images 📸

#### Task:

Create a React component that allows users to select an image file, retrieve the download URL from Firebase Storage and display the image on the page.

#### Instructions:

1. **Create a React Component:**

   - Create a form with a file input that allows users to select an image.
   - When the user selects a file, upload it to Firebase Storage.
   - Retrieve the download URL of the uploaded image.
   - Display the image on the page using the retrieved URL.

2. **Firebase Setup:**

   - Ensure Firebase Storage is configured and initialized in the project (using Firebase SDK).
   - Students should verify that the file uploads successfully and the URL can be accessed.

3. **Expected Interactions:**

   - **Form Submission:**

     - User selects an image and submits the form.
     - The image is uploaded to Firebase Storage.
     - The download URL is retrieved.

   - **Image Display:**
     - The uploaded image is displayed on the page using the download URL.

**Files to Work On:** `ImageUpload.jsx` (React component for uploading and displaying images)

4. **Reference:**
   - React Form: https://www.w3schools.com/react/react_forms_submit.asp
   - Firebase Storage Upload Files: https://firebase.google.com/docs/storage/web/upload-files#upload_files
   - Firebase Storage Download Files: https://firebase.google.com/docs/storage/web/download-files#download_data_via_url
