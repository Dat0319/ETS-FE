import { Logo } from "@/assets/icon/components";
import Button from "@/components/design/Button/Button";

const Login = () => {
  const handleLoginClick = () => {
    window.location.assign("/quan-ly-chi/ngan-sach");
  };

  return (
    <div className="relative w-full h-full">
      <div className="flex flex-col items-center justify-center px-[10%] pb-[30%] h-full">
        <Logo
          // mode={logoMode()}
          width={88}
        />
        <Button
          className="w-full mt-12"
          status="primary"
          onClick={handleLoginClick}
        >
          Đăng nhập
        </Button>
        <Button
          className="w-full mt-5 bg-white text-[#4486D0] border border-[#4486D0] hover:bg-[#4486D010]"
          status="primary"
          onClick={handleLoginClick}
        >
          Đăng Ký
        </Button>
        {/* <Link to={LOGIN_INSTRUCTION_PATH} className="w-full" target="_blank">
          <Button className="w-full mt-5 bg-white text-[#4486D0] border border-[#4486D0] hover:bg-[#4486D010]">
            Hướng dẫn đăng nhập
          </Button>
        </Link> */}
      </div>
      <div className="absolute w-full bottom-10 md:bottom-5">
        <div className="w-full font-light text-sm text-center">
          Copyright &copy; {`${new Date().getFullYear()}`}
          <span className="text-[#8C2332]">&nbsp;JohnRemoveDev</span>. All
          rights reserved
        </div>
      </div>
    </div>
  );
};

export default Login;
