import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ダダリン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "海底を 漂う 藻屑が 沈没船の 部品を 取りこんで ゴーストポケモンに 生まれ変わった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかける" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スペシャルアンカー" },
			damage: "60+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに特殊エネルギーがついているなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571929 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [781],
}

export default card
