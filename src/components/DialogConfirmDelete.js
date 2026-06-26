import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 450,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const DialogConfirmDelete = ({ open, onConfirm, onCancel }) => {
  return (
    <>
      <Modal
        open={open}
        onClose={onCancel}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <p className='font-kanit'>Are you sure you want to delete this item?</p>
          </Typography>
          <div className="font-kanit flex flex-row justify-end gap-2 w-full mt-10">
              <button
                className="bg-red-500 text-white text-[14px] py-1 px-2 rounded"
                onClick={onConfirm}
              >Confirm
              </button>
              <button
                className="bg-white text-gray-500 text-[14px] py-1 px-2 rounded border border-gray-300"
                onClick={onCancel}
              >
                Close
              </button>
            </div>
        </Box>
      </Modal>
    </>
  );
};

export default DialogConfirmDelete;
