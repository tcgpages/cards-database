import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "オタチ" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "遠くまで 見れるように 尻尾を 使って 立つ。 敵を 見つけると 大声で 仲間に 知らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からポケモンを1枚選び、ベンチに出す。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570330 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [161],
}

export default card
