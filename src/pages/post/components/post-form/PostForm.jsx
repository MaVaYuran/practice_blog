// import PropTypes from 'prop-types';
import { Icon, Input } from '../../../../components';
import { useLayoutEffect, useRef, useState } from 'react';
import { sanitizeContent } from './utils/sanitize-content';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { saveUpdatedPostAsync } from '../../../../actions';
import { useServerRequest } from '../../../../hooks/use-server-request';
import styled from 'styled-components';
import { PROP_TYPE } from '../../../../constants/prop-type';

const PostFormContainer = ({
	className,
	post: { id, title, imageUrl, content, publishedAt },
}) => {
	const [imageUrlValue, setImageUrlValue] = useState(imageUrl);
	const [titleValue, setTitleValue] = useState(title);
	const contentRef = useRef(null);

	useLayoutEffect(() => {
		setImageUrlValue(imageUrl);
		setTitleValue(title);
	}, [imageUrl, title]);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();

	const onSave = () => {
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			saveUpdatedPostAsync(requestServer, {
				id,
				imageUrl: imageUrlValue,
				title: titleValue,
				content: newContent,
			}),
		).then(({ id }) => navigate(`/posts/${id}`));
	};

	return (
		<div className={className}>
			<Input
				value={imageUrlValue}
				placeholder="Изображение..."
				onChange={({ target }) => setImageUrlValue(target.value)}
			/>
			<Input
				value={titleValue}
				placeholder="Заголовок..."
				onChange={({ target }) => setTitleValue(target.value)}
			/>

			<div className="content-panel">
				<div className="published-at">
					{publishedAt && (
						<Icon id="fa-calendar-o" margin="0 7px 0 0 " size="18px" onClick={() => {}} />
					)}
					{publishedAt}
				</div>
				<div className="buttons">
					<Icon id="fa-floppy-o" size="21px" onClick={onSave} margin="0 10px 0 0" />
					{publishedAt && (
						<Icon id="fa-trash -o" size="21px" onClick={() => {}} margin="0 0 0 10px" />
					)}
				</div>
			</div>
			<div
				ref={contentRef}
				className="post-text"
				contentEditable="true"
				suppressContentEditableWarning="true"
			>
				{content}
			</div>
		</div>
	);
};

export const PostForm = styled(PostFormContainer)`
	& img {
		float: left;
		margin: 0 20px 10px 0;
	}

	& .content-panel {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin: 20px 0;
		font-size: 18px;
	}

	& .published-at {
		display: flex;
		align-items: center;
	}

	& #fa-calendar-o {
		position: relative;
		top: -2px;
		font-size: 18px;
	}

	& .buttons {
		display: flex;
		font-size: 22px;
	}

	& .post-text {
		min-height: 80px;
		border: 1px solid black;
		font-size: 18px;
		white-space: pre-line;
	}
`;
PostForm.propTypes = {
	post: PROP_TYPE.POST.isRequired,
};
