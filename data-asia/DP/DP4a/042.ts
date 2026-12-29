import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "まんげつの よるになると かっぱつに かつどうするため つきの みちかけと かんけいしていると いわれている。" },
	stage: "Basic",
	level: 31,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じゅうりょくへんか" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を1枚トラッシュ。その後、自分の場に「ソルロック」がいるなら、自分の山札からカードを1枚引く。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "つきくずす" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、場の「スタジアム」をトラッシュしてよい。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698702,
				tcgplayer: 606772,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698702,
				tcgplayer: 606772,
			},
		},
	],
	rarity: "Common",
	dexId: [337],
}

export default card
