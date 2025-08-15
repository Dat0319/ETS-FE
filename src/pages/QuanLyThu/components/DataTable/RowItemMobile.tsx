const RowItemMobile = ({ data }) => {
  return (
    <div>
      {data?.map((item, idx) => (
        <RowItemMobile />
      ))}
    </div>
  );
};

export default RowItemMobile;
