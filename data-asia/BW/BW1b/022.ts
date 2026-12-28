import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ホイーガ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ふだんは 動かないが 襲われると 高速 回転して 走り回り 体当たりで 反撃するのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "フシデ" },

	attacks: [
		{
			name: { ja: "ベノムショック" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンがどくなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ハードローラー" },
			damage: 40,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569953,
				tcgplayer: 600896,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569953,
				tcgplayer: 600896,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [544],
}

export default card
