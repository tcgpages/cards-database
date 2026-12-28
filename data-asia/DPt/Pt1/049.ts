import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "スカタンクG" },
	illustrator: "Makoto Imai",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ポイズンストラクチャー" },
			effect: {
				ja: "場に自分の「スタジアム」があるなら、自分の番に1回使える。おたがいのバトルポケモン全員（SPポケモンはのぞく）を、それぞれどくにする。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "えんまく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678636,
				tcgplayer: 607106,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678636,
				tcgplayer: 607106,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [435],
	suffix: "SP",
}

export default card
