import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },
	level: 8,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "かたいからだ" },
			effect: { ja: "このポケモンがワザによって受けるダメージは、「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "きけんなしんか" },
			cost: ["Grass"],
			effect: { ja: "相手をどくにする。コインを1回投げオモテなら、自分の山札から、自分から進化する「進化カード」を1枚選び、自分の上にのせ、進化させる。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678082,
				tcgplayer: 607149,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678082,
				tcgplayer: 607149,
			},
		},
	],
	rarity: "Common",
	dexId: [14],
}

export default card
