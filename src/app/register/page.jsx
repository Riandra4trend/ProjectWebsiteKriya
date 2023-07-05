import RegisterForm from "./components/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="bg-[#D9D9D9] pt-3 px-8 pb-11 md:pt-6 md:pl-[75px] md:pr-12 md:pb-[50px] lg:pl-[100px] lg:pr-[124px] lg:pb-[72px] xl:pr-[200px] xl:pl-[130px] xl:pb-[94px]">
      <p className="font-inter text-lg text-[#505050]">
        Login <span className="text-black">/ Register</span>
      </p>

      <h1 className="uppercase text-poppins text-2xl font-semibold mt-4 md:mt-9 md:-ml-1 md:text-4xl">
        Create an Account
      </h1>
      <p className="text-[#505050] mt-1 font-inter text-[10px] md:mt-2 md:text-base">
        Please fill in the blank to create your account
      </p>

      <RegisterForm />
    </main>
  );
}
