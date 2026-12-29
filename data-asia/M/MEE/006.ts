import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "ミライドン" },
	illustrator: "Atsushi Furusawa",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],

	description: { ja: "古い 書物に 名が ある テツノオロチらしい。 雷で 大地を 灰に 変えたという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ツメできりさく" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
		},
		{
			name: { ja: "フラッシュボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「フラッシュボルト」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709120 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [1008],
}

export default card
