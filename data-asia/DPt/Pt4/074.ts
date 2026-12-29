import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },
	level: 40,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "いやしのシャワー" },
			effect: {
				ja: "自分の番に1回使える。自分の手札のエネルギーを1枚トラッシュ。トラッシュした場合、自分のポケモン全員から、ダメージカウンターをそれぞれ1個ずつとる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ホッピングヒール" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復させる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676224,
				tcgplayer: 607691,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676224 },
		},
	],
	rarity: "Rare",
	dexId: [428],
}

export default card
