import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "エレブー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "体の 表面には 電気が 流れている。 あたりが 暗いと 全身が 青白く 光るのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Lightning"],
		},
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564082,
				tcgplayer: 603460,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564082 },
		},
	],
	rarity: "Common",
	dexId: [125],
}

export default card
