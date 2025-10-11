import './widget.scss';

const Widget = ({type}) => {
  // Const object chứa thông tin cho từng loại widget
  const widgetConfig = {
    user: {
      title: "Users",
      counter: "21312",
      link: "See all users",
      percentage: "20%",
      icon: "fi fi-br-circle-user"
    },
    movie: {
      title: "Movies",
      counter: "1543",
      link: "See all movies",
      percentage: "15%",
       icon: "fi fi-bs-clapper-open"
    },
    revenue: {
      title: "Revenue",
      counter: "$45,678",
      link: "See details",
      percentage: "8%",
      icon: "fi fi-bs-revenue-alt"
    },
    views: {
      title: "Views",
      counter: "892,456",
      link: "See analytics",
      percentage: "12%",
       icon: "fi fi-bs-eye-arrow-progress"
    }
  };

  // Lấy config dựa trên type, mặc định là 'user'
  const config = widgetConfig[type] || widgetConfig.user;
  
  return (
   <div className="Widget">
      <div className="left">
        <span className="user">{config.title}</span>
        <span className="counter">{config.counter}</span>
        <span className="link">{config.link}</span>
      </div>
      <div className="right">
        <div className="percentage">{config.percentage}</div>
        <i className={config.icon}></i>
      </div>
   </div>
  )
}

export default Widget