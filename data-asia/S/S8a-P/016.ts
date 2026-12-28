import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ネンドール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "ヤジロン" },
	level: "45",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "コスモパワー" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を2枚まで選び、好きな順番にして山札の一番下にもどす。もどした場合、自分の山札から、自分の手札が6枚になるようにカードを引く。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594629 },
		},
	],
	rarity: "Classic Collection",
	dexId: [344],
}

export default card
