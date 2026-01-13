
import style from './ProfileCard.module.css';

interface ProfileCardProps {
  avatar: string;
  name: string;
  description: string;
}

function ProfileCard({ avatar, name, description }: ProfileCardProps) {
  
  return (
    <div className={style.profileCard}>
      <img src={avatar} alt="User avatar" className={style.avatar} />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
}
export default ProfileCard;




/* 🧩 Задание 1:
1. Создайте новый компонент Tool, который отображает следующий текст внутри тега <div>:
"Important step for our journey"

Назовите компонент Tool.
Отобразите его рядом с компонентом Hello.
Отправьте код файла App.js и код самого компонента Tool.
🎨 Задание 2:
Создайте компонент ProfileCard, который будет отображать информационную карточку пользователя.

Компонент должен:

Принимать три пропса:

avatar — ссылка на изображение профиля
name — имя пользователя
description — краткое описание пользователя
Возвращать разметку, в которой:

есть <div> с классом profile-card

внутри него:

<img> с src={avatar} и alt="User avatar"
<h2> с именем
<p> с описанием
Дополнительно: стилизуйте компоненты, используюя модули css */