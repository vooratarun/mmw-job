def random_hash = "${UUID.randomUUID()}"
def label = "slave-${UUID.randomUUID().toString()}"

podTemplate(serviceAccount: 'jenkins', label: label,containers: [
  containerTemplate(name: 'docker', image: 'docker:19.03.1', ttyEnabled: true, command: 'cat'),
  containerTemplate(name: 'kubectl', image: 'lachlanevenson/k8s-kubectl:latest', ttyEnabled: true, command: 'cat')
],
volumes: [
  hostPathVolume(mountPath: '/var/run/docker.sock', hostPath: '/var/run/docker.sock')
]) {
  node(label) {
    stage('Docker build and push') {
      container('docker') {
        checkout([$class: 'GitSCM', branches: [[name: '*/develop']], doGenerateSubmoduleConfigurations: false, extensions: [], submoduleCfg: [], userRemoteConfigs: [[credentialsId: 'gitlab', url: 'https://gitlab.com/nlearnv2/nlearnv2-jobs']]])

        myImage = docker.build('asia.gcr.io/greatest-common-factor-575bc/nlearnv2-jobs-develop')
        docker.withRegistry('https://asia.gcr.io', 'gcr:greatest-common-factor-575bc') {
          myImage.push("${random_hash}")
        }
      }
    }
    stage('Run kubectl') {
      container('kubectl') {
        sh "kubectl set image deployment/nlearnv2-jobs nlearnv2-jobs=asia.gcr.io/greatest-common-factor-575bc/nlearnv2-jobs-develop:${random_hash} -n default"
      }
    }
  }
}
