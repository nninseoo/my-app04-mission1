function Book(props){
  return(
    <div> 
      <h2> 이 책의 제목은 {props.title}입니다.</h2>
      <p> 이 책의 저자는 {props.author}님 입니다.</p>
      <p> 이 책은 {props.price}원 입니다.</p>
    </div>
  );
}

function GreetingCard({name, message}){
  return(
    <div>
      <h3> {name}님께 </h3>
      <p> {message} </p>
    </div>
  );
}

function Button({text, color}){
  return(
      <button style={{backgroundColor: color, color: "white"}}>
        {text}
      </button>
  );
}

function VideoCard({title, channel, views}){
  return(
    <div>
      <h3> {title} </h3>
      <p> {channel} </p>
      <p> {views} </p>
    </div>
  );
}

function VideoList({videos}){
  return (
    <div>
      {videos.map((video, index)=>(
        <VideoCard
          key={index}
          title={video.title}
          channel={video.channel}
          views={video.views}
        />
      ))}
    </div>
  );
}

function App(){
  const videos=[
    {
      title: "리액트 기초 강의",
      channel: "코딩채널",
      views: "10만"
    },
    {
      title: "자바스크립트 완벽 정리",
      channel: "개발자 TV",
      views: "25만"
    },
    {
      title: "프론트엔드 취업 로드맵",
      channel: "코딩채널",
      views: "5만"
    }
  ]
  return(
    <div>
      <h2> 과제1 </h2>
      <Book title="파이썬" author="김길동" price={30000} />
      <Book title="데이터베이스" author="김길동2" price={4000} />
      <Book title="웹프런트엔드" author="김길동3" price={50000} />
      <hr />
      <h2> 과제2 </h2>
      <GreetingCard name="김길동"  message="안녕하세요" />
      <GreetingCard name="김길동2"  message="반갑습니다" />
      <GreetingCard name="김길동3"  message="오늘도 좋은 하루 보내세요" />
      <hr />
      <h2> 과제3 </h2>
      <Button text="로그인" color="blue" />
      <Button text="회원가입" color="red" />
      <Button text="확인" color="green" />
      <hr />
      <h2> 💻 과제4 </h2>
      <VideoList videos={videos} />

    </div>
  )
}
export default App;