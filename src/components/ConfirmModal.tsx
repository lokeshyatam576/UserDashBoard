import React from 'react';
import Modal from 'react-modal';
Modal.setAppElement('#root');
export default function ConfirmModal({isOpen, onRequestClose, onConfirm, title, message}:{isOpen:boolean; onRequestClose:()=>void; onConfirm:()=>void; title?:string; message?:string}){
  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} style={{content:{maxWidth:420, margin:'auto'}}}>
      <h3>{title ?? 'Confirm'}</h3>
      <p>{message ?? 'Are you sure?'}</p>
      <div className="flex" style={{justifyContent:'flex-end', marginTop:12}}>
        <button className="btn" onClick={onRequestClose}>Cancel</button>
        <button className="btn btn-danger" style={{marginLeft:8}} onClick={onConfirm}>Delete</button>
      </div>
    </Modal>
  );
}
