import { Card } from "../../../interfaces"
import Set from "../XY6"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563686,
				tcgplayer: 603867,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563686,
				tcgplayer: 603867,
			},
		},
	],
	rarity: "Uncommon",
}

export default card
