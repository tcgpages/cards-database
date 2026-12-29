import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "マメパト" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "トレーナーの 命令を よく 聞く 性格だが 難しい 指示は 理解 できない こともある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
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
				cardmarket: 570031,
				tcgplayer: 600818,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570031,
				tcgplayer: 600818,
			},
		},
	],
	rarity: "Common",
	dexId: [519],
}

export default card
