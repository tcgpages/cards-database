import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "サンド" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "みずけを きらい かんそうちに ふかいあなを ほって せいかつする。 いっしゅんで からだを まるめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まるくなる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670038,
				tcgplayer: 608280,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 670038,
				tcgplayer: 608351,
			},
		},
	],
	rarity: "Common",
	dexId: [27],
}

export default card
