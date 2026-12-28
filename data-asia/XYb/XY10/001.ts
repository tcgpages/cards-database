import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "甲羅に 木の実を たくわえている。 襲われないように 岩の 下に こもって じっとしている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きのみをかくす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。その後、自分の手札を1枚選び、山札の下にもどす。" },
		},
		{
			name: { ja: "まきつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 562943 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562943 },
		},
	],
	rarity: "Common",
	dexId: [213],
}

export default card
