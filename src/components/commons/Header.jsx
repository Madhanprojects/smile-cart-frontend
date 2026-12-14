import { LeftArrow } from "neetoicons";
import { Typography } from "neetoui";
import { useHistory } from "react-router-dom";

const Header = ({ title, shouldShowBackButton = true, actionBlock }) => {
  const history = useHistory();

  return (
    <div className="m-2">
      <div className="flex flex-row items-center ">
        {shouldShowBackButton && (
          <LeftArrow
            className="hover:neeto-ui-bg-gray-400 neeto-ui-rounded-full mr-6 cursor-pointer"
            onClick={history.goBack}
          />
        )}
        <Typography style="h1" weight="bold">
          {title}
        </Typography>
      </div>
      <div className="flex items-end space-x-4">{actionBlock}</div>
      <hr className="neeto-ui-bg-black h-1" />
    </div>
  );
};

export default Header;
