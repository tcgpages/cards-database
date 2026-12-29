import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "osare",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "暗い 洞窟に 棲み処を 作り 鋭い ツメを 使って 宝石を 掘り出しては 食べる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いきりクロー" },
			damage: "20+",
			cost: ["Darkness"],
			effect: { ja: "自分のベンチに悪タイプの2進化ポケモンがいるなら、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732903 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [302],
}

export default card
