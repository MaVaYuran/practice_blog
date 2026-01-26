Области хранения данных:

- база данных json-server
  -BFF
  -redux-store

Сущности:
-пользователь: БД(список пользователей), BFF(сессия текущего) redux-store(отображение в браузере)
-роль: БД(список ролей), BFF(сессия пользователя с ролью) redux-store(использование на клиенте)
-статья: БД(список статей), redux-store(отображение в браузере))
-комментарий: БД(список комментариев), redux-store(отображение в браузере))

Таблицы БД:

- пользователи - users: id/login/password/registered_at/ role_id
- роли - roles: id/name
- статьи - posts: id/title/image_url/content/published_at
- комментарий - comments: id/author_id/post_id/content

Схема состояния на BFF:

- сессия текущего пользователя: login/password/role

Схема на redux-store(на клиенте):

- user: id/login/roleId
- posts: массив post: id/title/ imageURL/publishedAt/ commentsCount
- post: id/title/ imageURL / content / publishedAt / comments: массив comment: id/ author /content / publishedAt
- users: array user: id/ login / registeredAt/ role
