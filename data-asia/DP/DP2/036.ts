import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "マンタイン" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "なみが おだやかな ときは おおうなばらを とぶように およぐ マンタインの むれに そうぐうする。" },
	stage: "Basic",
	level: 25,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "きょだいなヒレ" },
			effect: { ja: "このポケモンの進化前に「タマンタ」のカードがあるなら、自分の水ポケモン全員のにげるエネルギーは、それぞれ2個ぶんずつ少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "おおなみ" },
			damage: 50,
			cost: ["Water", "Water"],
			effect: { ja: "次の自分の番、自分は「おおなみ」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699030 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699030,
				tcgplayer: 605828,
			},
		},
	],
	rarity: "Rare",
	dexId: [226],
}

export default card
