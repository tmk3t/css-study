function SwipeOverImage() {
  return (
    <div className="">
      <img
        className="w-full h-full block relative object-contain"
        src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F0825224a649c4490aea8a0c4dbe577cc"
      />
      <div className=" h-[200vh] pointer-events-none">
        <img
          className="w-full h-screen sticky top-0 object-contain bg-white"
          src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2Ff9ca7731e2a140dda63aaa8177a392ab"
        />
      </div>
      <img
        className="w-full h-full block relative object-contain mt-[-100vh] bg-black"
        src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F8cdc4e6e12914874a5fdcec9a06f9cba"
      />
      <img
        className="w-full h-full block relative object-contain bg-black"
        src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F64e0d5ce361240b2a4c951b5e876692e"
      />
    </div>
  );
}

export default SwipeOverImage;
