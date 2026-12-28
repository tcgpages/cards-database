import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "コバルオン" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "鋼の 心と 体を 持つ。 人が ポケモンを 傷つけたとき 仲間とともに 人を こらしめた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ファストガード" },
			cost: ["Metal"],
			effect: { ja: "次の相手の番、このポケモンはたねポケモンからワザのダメージを受けない。次の自分の番、このポケモンは「ファストガード」が使えない。" },
		},
		{
			name: { ja: "リベンジバースト" },
			damage: "30+",
			cost: ["Metal", "Metal"],
			effect: { ja: "相手がすでにとったサイドの枚数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562657,
				tcgplayer: 603214,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562657,
				tcgplayer: 603214,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [638],
}

export default card
