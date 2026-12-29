import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "キリンリキ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "眠っている あいだ 尻尾の 頭が あたりを 見張っている。 尻尾は 眠らなくても 平気。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "サイコバイト" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに超エネルギーがついているなら、30ダメージを追加。" },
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
				cardmarket: 564028,
				tcgplayer: 603575,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564028 },
		},
	],
	rarity: "Common",
	dexId: [203],
}

export default card
