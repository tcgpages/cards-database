import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ワタッコ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "どんな 風に あおられても 綿毛を 自在に 操って 世界の 好きなところへ 行ける。" },
	stage: "Stage2",
	evolveFrom: { ja: "ポポッコ" },

	attacks: [
		{
			name: { ja: "わたげではこぶ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "ソーラーステップ" },
			damage: "20×",
			cost: ["Grass"],
			effect: { ja: "自分のサイドの枚数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562564,
				tcgplayer: 603289,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562564 },
		},
	],
	rarity: "Uncommon",
	dexId: [189],
}

export default card
