import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ゴニョニョ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "普段は ささやくような 鳴き声。 不安になると ジェット機と 同じ 音量で 鳴き続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わめく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568491,
				tcgplayer: 601637,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568491,
				tcgplayer: 601637,
			},
		},
	],
	rarity: "Common",
	dexId: [293],
}

export default card
