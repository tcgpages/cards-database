import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "イベルタルBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Darkness"],
	stage: "BREAK",
	evolveFrom: { ja: "イベルタル" },

	attacks: [
		{
			name: { ja: "わざわいのよる" },
			damage: 120,
			cost: ["Darkness", "Darkness", "Darkness"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン全員にも、それぞれ30ダメージ。[ベンチは弱点・抵抗力の計算をしない。]" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562593 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562593 },
		},
	],
	rarity: "Double rare",
	dexId: [717],
}

export default card
