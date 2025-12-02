# How to Update Supabase Email Template

Follow these steps to add the beautiful LadyLayer email template to your Supabase project:

## Step 1: Access Email Templates

1. Go to your **Supabase Dashboard**: https://supabase.com/dashboard
2. Select your project
3. Navigate to **Authentication** → **Email Templates** (or **Settings** → **Auth** → **Email Templates**)

## Step 2: Update Confirmation Email

1. Find the **"Confirm signup"** email template
2. Click on it to edit
3. You'll see two tabs: **"Source"** and **"Preview"**

## Step 3: Copy the Template

1. Open the file `supabase_email_body_only.html` from this project (for signup confirmation)
2. Copy the **entire HTML content**
3. Go back to Supabase and click the **"Source"** tab
4. **Replace** all existing content with the copied HTML

## Step 4: Important - Keep the Variables

Make sure these variables remain in the template (they're already included):
- `{{ .ConfirmationURL }}` - This is the confirmation link that Supabase will replace

## Step 5: Preview

1. Click the **"Preview"** tab to see how it looks
2. The template should show:
   - Beautiful gradient header and footer
   - LadyLayer branding
   - Elegant pink/purple color scheme
   - Professional confirmation button

## Step 6: Save

1. Click **"Save"** or **"Update"** to save your changes
2. Test by signing up a new account - you should receive the beautiful email!

---

## Password Reset Email Template

To set up the password reset email:

1. In Supabase, go to **Authentication** → **Email Templates**
2. Find the **"Reset password"** email template
3. Click on it to edit
4. Open the file `supabase_reset_password_email.html` from this project
5. Copy the **entire HTML content**
6. Paste it into the **"Source"** tab in Supabase
7. Make sure `{{ .ConfirmationURL }}` is included (it's already there)
8. Click **"Preview"** to see how it looks
9. Click **"Save"** to save your changes

The password reset email has:
- Same beautiful design as the signup email
- Security notice about link expiration
- Clear call-to-action button
- Alternative text link

## Template Features

✨ **What's included:**
- Modern glassmorphism design matching your site
- Pink to purple gradient theme
- Responsive design (works on mobile)
- Clear call-to-action button
- Professional branding
- Security message about link expiration
- Alternative text link if button doesn't work

## Customization

You can customize:
- Colors: Change the gradient colors in the `background: linear-gradient()` properties
- Logo: Replace the "L" icon with your actual logo image
- Text: Modify any of the text content
- Links: Update the unsubscribe and privacy policy links

## Testing

After updating:
1. Sign up with a test email
2. Check your inbox (and spam folder)
3. The email should look beautiful and match your site's aesthetic!

---

**Note**: The template uses modern CSS that works in most email clients. Some older email clients may not support all features, but it will still be readable.

