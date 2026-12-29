import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "警戒心が とても 強い。 危険を 感じると 軽やかに 飛び跳ねて 走り去ってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "だいジャンプ" },
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒップスタンプ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564374,
				tcgplayer: 603367,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564374,
				tcgplayer: 603367,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [428],
}

export default card
