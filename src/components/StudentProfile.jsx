export const StudentProfile = (props) => {
  const { avatar, fullName, studentId, className ,subject,hobbies,isOnline } = props;

  return (
    <>
       <div>
          <img src={`${avatar}`} alt="" />
        <div>
          <div>
            <span>{fullName}</span>
          </div>
          <div>
            <span>{studentId}</span>
          </div>
          <div>
            <span>{className}</span>
          </div>
          <div>
            <span>{subject}</span>
          </div>
          <div>
            <span>{hobbies}</span>
          </div>
          <div>
            <span>{isOnline}</span>
          </div>
        </div>
      </div>
    </>
  );
};
