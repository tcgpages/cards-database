import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "一度 暴れだした ギャラドスは あらしが  吹きすさんでいようとも どんなものでも 焼きつくしてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ふりまわす" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604865,
				cardmarket: 568959,
			},
		},
	],
	rarity: "None",
	dexId: [130],
}

export default card
