export const MicroserviceSidebar = [
  { text: '微服务概览', link: '/microservice/' },
  {
    text: 'RPC 远程调用',
    icon: 'lucide:arrow-left-right',
    children: [
      { text: 'gRPC', link: '/microservice/grpc.html' },
      { text: 'Node.js 与 gRPC', link: '/microservice/rpc/node-grpc.html' },
      { text: '第一个调用', link: '/microservice/rpc/node-grpc/simple-use.html' },
      { text: '接入 Express', link: '/microservice/rpc/node-grpc/express.html' },
      { text: '接入 Koa', link: '/microservice/rpc/node-grpc/koa.html' },
      { text: '接入 Egg', link: '/microservice/rpc/node-grpc/egg.html' },
      { text: '封装插件', link: '/microservice/rpc/node-grpc/plugin.html' },
      { text: '容器内调用', link: '/microservice/node-grpc.html' },
    ],
  },
  {
    text: '服务治理与配置',
    icon: 'lucide:radar',
    children: [
      { text: '网关', link: '/microservice/gateway.html' },
      { text: 'Consul', link: '/microservice/consul.html' },
      { text: 'Nacos', link: '/microservice/nacos.html' },
      { text: 'Apollo', link: '/microservice/apollo.html' },
      { text: 'Istio', link: '/microservice/istio.html' },
    ],
  },
  {
    text: '消息中间件',
    icon: 'lucide:messages-square',
    // prefix: 'mq',
    children: [
      { text: 'RabbitMQ', link: '/microservice/mq/rabbitmq.html' },
      { text: 'Kafka', link: '/microservice/mq/kafka.html' },
      { text: 'RocketMQ', link: '/microservice/mq/rocketmq.html' },
    ],
  },
  {
    text: '容器与部署',
    icon: 'lucide:container',
    children: [
      { text: 'Docker', link: '/microservice/docker.html' },
      { text: 'Dockerfile', link: '/microservice/dockerfile.html' },
      { text: 'Docker Compose', link: '/microservice/docker-compose.html' },
      { text: '脚本备份', link: '/microservice/docker-backup.html' },
      { text: 'Kubernetes', link: '/microservice/k8s.html' },
    ],
  },
  {
    text: '日志采集与查询',
    icon: 'lucide:scroll-text',
    children: [
      { text: 'ELK 架构', link: '/microservice/elk/elk-introduce.html' },
      { text: 'Filebeat', link: '/microservice/elk/filebeat.html' },
      { text: 'Logstash', link: '/microservice/elk/logstash.html' },
      { text: 'Elasticsearch', link: '/microservice/elk/elasticsearch.html' },
      { text: 'Kibana', link: '/microservice/elk/kibana.html' },
    ],
  },
  {
    text: '监控与压测',
    icon: 'lucide:activity',
    children: [
      { text: 'JMeter 压测', link: '/microservice/monitor/jmeter.html' },
      { text: 'Linux 主机', link: '/microservice/monitor/prometheus/linux.html' },
      { text: 'Node.js 服务', link: '/microservice/monitor/prometheus/node.html' },
      { text: 'MySQL 集群', link: '/microservice/monitor/prometheus/mysql.html' },
      { text: 'Redis 集群', link: '/microservice/monitor/prometheus/redis.html' },
      { text: 'MongoDB', link: '/microservice/monitor/prometheus/mongo.html' },
    ],
  },
  {
    text: 'Grafana',
    icon: 'lucide:chart-line',
    children: [
      { text: '安装部署', link: '/microservice/monitor/grafana/install.html' },
      { text: '基本操作', link: '/microservice/monitor/grafana/introduce.html' },
      { text: '仪表盘', link: '/microservice/monitor/grafana/dashboard.html' },
      { text: '常用模板', link: '/microservice/monitor/grafana/template.html' },
    ],
  },
  {
    text: 'Alertmanager',
    icon: 'lucide:bell',
    children: [
      { text: '邮件通知', link: '/microservice/monitor/alertmanager/email.html' },
      { text: '群机器人', link: '/microservice/monitor/alertmanager/im.html' },
      { text: 'Webhook', link: '/microservice/monitor/alertmanager/webhook.html' },
    ],
  },
]
