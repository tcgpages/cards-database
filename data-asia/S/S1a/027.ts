import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "エリキテル" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "頭の ひだを 広げ 太陽の 光で 発電すると パワフルな 電気技を 出せるようになる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんげき" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570210 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [694],
}

export default card
