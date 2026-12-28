import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "カプ・コケコ" },
	illustrator: "Yasuda Shuhei",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "好奇心旺盛な メレメレの 守り神。 雷雲を 呼び 雷を 身体に 溜め込む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキメイカー" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュにある雷エネルギーを1枚、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "マッハボルト" },
			damage: 90,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561348,
				tcgplayer: 598636,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [785],
}

export default card
