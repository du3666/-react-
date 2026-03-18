import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { MANAGE_INDEX_URL } from "../router";

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Result
        status="404"
        title="404"
        subTitle="抱歉，您访问的页面不存在"
        extra={
          <Button type="primary" onClick={() => navigate(MANAGE_INDEX_URL)}>
            Back Home
          </Button>
        }
      />
    </div>
  );
};
