

import React from "react";



const Page =  () => {
 

  return (
    <main className="p-6">
      
      <div>{process.env.POLAR_ACCESS_TOKEN}</div>
    </main>
  );
};

export default Page;
