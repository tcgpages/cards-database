import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ヤヤコマ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "さえずる 声は 美しいが 縄張りに 入った 相手は 容赦しない 荒々しさだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×10ダメージを追加。" },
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
				cardmarket: 563677,
				tcgplayer: 603830,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563677,
				tcgplayer: 603830,
			},
		},
	],
	rarity: "Common",
	dexId: [661],
}

export default card
