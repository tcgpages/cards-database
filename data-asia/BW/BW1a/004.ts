import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "モンメン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "襲われると 体から 綿を 飛ばす。 敵が 綿を モンメンと 間違えている すきに 逃げるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コットンガード" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-10」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569994,
				tcgplayer: 600795,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569994,
				tcgplayer: 600795,
			},
		},
	],
	rarity: "Common",
	dexId: [546],
}

export default card
