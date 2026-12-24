export const MicroserviceSidebar = [
  {
    text: 'RPC远程服务',
    prefix: 'rpc',
    children: [
      {
        text: 'grpc',
        link: '/microservice/grpc.html',
      },
      {
        text: 'node-grpc',
        link: '/microservice/rpc/node-grpc.html',
      },
    ],
  },
  {
    text: '服务注册|发现',
    collapsible: true,
    children: [
      {
        text: 'Apollo',
        link: '/microservice/apollo.html',
      },
      {
        text: 'Consul',
        link: '/microservice/consul.html',
      },
      {
        text: 'Nacos',
        link: '/microservice/nacos.html',
      },
    ],
  },
  {
    text: '网关',
    link: '/microservice/gateway.html',
  },
  {
    text: 'ELK',
    prefix: 'elk',
    children: [
      {
        text: 'Elasticsearch',
        link: '/microservice/elk/elasticsearch.html',
      },
      {
        text: 'Kibana',
        link: '/microservice/elk/kibana.html',
      },
      {
        text: 'Logstash',
        link: '/microservice/elk/logstash.html',
      },
      {
        text: 'Filebeat',
        link: '/microservice/elk/filebeat.html',
      },
    ],
  },
  {
    text: '消息中间件',
    // prefix: 'mq',
    children: [
      {
        text: 'RabbitMQ',
        link: 'mq/rabbitmq',
      },
      {
        text: 'Kafka',
        link: '/microservice/mq/kafka.html',
      },
      {
        text: 'RocketMQ',
        link: '/microservice/mq/rocketmq.html',
      },
    ],
  },
  {
    text: '容器相关',
    prefix: '',
    children: [
      {
        text: 'Dockerfile',
        link: '/microservice/dockerfile.html',
      },
      {
        text: 'docker',
        link: '/microservice/docker.html',
      },
      {
        text: 'docker-compose',
        link: '/microservice/docker-compose.html',
      },
      {
        text: 'k8s',
        link: '/microservice/k8s.html',
      },
    ],
  },
]
