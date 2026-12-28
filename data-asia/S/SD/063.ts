import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ヤブクロン" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "不衛生な 場所が 好き。 ゴミで 汚したまま  放っておくと 部屋にも 現れて 棲みつく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ベノムショック" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがどくなら、50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 482009 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [568],
}

export default card
