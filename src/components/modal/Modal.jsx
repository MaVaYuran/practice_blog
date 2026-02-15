import { useSelector } from 'react-redux';
import styled from 'styled-components';
import {
	selectModalCancel,
	selectModalConfirm,
	selectModalIsOpen,
	selectModalText,
} from '../../selectors';
import { Button } from '../button/Button';

const ModalContainer = ({ className }) => {
	const isOpen = useSelector(selectModalIsOpen);
	const text = useSelector(selectModalText);
	const onCancel = useSelector(selectModalCancel);
	const onConfirm = useSelector(selectModalConfirm);

	if (!isOpen) {
		return null;
	}

	return (
		<div className={className}>
			<div className="overlay"></div>
			<div className="box">
				<h3>{text}</h3>
				<div className="buttons">
					<Button width="120px" onClick={onConfirm}>
						Да
					</Button>
					<Button width="120px" onClick={onCancel}>
						Отмена
					</Button>
				</div>
			</div>
		</div>
	);
};

export const Modal = styled(ModalContainer)`
	position: fixed;
	top: 0;
	bottom: 0;
	right: 0;
	left: 0;
	z-index: 20;

	& .overlay {
		position: absolute;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.5);
	}

	& .box {
		position: relative;
		top: 50%;
		margin: 0 auto;
		padding: 15px 22px;
		width: 400px;
		transform: translateY(0, -70%);

		color: white;
		border: 1px solid white;
		background-color: #786284;
		z-index: 23;
	}

	& .buttons {
		display: flex;
		justify-content: space-evenly;
	}

	& .buttons button {
		margin: 0 10px;
	}
`;
