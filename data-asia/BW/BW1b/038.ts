import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "テッシード" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "洞穴の 壁に トゲを 突き刺し はりつく。 岩に 含まれる 鉱物を 吸収する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ミサイルばり" },
			damage: "10×",
			cost: ["Metal", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569972,
				tcgplayer: 600853,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569972,
				tcgplayer: 600853,
			},
		},
	],
	rarity: "Common",
	dexId: [597],
}

export default card
