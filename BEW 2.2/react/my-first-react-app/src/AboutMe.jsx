const element = (
  <div className="MyDiv" style={{ paddingTop: 10 }}>
    <h1 id="my-heading">This is my XML element</h1> /// if you want to do
    multilines you have to use brackets like ()
    <h2>Hi {name}</h2>
  </div>
);

//ID can be declared as per HTML, but others are different
//Class -> className, style -> style{{stylekry:value}}
//Above is an exmaple
//You can also add variable into your XML by just using {} curly brackets

//Another eason why we use XML , is because we can recycle the elements.

const secondElement = <div>{element}</div>;

///React function have to start with a CAPITAL
///React also have to return a

const AboutMe = () => {
  return (
    <div>
      <h2> About Me </h2>
      <p> Hello! My name is {name} and I'm a web developer </p>
    </div>
  );
};

export default AboutMe;
