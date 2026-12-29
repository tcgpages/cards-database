import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴンZLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ポリゴンZ" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "デコード" },
			effect: {
				ja: "自分の番に1回使える。自分の山札の好きなカードを2枚まで選び、残りの山札を切る。その後、選んだカードを好きな順番にして、山札の上にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698431 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698431 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [474],
}

export default card
