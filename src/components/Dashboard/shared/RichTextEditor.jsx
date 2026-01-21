import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const RichTextEditor = ({ value, onChange }) => {
  return (
    <div className=" rounded-lg">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        placeholder="Write your blog content..."
        className="min-h-[200px] "
      />
    </div>
  );
};

export default RichTextEditor;
