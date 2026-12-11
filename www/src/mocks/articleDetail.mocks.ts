export const mockArticleDetails = [
  {
    "id": 1,
    "article_id": 5,
    "type": 4,
    "asc_index": 1,
    "title": "",
    "value": "Normally we have to ssh login to our gateway server first. <br/>\nThen We have to login again to our webserver from our gateway server. <br/>\nSO we should skip to logging into our jump server manually. <br>\nOK, Here we go!",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-06 23:30:03",
    "updated_at": "2022-02-06 23:30:03",
    "deleted_at": ""
  },
  {
    "id": 2,
    "article_id": 5,
    "type": 3, // single code
    "asc_index": 2,
    "title": "normal ssh login",
    "value": "ssh -i ~/key/jumpserver.pem ec2-user@xxx.xxx.xxx.xxx",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 3,
    "article_id": 5,
    "type": 4,
    "asc_index": 3,
    "title": "",
    "value": "let login with shortcut.<br>\r\nwe have to create config file <br> so pls modify or create  <b>/.ssh/config</b>~ file",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 4,
    "article_id": 5,
    "type": 2, // gist
    "asc_index": 4,
    "title": "~/.ssh/config",
    "value": "65b9b7940d81e407b4af5159810a88b0",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 5,
    "article_id": 5,
    "type": 3, // single code
    "asc_index": 5,
    "title": "test your config jump server",
    "value": "ssh jumpserver",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 6,
    "article_id": 5,
    "type": 3, // single code
    "asc_index": 6,
    "title": "test your webserver config ",
    "value": "ssh webserver",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 7,
    "article_id": 5,
    "type": 4,
    "asc_index": 7,
    "title": "",
    "value": "I hope this article would help your need.<br/>\nThank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-06 23:30:03",
    "updated_at": "2022-02-06 23:30:03",
    "deleted_at": ""
  },
  {
    "id": 8,
    "article_id": 6,
    "type": 4,
    "asc_index": 1,
    "title": "",
    "value": "-",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-06 23:30:03",
    "updated_at": "2022-02-06 23:30:03",
    "deleted_at": ""
  },
  {
    "id": 9,
    "article_id": 6,
    "type": 4,
    "asc_index": 2,
    "title": "",
    "value": "In this article, <br/>\r\nour public server's ip address is xxx.xxx.xxx.xxx and we will listen it from port 80.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-06 23:30:03",
    "updated_at": "2022-02-06 23:30:03",
    "deleted_at": ""
  },
  {
    "id": 10,
    "article_id": 6,
    "type": 3, // single code
    "asc_index": 3,
    "title": "our public server side listen connection",
    "value": "Listener command redacted.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 11,
    "article_id": 6,
    "type": 4,
    "asc_index": 4,
    "title": "",
    "value": "While we are listing connection from our public svr port 80, <br/>we have to make reverse shell from remote sever.<br/>\r\nthe following command is for the <b>remote server</b>.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-06 23:30:03",
    "updated_at": "2022-02-06 23:30:03",
    "deleted_at": ""
  },
  {
    "id": 12,
    "article_id": 6,
    "type": 3, // single code
    "asc_index": 5,
    "title": "Bash Reverse Shell",
    "value": "Executable reverse-shell example redacted.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 13,
    "article_id": 6,
    "type": 3, // single code
    "asc_index": 6,
    "title": "PHP Reverse Shell",
    "value": "Executable reverse-shell example redacted.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 14,
    "article_id": 6,
    "type": 3, // single code
    "asc_index": 7,
    "title": "Java Reverse Shell",
    "value": "Executable reverse-shell example redacted.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 15,
    "article_id": 6,
    "type": 3, // single code
    "asc_index": 8,
    "title": "NodeJS Reverse Shell",
    "value": "Executable reverse-shell example redacted.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 16,
    "article_id": 6,
    "type": 4,
    "asc_index": 8,
    "title": "How to prevent it?\r\n",
    "value": "In general, a reverse shell on its own is not malicious and can also be used for legitimate purposes, for example, for remote server administration. If you don\u00e2\u20ac\u2122t need to use reverse shells, you can try to limit the possibility to create them but it is very difficult: <br/>\r\n<ul>\r\n<li>You can impose strict control of outgoing connections. However, this is only possible for very specialized servers. And there is nothing to stop the attacker from opening a listener on a common port such as 80. In such a case, all connections would have to be monitored for content as well.</li>\r\n<li>You can disable most tools that make it possible to create a reverse shell, but again this is only possible for very specialized servers. As you can see above, reverse shells can be created using different tools and languages. Therefore, you may make it more difficult for the attacker, but not impossible.</li>\r\n<li>Setting up your webserver in the private subnet.</li>\r\n</ul>",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-07 00:26:29",
    "updated_at": "2022-02-07 00:26:29",
    "deleted_at": ""
  },
  {
    "id": 17,
    "article_id": 8,
    "type": 4,
    "asc_index": 1,
    "title": "Cost-effective",
    "value": "With a serverless architecture, you pay only for what you use. There is no idle capacity, no wasted resources, or money.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 18,
    "article_id": 8,
    "type": 4,
    "asc_index": 2,
    "title": "No Server Management:",
    "value": "Say goodbye to infrastructure management. No downtime, no provisioning or maintaining of servers ever again.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 19,
    "article_id": 8,
    "type": 4,
    "asc_index": 3,
    "title": "Virtually limitless scalability:",
    "value": "Scale only functions and not the application. Scaling up or down is as simple as executing a few lines of code.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 20,
    "article_id": 8,
    "type": 4,
    "asc_index": 4,
    "title": "High availability:",
    "value": "Extreme fault tolerance, which is made possible by multiple redundancies, is baked into the serverless architecture.\r\n\r\n",
    "before_description": "Ok let's start the show.<br>Go to Amplify Session as show in picture.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 21,
    "article_id": 7,
    "type": 1,
    "asc_index": 1,
    "title": "1 : go to amplify",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+4.39.26+AM.png",
    "before_description": "you can reach by typing \"amplify\" on search box.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 22,
    "article_id": 7,
    "type": 1,
    "asc_index": 2,
    "title": "2 : Choose Host web app",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+5.06.32+AM.png",
    "before_description": "AWS Amplify > All apps > Click on \"New app\" > then choose \"Host web app\".",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 23,
    "article_id": 7,
    "type": 1,
    "asc_index": 3,
    "title": "3 : Choose GitHub",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+5.22.37+AM.png",
    "before_description": "Choose the \"GitHub\" then click \"Continue\".",
    "after_description": "After you have click \"continue\", amplify will ask you to fill up github info. fill it up then press \"ok\".",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 24,
    "article_id": 7,
    "type": 1,
    "asc_index": 4,
    "title": "4 : Add Repository and Branch",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+5.34.50+AM.png",
    "before_description": "Choose your repository and branch from dropdown list.",
    "after_description": "then press \"Next\"",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 25,
    "article_id": 7,
    "type": 1,
    "asc_index": 5,
    "title": "5 : Configure Build Settings",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+6.08.40+AM.png",
    "before_description": "Just add your app name. In this tutorial, i use the name as github repository name.",
    "after_description": "then press \"Next\"",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 26,
    "article_id": 7,
    "type": 1,
    "asc_index": 6,
    "title": "6 : Review",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+6.12.04+AM.png",
    "before_description": "It is the final review. pls take a check all the config. your repository and branch is ok?",
    "after_description": "If you are sure, press \"save and deploy\"",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 27,
    "article_id": 7,
    "type": 1,
    "asc_index": 7,
    "title": "7 : Deployment",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+6.12.58+AM.png",
    "before_description": "You have to wait a few minutes.",
    "after_description": "you can check your deployment in real time.",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 28,
    "article_id": 7,
    "type": 1,
    "asc_index": 8,
    "title": "8 : Verify",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/deploy-reactjs-to-amplify/Screen+Shot+2022-02-16+at+6.16.23+AM.png",
    "before_description": "After verify, all the step will be gree.\r\nIt means you can visit to your amplify app. click on it.",
    "after_description": "it is your fist step of amplify. now you can visit to you. ",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 29,
    "article_id": 9,
    "type": 4,
    "asc_index": 1,
    "title": "",
    "value": "In this tutorial, I would make it cover for both Centos and Ubuntu.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 30,
    "article_id": 9,
    "type": 4,
    "asc_index": 2,
    "title": "Step : 1",
    "value": "Update the System",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 31,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 3,
    "title": "",
    "value": "yum update all",
    "before_description": "For CentOS or Red Hat",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 32,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 4,
    "title": "",
    "value": "apt-get update",
    "before_description": "For Ubuntu",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 33,
    "article_id": 9,
    "type": 4,
    "asc_index": 5,
    "title": "Step : 2",
    "value": "Install the dependencies",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 34,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 6,
    "title": "",
    "value": "sudo yum install automake fuse fuse-devel gcc-c++ git libcurl-devel libxml2-devel make openssl-devel",
    "before_description": "For CentOS or Red Hat",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 35,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 7,
    "title": "",
    "value": "sudo apt-get install automake autotools-dev fuse g++ git libcurl4-gnutls-dev libfuse-dev libssl-dev libxml2-dev make pkg-config",
    "before_description": "For Ubuntu or Debian",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 36,
    "article_id": 9,
    "type": 4,
    "asc_index": 8,
    "title": "Step : 3",
    "value": "Clone s3fs source code from git",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 37,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 9,
    "title": "",
    "value": "git clone https://github.com/s3fs-fuse/s3fs-fuse.git",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 38,
    "article_id": 9,
    "type": 4,
    "asc_index": 10,
    "title": "Step : 4",
    "value": "compile and install s3fs",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 39,
    "article_id": 9,
    "type": 2, // gist
    "asc_index": 11,
    "title": "",
    "value": "745fd11142c6a3fb1ab0b0407277d3a0",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 40,
    "article_id": 9,
    "type": 4,
    "asc_index": 12,
    "title": "Step : 5",
    "value": "Getting key and secret for s3 bucket",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 41,
    "article_id": 9,
    "type": 4,
    "asc_index": 13,
    "title": "",
    "value": "Go to AWS Menu -> Your AWS Account Name -> My Security Credentials. Here your IAM console will appear. You have to go to Users > Your Account name and under permissions Tab, check whether you have sufficient access on S3 bucket. If not, you can manually assign an existing  \u00e2\u20ac\u0153S3 Full-Access\u00e2\u20ac\u009d policy or create a new policy with sufficient permissions.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 42,
    "article_id": 9,
    "type": 4,
    "asc_index": 14,
    "title": "Step : 6",
    "value": "You skip \"step : 6\", if your key and secret has the \"S3 Full-Access\"",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 43,
    "article_id": 9,
    "type": 2, // gist
    "asc_index": 15,
    "title": "",
    "value": "fd9f86d1489c20f4ad43c26667b8ddca",
    "before_description": "you can create policy with the follwing code in ur IAM policy.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 44,
    "article_id": 9,
    "type": 4,
    "asc_index": 16,
    "title": "Step : 7",
    "value": "Create a file to store s3 key and secret.",
    "before_description": "",
    "after_description": "For this tutorial. I created \"/etc/s3key\"",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 45,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 17,
    "title": "",
    "value": "Your_accesskey:Your_secretkey",
    "before_description": "save your key and secret as the following.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 46,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 18,
    "title": "Step : 8",
    "value": "sudo chmod 640 /etc/s3key",
    "before_description": "Set the permission into /etc/s3key file",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 47,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 19,
    "title": "Step : 9",
    "value": "mkdir /var/www/media",
    "before_description": "It is time to mount. we have finished collecting necessary things. For this tutorial we will mount our s3 backet to /var/www/media directory. first we have to create directory.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 48,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 20,
    "title": "",
    "value": "s3fs your_bucket -o use_cache=/tmp -o allow_other -o uid=1001 -o mp_umask=002 -o multireq_max=5 /var/www/media",
    "before_description": "after we have created the direction, we have to mount with the following command.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 49,
    "article_id": 9,
    "type": 3, // single code
    "asc_index": 21,
    "title": "Step : 10",
    "value": "echo \"$(which s3fs) your_bucket-o use_cache=/tmp -o allow_other -o uid=1001 -o mp_umask=002 -o multireq_max=5 /var/www/media\">/etc/rc.local",
    "before_description": "Auto Remount after reboot the system",
    "after_description": "or",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 50,
    "article_id": 9,
    "type": 2, // gist
    "asc_index": 22,
    "title": "",
    "value": "887a72a485edf8c4797ac911bcb2a13b",
    "before_description": "",
    "after_description": "Everything is finished.",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 51,
    "article_id": 9,
    "type": 4,
    "asc_index": 23,
    "title": "Congrats!! ",
    "value": "You have successfully mounted your S3 bucket to your EC2 instance.",
    "before_description": "",
    "after_description": "  ",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 52,
    "article_id": 10,
    "type": 4,
    "asc_index": 2,
    "title": "Let's start the show!",
    "value": "Let me assume you already had the Next.js Project and Google Analytics Console.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 53,
    "article_id": 10,
    "type": 3, // single code
    "asc_index": 3,
    "title": "Step 1:",
    "value": "NEXT_PUBLIC_GA_MEASUREMENT_ID=G-46xxxxxxxx",
    "before_description": "In my case, I keep my `GA_MEASUREMENT_ID` in environment variables (.env).",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 54,
    "article_id": 10,
    "type": 2, // gist
    "asc_index": 4,
    "title": "Step 2:",
    "value": "7a1f6869c4285886c7f25d31bb2f1cb0",
    "before_description": "Update your 'next.config.js' file with the following content.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 55,
    "article_id": 10,
    "type": 1,
    "asc_index": 1,
    "title": "Passing Variable Flow.",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/google-analytics-with-next-js/passingenvtolayout.png",
    "before_description": "We have to pass our GA_MEASUREMENT_ID variable from .env file to our layout as the following concept.",
    "after_description": "",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 56,
    "article_id": 10,
    "type": 2, // gist
    "asc_index": 5,
    "title": "Step 3:",
    "value": "02511e5fec3a438c0d6f2143b503f1e8",
    "before_description": "It is time to combine google analytics code to our layout.js. I do not use additional third party component. There is Build-In component in Next.js. Please check the following code.",
    "after_description": "go back to your google analytics conole and check the status. It will work.",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 57,
    "article_id": 10,
    "type": 4,
    "asc_index": 6,
    "title": "Congrulation!",
    "value": "You have successfully combine you next.js and google analytics.",
    "before_description": "",
    "after_description": "Thank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "created_at": "2022-02-11 20:26:52",
    "updated_at": "2022-02-11 20:26:52",
    "deleted_at": ""
  },
  {
    "id": 58,
    "article_id": 11,
    "type": 4,
    "asc_index": 1,
    "title": "(1) : BENEFIT OF GOOGLE ADSENSE",
    "value": "There are lots of benefit. ok let's check what they are. ",
    "before_description": "",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 59,
    "article_id": 11,
    "type": 4,
    "asc_index": 2,
    "title": "Right ads for your website",
    "value": "Right ads for your website means Google AdSense only show the ad on your website that is relevant to your content.",
    "before_description": "",
    "after_description": "Example:\nSuppose your website content is about education then the ad appear on your website are related to education or technology.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 60,
    "article_id": 11,
    "type": 4,
    "asc_index": 3,
    "title": "Responsive ads",
    "value": "Now a days huge number of user coming from mobile devices so to make your website more mobile friendly Google AdSense provide responsive ads.",
    "before_description": "",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 61,
    "article_id": 11,
    "type": 4,
    "asc_index": 4,
    "title": "Control in your hand",
    "value": "You can block the ads that you don\u00e2\u20ac\u2122t like to appear on your website ",
    "before_description": "",
    "after_description": "You can choose ad size as per your choice and put the ad where you want to place it.<br/>",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 62,
    "article_id": 11,
    "type": 4,
    "asc_index": 5,
    "title": "(2) Let's start How to integrate Google AdSense and Next.js",
    "value": "",
    "before_description": "",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 63,
    "article_id": 11,
    "type": 1,
    "asc_index": 6,
    "title": "Get the first important code from google adsense.",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/google-adsense-with-next-js/google-adsense-console.png",
    "before_description": "Let assume you alread knew how to register on Google AbSense  https://www.google.com/adsense . If not, pls registry  and get the codes from there.",
    "after_description": "click on \"Get code\".",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 64,
    "article_id": 11,
    "type": 2, // gist
    "asc_index": 7,
    "title": "adsbygoogle.js sample",
    "value": "6204c438a6e60a51debce81a70f0b1ed",
    "before_description": "Copy and paste this code in the HTML of your site, between the <head> and </head> tags. No need to add repeatedly even if you have multiple adsense.",
    "after_description": "This code to check the connection of your site and adsense.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 65,
    "article_id": 11,
    "type": 1,
    "asc_index": 8,
    "title": "Code Flow",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/google-adsense-with-next-js/code-flow.png",
    "before_description": "From now on traditional javascript will not be ok in Next.js. so let me explain some code flow for Next.js.",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 66,
    "article_id": 11,
    "type": 4,
    "asc_index": 9,
    "title": "Create new ad unit on Google AdSense Console",
    "value": "<ul>\n<li>Display ads</li>\n<li>In-Feed ads</li>\n<li>In-article ads</li>\n</ul>",
    "before_description": "There are 3 kinds of ads.",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 67,
    "article_id": 11,
    "type": 1,
    "asc_index": 10,
    "title": "",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/google-adsense-with-next-js/google-adsense-ad-units.png",
    "before_description": "",
    "after_description": "Choose the one, you want. In this tutorial I use Display ads.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 68,
    "article_id": 11,
    "type": 2, // gist
    "asc_index": 11,
    "title": "Sample Code",
    "value": "97d9973a3bc4e92038fe844258169ed9",
    "before_description": "Here is the sample code for your ad unit.",
    "after_description": "keep in mid it as \"ad unit code\". we have to modify this code to use in our Next.js.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 69,
    "article_id": 11,
    "type": 2, // gist
    "asc_index": 12,
    "title": "Create GoogleAds Component",
    "value": "cfd41dd467153571e9406058e944a041",
    "before_description": "create projectRoot/components/GoogleAds.js with the following code.",
    "after_description": "We have to use this component from our Page1.js and Page2.js or somewhere.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 70,
    "article_id": 11,
    "type": 2, // gist
    "asc_index": 13,
    "title": "Create MainLayout.js",
    "value": "2022c34ee67583e10d00f86b3961d357",
    "before_description": "create projectRoot/components/MainLayout.js with the following code.",
    "after_description": "We will use this MainLayout.js from Pages as the Layout template.",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 71,
    "article_id": 11,
    "type": 4,
    "asc_index": 15,
    "title": "Remark",
    "value": "you may need to wait couple of weeks to be validate your google adsense account.<br/> Thank you so much for reading my article, have a good day or night.",
    "before_description": "",
    "after_description": "",
    "created_at": "2222-02-20 02:02:32",
    "updated_at": "2222-02-20 02:02:32",
    "deleted_at": ""
  },
  {
    "id": 72,
    "article_id": 11,
    "type": 2, // gist
    "asc_index": 14,
    "title": "Create Page1.js",
    "value": "c0c42dc23c943d79ffffab830e412885",
    "before_description": "create projectRoot/pages/Page1.js with the following code.",
    "after_description": "done. ",
    "created_at": "2022-02-20 02:19:32",
    "updated_at": "2022-02-20 02:19:32",
    "deleted_at": ""
  },
  {
    "id": 73,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 4,
    "asc_index": 1,
    "title": "Tabel of Content :",
    "value": "<ul>\n    <li>Understanding CIDR Block</li>\n    <li>Calculation the IP address Range by Prefix</li>\n    <li>Create VPC with custom Public/Private Subnet</li>\n</ul>",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 74,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 4,
    "asc_index": 2,
    "title": "Understanding CIDR blocks",
    "value": "CIDR blocks are groups of addresses that share the same prefix and contain the same number of bits. The combination of multiple connecting CIDR blocks into a larger whole, sharing a common network prefix, is what constitutes supernetting.\n<br/>The size of CIDR blocks can be determined by the length of the prefix. ",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 75,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 4,
    "asc_index": 3,
    "title": "Calculation the IP address Range by Prefix",
    "value": "When creating a range, IP addresses are organized sequentially. Thus, the IP address that would follow\n10.0.1.35 would be 10.0.1.36. Once a digit has reached 255, the next IP address in sequential\norder will depend on the previous number. For example, the next address after 10.0.1.255 would be\n10.0.2.0<br/><br/>\n\n2^x is the general form for 2 raised to the power of x. X can be any number from 0 to infinity. 2^x means 2 multiplied by itself x times. For example, 2^3 means 2*2*2 or 8.<br/>\nFor most computer and networking issues, we only need to work with the powers of 2 from 0 to 8.<br/>\n10.0.2.0/32 is the meaning of [ 10.0.2.0 to 10.0.2.0 + 2^(32-32) ] = [ 10.0.2.0 to 10.0.2.1 ] <br/>\n10.0.2.0/24 is the meaning of [ 10.0.2.0 to 10.0.2.0 + 2^(32-24) ] = [ 10.0.2.0 to 10.0.2.255 ] <br/>\n2^(32-prefix) = 2^(32-32) = 2^0 = 1<br/>\n2^(32-prefix) = 2^(32-31) = 2^1 = 2<br/>\n2^(32-prefix) = 2^(32-30) = 2^2 = 4<br/>\n2^(32-prefix) = 2^(32-29) = 2^3 = 8<br/>\n2^(32-prefix) = 2^(32-28) = 2^4 = 16<br/>\n2^(32-prefix) = 2^(32-27) = 2^5 = 32<br/>\n2^(32-prefix) = 2^(32-26) = 2^6 = 64<br/>\n2^(32-prefix) = 2^(32-25) = 2^7 = 128<br/>\n2^(32-prefix) = 2^(32-24) = 2^8 = 256<br/>\netc...",
    "before_description": "Calculation the IP address Range (also called a prefix). ",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 76,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 4,
    "title": "Create VPC with custom Public/Private Subnet",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/sample-vpc-with-subnets.png",
    "before_description": "Let's create VPC as the following diagram.",
    "after_description": "IP range of the subnet can not be increase than the CIDR block range. I deleted default vpc. so let's create new one as our need.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 77,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 5,
    "title": "Let's go to VPC console and Create.new one. ",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/click-vpc.png",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 78,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 6,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/lunchvpc.png",
    "before_description": "Click on Lunch VPC Wizard",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 79,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 7,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/selectPubic.png",
    "before_description": "select \"VPC with a Single Public Subnet\" then click on \"Select\".",
    "after_description": "after that , we will create another CIDR Block and public / private subnets.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 80,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 8,
    "title": "Create vpc with 1 CIDR block and 1 public subnet.",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/vpcwithpublic.png",
    "before_description": "let create one CIDR Block range : 10.0.0.0/16 and  one public subnet range 10.0.1.0/24. with this subnet we will get ip from 10.0.1.0 to 10.0.1.255. name is \" Demo - Public subnet \"",
    "after_description": "for the next, let's study why \"Demo - Public subnet\" become \"public\". why? ",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 81,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 9,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/demo-public-routetable.png",
    "before_description": "Why \"Demo - PUblic subnet\" become Public subnet? anser is  because of \"Internet gateway\". our demo publci subnet is associated with internet gateway as 0.0.0.0/0 IGW. keep in mind, direct internet gateway means public subnet.",
    "after_description": "Within the public subnet, we can create public instances. public instance mean \" can be accessed over the  internet even out of aws cloud\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 82,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 10,
    "title": "Create Private Subnet",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/create-private-subnet.png",
    "before_description": "for now , let's create private subnet. name as \"Demo-Private_subnet\".",
    "after_description": "After we create subnet. we have to configure route table for our \"demo-private-subnet\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 83,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 11,
    "title": "Create NAT Gateway",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/clicknatgateway.png",
    "before_description": "If we do not configure anything, resource from our private subnet will not get internet access. to get the internet access, we have to create NAT gateway first and setup route table for our subnet.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 84,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 12,
    "title": "",
    "value": "media/articles/how-to-create-vpc-with-public-private-subnets/create-Nat.png",
    "before_description": "Your Nat gateway must be within Public Subnet and must has Public IP, Generate Elastic IP too.",
    "after_description": "and then click on \"create nat gateway\".",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 85,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 13,
    "title": "Create and Configure Private Route Table",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/clickonrt.png",
    "before_description": "Choose from navigation.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 86,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 14,
    "title": "",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/create-rt.png",
    "before_description": "just follow as the following image.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 87,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 15,
    "title": "Edit routes",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/edit-routetable.png",
    "before_description": "It is time to map our NAT Gateway to our private route table. first we have to edit routes on our route table.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 88,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 16,
    "title": "Add route",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/1.png",
    "before_description": "click on \"Add Route\"",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 89,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 17,
    "title": "Choose NAT gateway",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/2.png",
    "before_description": "destination must be 0.0.0.0/0 and choose NAT Gateway.",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 90,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 18,
    "title": "Save Change",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/3.png",
    "before_description": "choose your NAT Gateway and press on \"Save Change\".",
    "after_description": "after adding NAT route to our route table, we have to associate our private route table and our private subnet.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 91,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 19,
    "title": "Subnet Associations",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/4.png",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 92,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 1,
    "asc_index": 20,
    "title": "Save Association",
    "value": "https://d2y7r2fmr1u4v.cloudfront.net/article/how-to-create-vpc-with-public-private-subnet/5.png",
    "before_description": "choose your public subnet and then click on \"save association\"",
    "after_description": "after all, we have 2 subnets, public and private.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 93,
    "article_id":{"$oid": "6b1ae7b026b8b31e2782a668"},
    "type": 4,
    "asc_index": 21,
    "title": "Conclusion:",
    "value": "",
    "before_description": "create VPC with one CIDR block. then Create Public Subnet With Internet Gateway, then Create NAT Gateway to pass Internet access from Internet Gateway to Private Subnet.",
    "after_description": "Thank for reading my article.",
    "created_at": "2022-02-23 03:27:27",
    "updated_at": "2022-02-23 03:27:27",
    "deleted_at": ""
  },
  {
    "id": 94,
    "article_id": 13,
    "type": 4,
    "asc_index": 1,
    "title": "",
    "value": "<ul>\n    <li>Installation</li>\n    <li>Understanding Deployment Process</li>\n    <li>Define Servers (hosts)</li>\n    <li>Define Stages</li>\n    <li>Define Tasks and variables</li>\n    <li>Test your task</li>\n    <li>Group the Tasks</li>\n    <li>Execute deploy command</li>\n</ul>",
    "before_description": "Tabel of Content :",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 95,
    "article_id": 13,
    "type": 2, // gist
    "asc_index": 2,
    "title": "Installation",
    "value": "a686c61968564fb328501bd52231660e",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 96,
    "article_id": 13,
    "type": 1,
    "asc_index": 3,
    "title": "Understanding Deployment Process",
    "value": "media/articles/deployer-tutorial/deployment-process1.png",
    "before_description": "Flow is very simple. first ssh login to servers then git clone and make some instruction.",
    "after_description": "In this diagram, we have multi production servers and multi testing server.",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 97,
    "article_id": 13,
    "type": 2, // gist
    "asc_index": 4,
    "title": "Define Servers (hosts)",
    "value": "770486dd6c3ab5e44c57c45082269b7c",
    "before_description": "To connect to remote host we need to specify IP address, identity key or private key. We can add our identity key directly into host definition, but better to put it in ~/.ssh/config file:",
    "after_description": "\"ForwardAgent yes\" is the meaning of forwarding ssh agent. ssh login flow ( ssh from localhost to => gateway => production/testing servers ). we use gatewayServer as jump server.",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 98,
    "article_id": 13,
    "type": 2, // gist
    "asc_index": 5,
    "title": "Define Stages",
    "value": "0748bf128ea765fa8a7ce50b2193d757",
    "before_description": "Define production and testing stage as the following code. \"deployer.php\"",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 99,
    "article_id": 13,
    "type": 2, // gist
    "asc_index": 6,
    "title": "Define Tasks and variables",
    "value": "e16f39303830bde95d1ec45498e997ee",
    "before_description": "In this example, I will execute \"pwd\" command on the servers and use the \"deploy_path\" variable.",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 100,
    "article_id": 13,
    "type": 3, // single code
    "asc_index": 7,
    "title": "Test your task",
    "value": "dep pwdCommand -- production",
    "before_description": "command -> dep [task] -- [stage]",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 101,
    "article_id": 13,
    "type": 3, // single code
    "asc_index": 8,
    "title": "",
    "value": `$ dep pwdCommand -- production
Executing task pwdCommand
/var/www/html/production
/var/www/html/production
Ok`,
    "before_description": "OutPut",
    "after_description": "for the next, let's study why \"Demo - Public subnet\" become \"public\". why? ",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 102,
    "article_id": 13,
    "type": 4,
    "asc_index": 9,
    "title": "Group the Tasks",
    "value": "<ul>\n<li>git:clone</li>\n<li>git:pull</li>\n<li>apache:restart</li>\n<li>success : output success message</li>\n</ul>",
    "before_description": "In this example, We would deine 4 tasks to deploy to our stages ( production, testing )",
    "after_description": "we will not execute all task one by one from the terminal. we will execute only one time. so we have to group the tasks.",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 103,
    "article_id": 13,
    "type": 2, // gist
    "asc_index": 10,
    "title": "",
    "value": "5ff3c94a466a47dca9dab145bf28dc45",
    "before_description": "we will create \"deploy\" task , this will call all the necessary tasks.",
    "after_description": "",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 104,
    "article_id": 13,
    "type": 3, // single code
    "asc_index": 11,
    "title": "Execute deploy command",
    "value": "dep deploy -- production",
    "before_description": "from now we can deploy to production stage or testing stage as the following command",
    "after_description": "Thank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "created_at": "2022-02-26 09:32:57",
    "updated_at": "2022-02-26 09:32:57",
    "deleted_at": ""
  },
  {
    "id": 105,
    "article_id": 14,
    "type": 4,
    "asc_index": 1,
    "title": "",
    "value": "<ul>\n    <li>Generate ssh on terminal</li>\n    <li>Manage ssh access in cPanel</li>\n    <li>Test ssh connection</li>\n</ul>",
    "before_description": "Tabel of Content :",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 106,
    "article_id": 14,
    "type": 1,
    "asc_index": 2,
    "title": "Generate ssh on terminal",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/generate-ssh-key-command-line.png",
    "before_description": "Open your terminal and generate ssh key with this command \"ssh-keygen -t rsa -C youremail@demo.com\"",
    "after_description": "you will get 2 files ( private and public key ). we have to import these keys to our cpanel. let's go to cpanel.",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 107,
    "article_id": 14,
    "type": 1,
    "asc_index": 3,
    "title": "Manage ssh access in cPanel",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/ssh-access-cpanel.png",
    "before_description": "Login to your cpanel and search \"SSH Acces\". please refer this screen shoot.",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 108,
    "article_id": 14,
    "type": 1,
    "asc_index": 4,
    "title": "",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/manage-ssh-keys-cpanel.png",
    "before_description": "Click on Manage SSH Keys",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 109,
    "article_id": 14,
    "type": 1,
    "asc_index": 5,
    "title": "",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/import-ssh-key-cpanel.png",
    "before_description": "Click Import Key",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 110,
    "article_id": 14,
    "type": 1,
    "asc_index": 6,
    "title": "",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/import-ssh-private-public-key-to-cpanel.png",
    "before_description": "import your private key and public key as the following screen shoot.",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 111,
    "article_id": 14,
    "type": 1,
    "asc_index": 7,
    "title": "",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/check-import-ssh-key-cpanel.png",
    "before_description": "our key will be added as the following screen shoot.",
    "after_description": "but our key can not be used until we authorize it.",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 112,
    "article_id": 14,
    "type": 1,
    "asc_index": 8,
    "title": "",
    "value": "media/articles/how-to-enable-ssh-in-cpanel/authorize-ssh-key-cpanel.png",
    "before_description": "let's authorize our key.",
    "after_description": "After we authorize our key, we can start make login through ssh connection.",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 113,
    "article_id": 14,
    "type": 3, // single code
    "asc_index": 9,
    "title": "Test ssh connection",
    "value": "ssh -i demo cpanelusername@server-ip",
    "before_description": "from now we can access our server through ssh connection. pls login to your server with the following command.",
    "after_description": "ok finished.",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 114,
    "article_id": 14,
    "type": 4,
    "asc_index": 10,
    "title": "",
    "value": "",
    "before_description": "Thank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "after_description": "",
    "created_at": "2022-02-27 11:10:29",
    "updated_at": "2022-02-27 11:10:29",
    "deleted_at": ""
  },
  {
    "id": 115,
    "article_id": 15,
    "type": 4,
    "asc_index": 1,
    "title": "Requirements",
    "value": "<ul>\n<li>A good understanding of Node.js.</li>\n<li>A basic understanding of MySql or any database of your choice.</li>\n</ul>",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 116,
    "article_id": 15,
    "type": 4,
    "asc_index": 2,
    "title": "Authentication",
    "value": "Authentication is the process of verifying a user\u00e2\u20ac\u2122s identification through the acquisition of credentials and using those credentials to confirm the user\u00e2\u20ac\u2122s identity.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 117,
    "article_id": 15,
    "type": 4,
    "asc_index": 3,
    "title": "Modules",
    "value": "<ul>\n<li><b>cors</b> - for Cross-Origin Resource Sharing.</li>\n<li><b>crypto</b> - for encrytption password</li>\n<li><b>dotenv</b> - for reading .env content</li>\n<li><b>express</b> - for api service</li>\n<li><b>jsonwebtoken</b> - for authorization and authentication  </li>\n<li><b>mysql</b> - for mysql database  </li>\n</ul>",
    "before_description": "For our project, we have to use the following modules.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 118,
    "article_id": 15,
    "type": 4,
    "asc_index": 4,
    "title": "Authorization",
    "value": "Authorization is the process of allowing authenticated users access to resources by determining whether they have system access permissions.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 119,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 5,
    "title": "Setup NodeJs Project",
    "value": `mkdir api-authorization-nodejs-mysql 
cd api-authorization-nodejs-mysql
touch package.json
`,
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 120,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 6,
    "title": "Code for package.json",
    "value": `
{
  "name": "api-authorization-nodejs-mysql",
  "version": "1.0.0",
  "description": "Tutorial for Multi Authoriazation In NodeJs And MySql.",
  "main": "app.js",
  "scripts": {
    "test": "echo \\"Error: no test specified\\" && exit 1",
    "start": " node app.js"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "cors": "^2.8.5",
    "crypto": "^1.0.1",
    "dotenv": "^16.0.0",
    "express": "^4.17.3",
    "jsonwebtoken": "^8.5.1",
    "mysql": "^2.18.1"
    }
}
    `,
    "before_description": "Insert the following code to your package.json file. (package.json file must be in the under of project root.)",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 121,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 7,
    "title": "Install node modules",
    "value": "npm install",
    "before_description": "we will install node modules with the following command as the package.json said.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 122,
    "article_id": 15,
    "type": 1,
    "asc_index": 8,
    "title": "File structure",
    "value": "media/articles/file-structure-after-all.png",
    "before_description": "After we finished these tutorial, our file structure will be as the following image.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 123,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 9,
    "title": ".env File",
    "value": `SVR_PORT=3000
SVR_IP="0.0.0.0"
DB_HOST=localhost
DB_PORT=3306
DB_USER=your-user
DB_PASSWORD=your-password
DB_NAME=your-database-name
ALLOW_FROM=http://localhost:3333`,
    "before_description": "Now create \"api-authorization-nodejs-mysql/.env\" file and add the following code.",
    "after_description": "Do not forget to replace with your information.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 124,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 10,
    "title": "Configuration file",
    "value": `module.exports = { 
Database:{ 
    HOST: process.env.DB_HOST, 
    PORT: process.env.DB_PORT, 
    USER: process.env.DB_USER, 
    PASSWORD: process.env.DB_PASSWORD, 
    DB: process.env.DB_NAME 
  }, 
  Secret:{ 
    admin:"789hjkty5^&YHTYUJHT^&*IKHUIHT&*UJHT^&UJTYUIjt678ijntuif56yhgde45tfsw456yhtyUIKGT&", 
    user:"kjy78ijgyuhg^&*U&*IKHU*IJY&*IJHG78ikjn8ikh8ijfe434567ujhgfdszxcvbnmkuytfdGU^%$EDFGH" 
  }, 
  Origin:{ 
    allowFrom:process.env.ALLOW_FROM 
  } 
};`,
    "before_description": "let crete configuration fine \"api-authorization-nodejs-mysql/lib/config.js\", process.env will carry your data from .env file.",
    "after_description": "You should update the Secret.admin and Secret.user data with your choice.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 125,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 11,
    "title": "app.js",
    "value": "8e8ceaaa457fe749fc630d6019a7108b",
    "before_description": "app.js is the starter of our app. lets create it \"api-authorization-nodejs-mysql/app.js\" with the following code.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 126,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 12,
    "title": "Test your app and your first route.",
    "value": "npm run start",
    "before_description": "",
    "after_description": "you can now visit http://localhost:3000/test",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 127,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 13,
    "title": "Multi Routes With Prefix",
    "value": "e497420b6c3f4d385d79e549a7cbfe29",
    "before_description": "update app.js with the following code.",
    "after_description": "from now we can use multi prefix routes.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 128,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 14,
    "title": "index.routes.js",
    "value": `module.exports = app => {
  const routePrefix = "admin-api";
  //start Admin Routes
  // http://localhost:3000/admin-api/* ->
  require("./admin-api/admin.routes.js")(app,routePrefix);
  //end Admin Routes
};
`,
    "before_description": "create \"api-authorization-nodejs-mysql/routes/index.routes.js\" file with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 129,
    "article_id": 15,
    "type": 3, // single code
    "asc_index": 15,
    "title": "admin.routes.js",
    "value": `module.exports = (app,prefix) => {
  const adminController = require("../../controllers/admin/admin.controller.js");
  // http://localhost:3000/admin-api/admin/* ->
  app.prefix(\`/\${ prefix }/admin\`, function (adminRoute) {
    // http://localhost:3000/admin-api/admin/login ->
    adminRoute.route('/login').post(adminController.login); 
  });
};`,
    "before_description": "create \"admin-api\" folder in \"api-authorization-nodejs-mysql\" then create \"api-authorization-nodejs-mysql/admin-api/admin.routes.js\" file with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 130,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 16,
    "title": "admin.controller.js",
    "value": "cd581d025e89433be17d7e2afd76f648",
    "before_description": "create \"controllers/admin\" folder in \"api-authorization-nodejs-mysql\" then create \"api-authorization-nodejs-mysql/controllers/admin/admin.controller.js\" file with the following codes.",
    "after_description": "now we can test your route by going this link -> http://localhost:3000/admin-api/admin/login (request method must be \"POST\")",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 131,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 17,
    "title": "Database",
    "value": "a4410db38e2747c16d80a340d225d108",
    "before_description": "created database and restore the following code into your mysql.",
    "after_description": "After creating the database, we have to create model",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 132,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 18,
    "title": "sqlAdapter.js",
    "value": "0be13a98da7d8ab700693fc4aae811c1",
    "before_description": "We will use sqlAdapter.js as the parent class of all our data model.<br/>\nCreate \"api-authorization-nodejs-mysql/models/sqlAdapter.js\" with the following codes.",
    "after_description": "From now we can use our sqlAdapter.js from the child class.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 133,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 19,
    "title": "admin.module.js",
    "value": "ff1b3d483feb0ccbe0c96e7f83c8cd8a",
    "before_description": "I will inherient the sqlAdapter Class and use. Create \"api-authorization-nodejs-mysql/models/admin.module.js\" with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 134,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 20,
    "title": "user.module.js",
    "value": "d1f1c35b7ebdd466b09a81450189b602",
    "before_description": "Create \"api-authorization-nodejs-mysql/models/user.module.js\" with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 135,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 21,
    "title": "Update admin.controler.js",
    "value": "b0803d4495636e6b4ede2364c097fc77",
    "before_description": "we will get email and password from api request, then will retrieve admin record from the database by using email and password, then we will produce jwt token.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 136,
    "article_id": 15,
    "type": 1,
    "asc_index": 22,
    "title": "Test Admin Login Function",
    "value": "media/articles/postman.png",
    "before_description": "do not forget to restart your app. then test with postman as the figure show below.",
    "after_description": "your payload must be json format ( Body ->  raw -> json ). for the next we have to create \"user setup route\". we have to protect this \"user setup\" route with the valid jwt token.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 137,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 23,
    "title": "middleware.function.js",
    "value": "1a78710bd4a35125929a3901846fdd07",
    "before_description": "we will create two middleware \"AdminAuthMiddleWare\" for admin access and \"UserAuthMiddleWare\" for user access in the middleware.function.js file. create \"api-authorization-nodejs-mysql/functions/middleware.function.js\"",
    "after_description": "we will use this function on our routes files.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 138,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 24,
    "title": "admin.routes.js",
    "value": "b141dc6315469ed04481d2813f0f17f6",
    "before_description": "we  have to modify admin.routes.js.",
    "after_description": "next we have to create \"setupUser\" and admin controller file.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 139,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 25,
    "title": "admin.controller.js",
    "value": "a955a5623488729bd9866c5045f24023",
    "before_description": "to create setupUser function we have to modify admin.controller.js file as the following code.",
    "after_description": "then restart the app and run again. then test your setup user route.",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 140,
    "article_id": 15,
    "type": 1,
    "asc_index": 26,
    "title": "Test Setup user By Admin route",
    "value": "media/articles/token.png",
    "before_description": "login to ur admin account from the http://localhost:3003/admin-api/admin/login , you will get the token. you have to create user account with this token as the figure show in below.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 141,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 27,
    "title": "User Sections",
    "value": "61638823b2b93cb1878a0e9a38feacca",
    "before_description": "It is time to create user routes, module, controller for our user sections. let update index.routes.js file.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 142,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 28,
    "title": "user.routes.js",
    "value": "05b1c2f74c79a1be6dd5d4ba2f17da5b",
    "before_description": "create \"api-authorization-nodejs-mysql/routes/user-api/user.routes.js\" with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 143,
    "article_id": 15,
    "type": 2, // gist
    "asc_index": 29,
    "title": "user.controller.js",
    "value": "46e959932b2b6d072aade30161e036cb",
    "before_description": "create \"api-authorization-nodejs-mysql/controllers/user/user.controller.js\" with the following codes.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 144,
    "article_id": 15,
    "type": 1,
    "asc_index": 30,
    "title": "Test your user routes",
    "value": "media/articles/userroutes.png",
    "before_description": "Flow for user routes will be \" login and get the token\", then access getdetail route with these token.",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 145,
    "article_id": 15,
    "type": 4,
    "asc_index": 31,
    "title": "Conslusion",
    "value": "There are two section Admin and User.<br/>\nso we separate routes , controlles and we define two middle for admin and user.<br/>\nfor Admin Section <br/>\n<ul>\n    <li>admin.routes.js</li>\n    <li>admin.model.js</li>\n    <li>middleware.functions.js -> AdminAuthMiddleWare</li>\n    <li>admin.controller.js</li>\n</ul><br/>\nfor User Section<br/>\n<ul>\n    <li>user.routes.js</li>\n    <li>user.model.js</li>\n    <li>middleware.functions.js -> UserAuthMiddleWare</li>\n    <li>user.controller.js</li>\n</ul><br/>\n\nIn the AdminAuthMiddleWare function and UserAuthMiddleWare function, there is \"req.authType\" property.<br/>\nso we can define it is admin or user token.<br/>\nYou can get full source code on my github . pls visit there -> https://github.com/helloakn/api-authorization-nodejs-mysql <br/>\nThank you for taking the time to read my article. I hope you find it helpful. Please feel free to reach out if you have any questions or would like to discuss further.",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-16 01:06:08",
    "updated_at": "2022-03-16 01:06:08",
    "deleted_at": ""
  },
  {
    "id": 146,
    "article_id": 16,
    "type": 4,
    "asc_index": 1,
    "title": "What is Lambda?",
    "value": "Lambda is ServerLess Compute Service that lets you run code without provisioning or managing servers. <br/>\nLambda runs your function only when needed and scales automatically. <br/>\nYou can invoke your Lambda functions using the Lambda API, or Lambda can run your functions in response to events from other AWS services.<br/>\n",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 147,
    "article_id": 16,
    "type": 4,
    "asc_index": 2,
    "title": "What is Lambda Layer?",
    "value": "A layer can contain libraries, a custom runtime, data, or configuration files.<br/>\nLayers promote code sharing and separation of responsibilities so that you can iterate faster on writing business logic.\n",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 148,
    "article_id": 16,
    "type": 4,
    "asc_index": 3,
    "title": "How to create lambda with layer.",
    "value": "<ul>\n<li>Step 1 : Create Layer and Deploy Layer.</li>\n<li>Step 2 : Create Lambda Function and Deploy.</li>\n</ul>",
    "before_description": "Story : I will create CustomDateFormat funcion in lambda layer. then I will use these CustomDateFormat function from lambda function. ",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 149,
    "article_id": 16,
    "type": 1,
    "asc_index": 4,
    "title": "Step 1 : Create Layer and Deploy Layer.",
    "value": "media/articles/create-lambda-layer.png",
    "before_description": "Go to Lambda dashboard and then search and click on \"layers\" from the right navigation bar.\nThen click \"Create Layer\" button as the following screen shoot picture.",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 150,
    "article_id": 16,
    "type": 3, // single code
    "asc_index": 5,
    "title": "",
    "value": `
const options = {
    hour:"numeric",
    minute:"numeric", 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
};

exports.customDateFormatFunction = (dateObj) => {
    // TODO implement<br/>
    return new Date(dateObj).toLocaleDateString("en-US", options);
};`,
    "before_description": "let write some codes in file \"customDateFormatFunction\" . so create \"customDateFormat.js\" file and write the following code. \n",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 151,
    "article_id": 16,
    "type": 1,
    "asc_index": 6,
    "title": "",
    "value": "media/articles/create-layer.png",
    "before_description": "then zip your file and upload your zip file to lambda layer as the following screen shoot.",
    "after_description": "now our layer is ready to use. so it is time to create lambda function.",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 152,
    "article_id": 16,
    "type": 4,
    "asc_index": 7,
    "title": "Step 2 : Create Lambda Function and Deploy.",
    "value": "<br/>Function name : DemoFunction <br/>\nRuntime : Node.js 14.x <br/>\n<br/>",
    "before_description": "on the left navigation bar of your aws dashboard, there is \"Functions\" under AWS Lambda. click on it to create new our function.",
    "after_description": "then click \"Create function\". after we created the function, we will get the DemoFunction on list. click on it then scroll down to bottom to choose the layer and layer's version.",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 153,
    "article_id": 16,
    "type": 1,
    "asc_index": 8,
    "title": "",
    "value": "media/articles/add-layer.png",
    "before_description": "",
    "after_description": "",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 154,
    "article_id": 16,
    "type": 3, // single code
    "asc_index": 9,
    "title": "Code for our DemoFunction .",
    "value": `
const {customDateFormatFunction} = require('/opt/customDateFormat.js');

exports.handler = async (event) => {
    // TODO implement

    const response = {
        statusCode: 200,
        body: JSON.stringify(customDateFormatFunction(new Date())),
    };

    return response;
};
`,
    "before_description": "It is time to modify the index.js code with tthe following code.",
    "after_description": "then test your funciton.",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  },
  {
    "id": 155,
    "article_id": 16,
    "type": 4,
    "asc_index": 10,
    "title": "Conclusion",
    "value": "we can install node module to both of function and layers.<br/>\nbut we do not need to install every node module to all functions. we have to install node moudle to layer.<br/>\ninstall node_module to functions : no (you can , if you wish)<br/>\ninstall node_mudule to layers : yes <br/>",
    "before_description": "",
    "after_description": "Thank you for reading my articles",
    "created_at": "2022-03-26 02:51:00",
    "updated_at": "2022-03-26 02:51:00",
    "deleted_at": ""
  }
]