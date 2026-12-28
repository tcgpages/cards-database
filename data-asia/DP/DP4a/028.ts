import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ヤドキング" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "シェルダーに かまれたことによって ノーベルしょうを じゅしょうした かがくしゃなみの ちのうを えた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },
	level: 41,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "きりふだ" },
			effect: {
				ja: "前の相手の番に、自分のポケモンがきぜつしていたなら、自分の番に1回使える。自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "じこあんじ" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "次の自分の番、自分が使う「じこあんじ」のダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698688 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698688,
				tcgplayer: 606794,
			},
		},
	],
	rarity: "Rare",
	dexId: [199],
}

export default card
