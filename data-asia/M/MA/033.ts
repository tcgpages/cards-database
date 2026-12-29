import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "ワザマシン エヴォリューション" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Tool",

	effect: {
		ja: "このカードをつけているポケモンは、このカードに書かれているワザを使える。［ワザを使うためのエネルギーは必要。］\nポケモンについているこのカードは、自分の番の終わりにトラッシュする。",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737270 },
		},
	],
	regulationMark: "G",
	rarity: "None",
}

export default card
