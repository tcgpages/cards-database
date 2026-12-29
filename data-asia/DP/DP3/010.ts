import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヒマナッツ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "あるあさ とつぜん ふってくる。 なつが さむかった つぎの としは かずが ばくはつてきに ふえる。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "にっこうよく" },
			cost: ["Colorless"],
			effect: {
				ja: "コインを1回投げオモテなら、自分のダメージカウンターをすべてとり、自分の山札から、自分から進化する「進化カード」を1枚選び、自分の上にのせ、進化させる。その後、山札を切る。",
			},
		},
		{
			name: { ja: "タネばくだん" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698778,
				tcgplayer: 605983,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698778,
				tcgplayer: 605983,
			},
		},
	],
	rarity: "Common",
	dexId: [191],
}

export default card
