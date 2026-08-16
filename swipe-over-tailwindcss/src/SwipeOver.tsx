function SwipeOver() {
  return (
    <div className="">
      <div className={`h-screen bg-white w-full`}>Normal first one</div>
      <div className={`WRAPPER h-[200vh]`}>
        <div className={`h-screen w-full sticky top-0 bg-gray-100`}>Under</div>
      </div>
      <div className={`relative h-screen mt-[-100vh] w-full bg-black text-white`}>Over</div>
      <div className={`h-screen bg-white w-full`}>Normal Next one</div>
    </div>
  );
}

export default SwipeOver;
