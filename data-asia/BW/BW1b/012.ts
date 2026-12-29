import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "フタチマル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "身につけた ホタチさばきの 技は フタチマルに よって 違う。 ホタチの 手入れは 欠かさない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミジュマル" },

	attacks: [
		{
			name: { ja: "アクアテール" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数ぶんコインを投げ、オモテの数×10ダメージを追加。" },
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
				cardmarket: 569928,
				tcgplayer: 600851,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569928,
				tcgplayer: 600851,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [502],
}

export default card
