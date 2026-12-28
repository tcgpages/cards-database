import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 140,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ゴースト" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "レベルダウン" },
			effect: {
				ja: "自分の番に1回使える。相手の「ポケモンLV.X」1匹の上から、「ポケモンLV.X」のカードを1枚はがし、レベルダウンさせる。はがしたカードは、相手の山札にもどし、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダメージペイン" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン全員に、それぞれ30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676176,
				tcgplayer: 607678,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676176 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [94],
}

export default card
