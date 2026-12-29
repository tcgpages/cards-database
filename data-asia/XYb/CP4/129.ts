import { Card } from "../../../interfaces"
import Set from "../CP4"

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
			type: "holo",
			thirdParty: {
				cardmarket: 562808,
				tcgplayer: 605626,
			},
		},
	],
	rarity: "None",
}

export default card
