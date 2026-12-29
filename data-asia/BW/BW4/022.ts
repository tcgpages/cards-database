import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "コアルヒー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "潜水が 得意な とりポケモン。 好物の みずゴケを 食べるため 水中を 泳ぎまわる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずのはどう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569255,
				tcgplayer: 601374,
			},
		},
	],
	rarity: "Common",
	dexId: [580],
}

export default card
