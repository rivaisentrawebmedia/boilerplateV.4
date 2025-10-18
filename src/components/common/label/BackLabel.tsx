import { ArrowBack } from "@/assets/icons/ArrowBack";
import { useNavigate } from "react-router-dom";

interface Props {
	label: string;
}
const BackLabel = ({ label }: Props) => {
	const navigate = useNavigate();
	return (
		<div className="flex gap-2 w-fit">
			<button
				onClick={() => {
					navigate(-1);
				}}
			>
				<ArrowBack />
			</button>
			<div className="text-3xl font-medium">{label}</div>
		</div>
	);
};

export default BackLabel;
