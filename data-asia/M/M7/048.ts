import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ダクマ" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "厳しい 鍛錬を 積み 技を 磨く。 体得した 技によって 進化したときの 姿が 変わる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ジャブ" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735213 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [891],
}

export default card
