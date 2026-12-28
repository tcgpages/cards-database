import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーナ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♀" },
	level: 29,

	attacks: [
		{
			name: { ja: "とびつきタックル" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分にも、弱点・抵抗力に関係なく、10ダメージ。" },
		},
		{
			name: { ja: "ストレスポイズン" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分にダメージカウンターがのっているなら、20ダメージを追加し、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678117,
				tcgplayer: 607155,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678117,
				tcgplayer: 607155,
			},
		},
	],
	rarity: "Common",
	dexId: [30],
}

export default card
