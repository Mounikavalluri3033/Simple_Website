
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                url: 'https://github.com/Mounikavalluri3033/Simple_Website.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t alphabet-prime:latest .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker rm -f alphabet-prime || true'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker run -d --name alphabet-prime -p 8085:80 alphabet-prime:latest'
            }
        }

        stage('Verify') {
            steps {
                sh 'sleep 5'
                sh 'curl -f http://localhost:8085'
            }
        }
    }

    post {
        success {
            echo 'Alphabet Prime Application Deployed Successfully!'
        }

        failure {
            echo 'Alphabet Prime Application Deployment Failed!'
        }
    }
}
