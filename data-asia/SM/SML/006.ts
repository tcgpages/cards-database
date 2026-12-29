import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ダダリン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "緑のモズクを 絡ませ 生気を 奪い すする。 ホエルオーみたいな 大物ばかりを 好んで 狙う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もくずのあみ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札にあるたねポケモンを1枚、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 40,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564700 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [781],
}

export default card
