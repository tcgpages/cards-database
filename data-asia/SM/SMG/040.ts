import { Card } from "../../../interfaces"
import Set from "../SMG"

const card: Card = {
	set: Set,
	name: { ja: "スカイフィールド" },
	illustrator: "Ayaka Yoshida",
	category: "Trainer",
	trainerType: "Stadium",

	effect: {
		ja: "おたがいのプレイヤーがベンチに出せるポケモンの数は、8匹になる。\n（このカードがトラッシュされたとき、ベンチに6匹以上いるプレイヤーは、ベンチが5匹になるまでポケモンをトラッシュする。トラッシュするのは、このカードの持ち主から。）",
	},

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565050 },
		},
	],
	rarity: "None",
}

export default card
