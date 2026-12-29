import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ルカリオ" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "みきわめ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンをレベルアップさせたとき、1回使える。次の相手の番、このポケモンはワザによるダメージや効果を受けない。（このポケモンがバトル場をはなれたなら、この効果はなくなる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "インファイト" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "次の相手の番、自分が受けるワザによるダメージは、「+30」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699077 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 699077 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [448],
}

export default card
