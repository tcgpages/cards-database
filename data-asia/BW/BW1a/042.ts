import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ハトーボー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "どんなに 遠く 離れても トレーナーの もとに かならず もどってくる ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マメパト" },

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570032,
				tcgplayer: 600839,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570032,
				tcgplayer: 600839,
			},
		},
	],
	rarity: "Common",
	dexId: [520],
}

export default card
