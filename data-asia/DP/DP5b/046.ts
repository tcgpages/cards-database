import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ダンバル" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "じりょくの はちょうで なかまと かいわする。むれになった ダンバルは いっしみだれぬ うごきを する。" },
	stage: "Basic",
	level: 9,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "メタルチェイン" },
			effect: {
				ja: "自分の番に1回、手札から鋼エネルギーを出して、このポケモンにつけたとき、使える。自分の山札の「ダンバル」を1枚、自分のベンチに出す。その後、山札を切る。このポケモンが特殊状態なら、または、ワザ・ポケパワーの効果でエネルギーをつけたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Metal", "Colorless"],
			effect: { ja: "自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698422,
				tcgplayer: 606952,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698422,
				tcgplayer: 606952,
			},
		},
	],
	rarity: "Common",
	dexId: [374],
}

export default card
