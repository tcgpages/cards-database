import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ブラッキー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "月の 波動を 浴びると 全身の 輪っか模様が 光り 不思議な 力に あふれるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "マッハクロー" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
		{
			name: { ja: "ルナティックセンス" },
			damage: "60+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "ウラになっている自分のサイドを1枚選び、そのサイドをオモテにする。そのカードがポケモンなら、60ダメージを追加。（対戦が終わるまで、そのサイドはオモテのまま。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602045,
				cardmarket: 553419,
			},
		},
	],
	rarity: "Promo",
	dexId: [197],
}

export default card
