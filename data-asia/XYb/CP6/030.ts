import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "スターミーBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "BREAK",
	evolveFrom: { ja: "スターミー" },

	attacks: [
		{
			name: { ja: "ブレイクスター" },
			cost: ["Water"],
			effect: { ja: "相手のBREAK進化ポケモン全員に、それぞれ100ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562486,
				tcgplayer: 606161,
			},
		},
	],
	rarity: "Double rare",
	dexId: [121],
}

export default card
