---
title: 镜像托管
permalink: /server-end/store-image.html
---

# 镜像托管

## 让测试机和发布机拉到同一份站点

站点已经打成容器镜像，测试机验证过首页和静态资源后，发布机应拉取这份产物，而不是用相同源码再构建一次。镜像仓库保存产物，真正响应访客请求的仍是部署在服务器上的容器。

假设本地已有 `docs-site:1.2.0`，目标是私有仓库 `registry.example.com/web/docs-site`。替换示例域名和命名空间，确认仓库已创建、当前账号有推送权限，再操作：

```bash
docker login registry.example.com
docker image tag docs-site:1.2.0 registry.example.com/web/docs-site:1.2.0
docker image push registry.example.com/web/docs-site:1.2.0
```

[打标签](https://docs.docker.com/reference/cli/docker/image/tag/)只给本地镜像增加引用，[推送](https://docs.docker.com/reference/cli/docker/image/push/)才会上传。记录推送完成时返回的 `digest: sha256:...`，不要拿本地短 IMAGE ID 代替它。

### 用摘要验收和回滚

在有只读拉取权限的部署机上完成登录，把上一步的完整摘要（含 `sha256:` 前缀）赋给 `SITE_DIGEST`：

```bash
docker image pull "registry.example.com/web/docs-site@${SITE_DIGEST:?缺少发布摘要}"
```

对照拉取结果中的 Digest 和发布记录。标签可以重新指向其他内容，[按摘要拉取](https://docs.docker.com/reference/cli/docker/image/pull/#pull-an-image-by-digest-immutable-identifier)则固定了镜像引用。部署配置也应使用同一个摘要；只拉取镜像不会替换已经运行的容器。保留上一版摘要和对应仓库产物，回滚时切回旧引用重新部署。

::: details 为什么本地能拉，部署机却被拒绝

确认执行部署的系统账号已登录同一个仓库主机，端口和项目路径也要一致。流水线使用受限令牌和 [--password-stdin](https://docs.docker.com/reference/cli/docker/login/#provide-a-password-using-stdin)，不要在命令行、构建参数或日志里打印令牌。私有镜像同样可能被下载，不要把 `.env`、证书私钥或仓库凭据打进镜像层。

:::
