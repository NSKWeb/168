# Deployment Guide

This guide provides instructions on how to deploy this static website to a VPS (like Contabo or Hostinger) running a web server like Apache or Nginx. The simplest method for deploying a static site is to upload the files using an FTP client.

## Prerequisites

1.  **A VPS:** You should have a Virtual Private Server from a provider like Contabo or Hostinger.
2.  **A Web Server:** Your VPS should have a web server (like Apache2 or Nginx) installed and running.
3.  **FTP Client:** You need an FTP client installed on your local machine. Popular choices include [FileZilla](https://filezilla-project.org/) and [Cyberduck](https://cyberduck.io/).
4.  **FTP Credentials:** You will need the FTP username, password, and server IP address for your VPS. You can usually find or create these in your hosting control panel (e.g., cPanel, Plesk).

## Deployment Steps

### Step 1: Prepare Your Files

All the necessary files are in the root directory of this project. You do not need to build or compile anything. The files to be uploaded are:

-   `*.html` (all HTML files)
-   `css/` (directory)
-   `js/` (directory)
-   `data/` (directory)

### Step 2: Connect to Your Server via FTP

1.  Open your FTP client.
2.  Enter your server's IP address in the "Host" field.
3.  Enter your FTP username and password.
4.  The port is usually 21 for FTP, but your provider may specify a different one.
5.  Click "Connect".

### Step 3: Upload the Files

1.  Once connected, you will see your local file system on one side and the remote server's file system on the other.
2.  Navigate to the web root directory on your server. This is the public folder where your website's files should be placed. The name of this directory varies, but common names are:
    -   `public_html`
    -   `www`
    -   `/var/www/html` (for Apache/Nginx on Linux)
3.  On your local file system side, navigate to the project directory containing the website files.
4.  Select all the necessary files and directories (`index.html`, `calculator.html`, `css/`, `js/`, etc.) and drag them into the web root directory on the server side.
5.  Wait for the file transfer to complete.

### Step 4: Verify the Deployment

1.  Open your web browser.
2.  Navigate to your domain name or your server's IP address.
3.  You should see the home page of the fertilizer calculator website. Click around to ensure all pages and the calculator functionality are working correctly.

That's it! Your static website is now live.
