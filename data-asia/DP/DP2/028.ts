import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ジュゴン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ぜんしんが まっしろな たいもうに おおわれているため ゆきの なかでは てんてきに みつからないのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "パウワウ" },
	level: 36,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "つめたいしぼう" },
			effect: { ja: "このポケモンがねむりなら、このポケモンがワザによって受けるダメージは、「-40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "たおれこむ" },
			damage: 60,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "自分をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699022,
				tcgplayer: 605878,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699022,
				tcgplayer: 605878,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [87],
}

export default card
