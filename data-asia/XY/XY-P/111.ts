import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ランターン" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "まぶしい 光を 放って 相手の 目を くらませ 動けない あいだに まるのみに してしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "チョンチー" },

	attacks: [
		{
			name: { ja: "ドレインフィン" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "ひかりのなみ" },
			damage: 80,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個トラッシュし、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602016,
				cardmarket: 553274,
			},
		},
	],
	rarity: "Promo",
	dexId: [171],
}

export default card
