import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ゴニョニョ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "普段は ささやき 声。 危険を 察知すると 大声で 泣き出す。 耳の 蓋を 閉じると 泣きやむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ギャンなき" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564029,
				tcgplayer: 603634,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564029 },
		},
	],
	rarity: "Common",
	dexId: [293],
}

export default card
