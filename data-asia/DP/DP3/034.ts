import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ハリーセン" },
	illustrator: "Kenkichi Toyama",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ぜんしんの どくバリを しほうはっぽうに うちだす。 まるい からだは およぎが にがて。" },
	stage: "Basic",
	level: 31,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ふうせんバリ" },
			effect: {
				ja: "相手の番に、このポケモンが、バトル場でワザによるダメージを受けたとき（このポケモンのHPがなくなっても）、1回使える。コインを1回投げオモテなら、そのダメージを与えたポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメージカウンターの数は2個になる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しんけいづき" },
			damage: 20,
			cost: ["Water", "Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698802,
				tcgplayer: 605958,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698802,
				tcgplayer: 605958,
			},
		},
	],
	rarity: "Common",
	dexId: [211],
}

export default card
