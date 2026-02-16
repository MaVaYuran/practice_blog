import styled from 'styled-components';
import { Icon, Input } from '../../../../components';
import { useRef } from 'react';
import { sanitizeContent } from './utils/sanitize-content';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { saveUpdatedPostAsync } from '../../../../actions';
import { useServerRequest } from '../../../../hooks/use-server-request';

const PostFormContainer = ({
	className,
	post: { id, title, imageUrl, content, publishedAt },
}) => {
	const imageRef = useRef(null);
	const titleRef = useRef(null);
	const contentRef = useRef(null);

	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();

	const onSave = () => {
		const newImageUrl = imageRef.current.value;
		const newTitle = titleRef.current.value;
		const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			saveUpdatedPostAsync(requestServer, {
				id,
				imageUrl: newImageUrl,
				title: newTitle,
				content: newContent,
			}),
		).then(() => navigate(`/posts/${id}`));
	};

	return (
		<div className={className}>
			<Input ref={imageRef} defaultValue={imageUrl} placeholder="Изображение..." />
			<Input ref={titleRef} defaultValue={title} placeholder="Заголовок..." />

			<div className="content-panel">
				<div className="published-at">
					<Icon id="fa-calendar-o" margin="0 7px 0 0 " size="18px" onClick={() => {}} />
					{publishedAt}
				</div>
				<div className="buttons">
					<Icon id="fa-floppy-o" size="21px" margin="0 10px 0 0" onClick={onSave} />
					<Icon id="fa-trash -o" size="21px" onClick={() => {}} />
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
		font-size: 18px;
		white-space: pre-line;
	}
`;
