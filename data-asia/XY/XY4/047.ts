import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ダンゴロ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "６角形の 耳を 持つ。 地底で 圧縮された 体は 鉄に 負けないくらい 硬い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564005,
				tcgplayer: 603621,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564005 },
		},
	],
	rarity: "Common",
	dexId: [524],
}

export default card
