import { useNavigate, useParams } from "react-router-dom";
import { useRef } from "react";
import {
  Button,
  Space,
  Input,
  Typography,
  Tooltip,
  type InputRef,
  message,
  QRCode,
  Popover,
} from "antd";
import { CopyOutlined, QrcodeOutlined } from "@ant-design/icons";

import styles from "./StarHeader.module.scss";
import { useGetPageInfo } from "../../../hooks/useGetPageInfo";

const { Title } = Typography;

export const StatHeader = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { title, isPublished } = useGetPageInfo();

  const urlInputRef = useRef<InputRef>(null);
  const url = `https://localhost:3000/question/${id}`;

  const QRCodeElem = (
    <div style={{ textAlign: "center" }}>
      {" "}
      <QRCode value={url} />
    </div>
  );

  function copy() {
    const elem = urlInputRef.current;
    if (elem) {
      elem.select();
      // 复制选中的文本
      //   document.execCommand("copy");
      navigator.clipboard.writeText(url);
      message.success("复制成功");
    }
  }

  function genLinkAndQRCode() {
    if (!isPublished) {
      return null;
    }

    return (
      <Space>
        <Input value={url} style={{ width: "300px" }} ref={urlInputRef} />
        <Tooltip title="点击复制">
          <Button onClick={copy} icon={<CopyOutlined />}></Button>
        </Tooltip>
        <Popover content={QRCodeElem}>
          <Button icon={<QrcodeOutlined />}></Button>
        </Popover>
      </Space>
    );
  }
  return (
    <div className={styles["header-wrapper"]}>
      <div className={styles.header}>
        <div className={styles.left}>
          <Space>
            <Button type="link" onClick={() => navigate(-1)}>
              返回
            </Button>
            <Title>{title}</Title>
          </Space>
        </div>
        <div className={styles.main}>{genLinkAndQRCode()}</div>
        <div className={styles.right}>
          <Button
            type="primary"
            onClick={() => navigate(`/question/edit/${id}`)}
          >
            编辑问卷
          </Button>
        </div>
      </div>
    </div>
  );
};
