import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ヒンバス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "みすぼらしく 醜い ポケモンだが しぶとい 生命力を 持ち わずかな 水だけでも 生き延びる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょいたし" },
			cost: ["Water"],
			effect: { ja: "コインを2回投げオモテの数ぶん、自分の山札を引く。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569084,
				tcgplayer: 601495,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569084 },
		},
	],
	rarity: "Common",
	dexId: [349],
}

export default card
