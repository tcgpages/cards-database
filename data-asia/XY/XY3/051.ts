import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "乾燥した 砂漠に 生息。 すり鉢状の 巣穴の 中で 獲物を じっと 待ち続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やまかじり" },
			cost: ["Fighting"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564106,
				tcgplayer: 603536,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564106 },
		},
	],
	rarity: "Common",
	dexId: [328],
}

export default card
