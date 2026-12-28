import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "マメパト" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "とても 忘れっぽい ポケモンで トレーナーに 命令 されたのに 新しい 命令を 待っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かまいたち" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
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
				cardmarket: 568741,
				tcgplayer: 601565,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568741,
				tcgplayer: 601565,
			},
		},
	],
	rarity: "Common",
	dexId: [519],
}

export default card
