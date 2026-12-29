import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "こうらの なかで せきたんを もやし エネルギーに している。ピンチの ときは くろい ススを ふきだす。" },
	stage: "Basic",
	level: 32,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しろいけむり" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のベンチポケモン全員は、相手のワザのダメージや効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "くろいスス" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698460,
				tcgplayer: 606936,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698460,
				tcgplayer: 606936,
			},
		},
	],
	rarity: "Rare",
	dexId: [324],
}

export default card
