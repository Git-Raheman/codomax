# setup 
## 📋 Prerequisites

- **Ubuntu server on aws**
- **Node.js**
- **npm**
- **mysql-server**

---
## 🚀 Quick Start (Development)

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Git-Raheman/codomax.git
   cd codomax/Deploy_a_Website_Using_AWS
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your settings:
   ```bash
   cp .env.example .env
   ```

4. **Start the Application**:
   ```bash
   node server.js
   ```

5. Open your browser: go to server ip with port number as you set

6. if not work check your security groups and edit your inboud rule and port number which you are using and allow
that port   